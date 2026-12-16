/*
 * highlight.js: the Overleaf side of the extension.
 *
 * Overleaf's editor fires the window event UNSTABLE_editor:extensions each time it
 * builds its list of CodeMirror extensions. This script adds one extension to that
 * list. The extension reads the prose of each visible paragraph, asks grammar.js for
 * the subject, the main verb, the conjunctions, and the punctuation, and gives each a
 * text color. It changes no text and sends nothing over the network.
 */
(function () {
  'use strict';

  // ------------------------------------------------------------------ settings

  var CONFIG = {
    subject: true,       // color the subject of each independent clause
    verb: true,          // color its main verb
    conj: true,          // color conjunctions
    punct: true,         // color punctuation
    punctFill: true,     // also give each punctuation mark a pale background
    placeholders: true,  // let inline math and \citet act as an uncolored noun
    backend: 'both',     // 'both', 'wink', or 'compromise'
    neural: true,        // also use the neural tagger: more exact, and slower. Its tags replace the back end's as they arrive.
    window: 4000,        // characters to read around the visible lines
    cacheSize: 600       // parsed paragraphs to remember
  };

  var PALETTE = {
    light: { subject: '#2a6db5', verb: '#0f7d6c', conj: '#c026d3', punct: '#a8542f', punctFill: 'rgba(168,84,47,0.25)' },
    dark:  { subject: '#569cd6', verb: '#4ec9b0', conj: '#e879f9', punct: '#ce9178', punctFill: 'rgba(206,145,120,0.32)' }
  };

  var KINDS = ['subject', 'verb', 'conj', 'punct'];

  // ------------------------------------------------------------------ what is prose

  // The plugin skips these nodes of Overleaf's LaTeX syntax tree, with all they hold.
  var SKIP = {
    Comment: 1, BracketMath: 1, EquationEnvironment: 1, EquationArrayEnvironment: 1,
    VerbatimEnvironment: 1, TikzPictureEnvironment: 1, TabularEnvironment: 1,
    BeginEnv: 1, EndEnv: 1, OptionalArgument: 1, SectioningCommand: 1,
    Label: 1, Ref: 1, DocumentClass: 1, UsePackage: 1, NewCommand: 1, RenewCommand: 1,
    NewEnvironment: 1, RenewEnvironment: 1, Def: 1, Let: 1, Input: 1, Include: 1, Subfile: 1,
    BibliographyCommand: 1, BibliographyStyleCommand: 1, IncludeGraphics: 1, IncludeSvg: 1,
    UrlCommand: 1, HrefCommand: 1, VerbCommand: 1, LstInlineCommand: 1, NewTheoremCommand: 1,
    TheoremStyleCommand: 1, SetLengthCommand: 1, Title: 1, Author: 1, Affil: 1, Affiliation: 1,
    Date: 1, Maketitle: 1, MathTextCommand: 1, FootnoteCommand: 1, EndnoteCommand: 1,
    TrailingContent: 1
  };
  var INLINE_MATH = { DollarMath: 1, ParenMath: 1 };
  var TEXT_CITE = /^\\(?:citet|citeauthor|textcite|citeyear)\*?(?![a-zA-Z])/;
  var ANY_CITE = /^\\(?:[a-zA-Z]*cite[a-zA-Z]*|[a-zA-Z]*ref|label)\*?(?![a-zA-Z])/;

  function fill(chars, from, to, base, placeholder) {
    for (var i = from; i < to; i++) {
      if (chars[i - base] === '\n') continue;
      chars[i - base] = placeholder ? (i === from ? 'X' : 'x') : ' ';
    }
  }

  // Copies the prose of [from, to) and writes a space over all LaTeX. The result has
  // the same length as the source, so a position in it is a position in the document.
  function maskParagraph(doc, tree, from, to) {
    var source = doc.sliceString(from, to);
    var chars = [];
    for (var i = 0; i < source.length; i++) chars.push(source[i] === '\n' ? '\n' : ' ');

    function oneLine(a, b) { return source.slice(a - from, b - from).indexOf('\n') === -1; }

    tree.iterate({
      from: from,
      to: to,
      enter: function (node) {
        var name = node.name;
        if (node.from < from || node.to > to) {
          // A node that reaches past the paragraph: look inside it, but never copy it whole.
          if (SKIP[name] || INLINE_MATH[name]) return false;
          return undefined;
        }
        if (SKIP[name]) return false;
        if (INLINE_MATH[name]) {
          if (CONFIG.placeholders && oneLine(node.from, node.to)) fill(chars, node.from, node.to, from, true);
          return false;
        }
        if (name === 'Cite' || name === 'UnknownCommand') {
          var head = source.slice(node.from - from, Math.min(node.to, node.from + 24) - from);
          if (TEXT_CITE.test(head)) {
            if (CONFIG.placeholders && oneLine(node.from, node.to)) fill(chars, node.from, node.to, from, true);
            return false;
          }
          if (name === 'Cite' || ANY_CITE.test(head)) return false;
          return undefined;
        }
        if (/Argument$/.test(name)) {
          // An unknown command keeps its argument only when the argument reads as prose.
          var parent = node.node && node.node.parent;
          if (parent && parent.name === 'UnknownCommand') {
            var inner = source.slice(node.from - from + 1, node.to - from - 1).trim();
            if (!/\S\s+\S/.test(inner)) return false;
          }
          return undefined;
        }
        if (name === 'Normal') {
          var text = source.slice(node.from - from, node.to - from);
          // "5{,}459": a comma alone in braces is part of a number.
          if (text === ',' && source[node.from - from - 1] === '{' && source[node.to - from] === '}') return false;
          for (var k = node.from; k < node.to; k++) chars[k - from] = source[k - from];
          return false;
        }
        if (name === 'CtrlSym') {
          // "\%" keeps its percent sign, so "78\%" still reads as a number.
          if (source.slice(node.from - from, node.to - from) === '\\%') chars[node.from - from + 1] = '%';
          return false;
        }
        return undefined;
      }
    });
    return chars.join('');
  }

  // ------------------------------------------------------------------ parsing, with a cache

  var cache = new Map();
  var warned = false;

  function warn(error) {
    if (warned) return;
    warned = true;
    if (window.console) console.warn('[overleaf-grammar] colors are off:', error);
  }

  // The neural tagger answers later. The paragraphs on screen are asked for after each
  // pass, and painted again when their tags are in.
  var wanted = [];
  var version = 0;
  var views = new Set();

  function neural() {
    var tagger = CONFIG.neural && window.__olg.tagger;
    return !!tagger && tagger.ready();
  }

  function refresh(texts) {
    texts.forEach(function (masked) { cache.delete(masked); });
    version += 1;
    views.forEach(function (view) { try { view.dispatch({}); } catch (error) { warn(error); } });
  }

  function analyze(masked) {
    var hit = cache.get(masked);
    if (neural()) wanted.push(masked);
    if (hit) { cache.delete(masked); cache.set(masked, hit); return hit; }
    var marks = /[A-Za-z]{2}/.test(masked) ? window.OLGrammar.analyze(masked, neural() ? 'neural' : CONFIG.backend) : [];
    cache.set(masked, marks);
    if (cache.size > CONFIG.cacheSize) cache.delete(cache.keys().next().value);
    return marks;
  }

  // The first character after \begin{document}, or 0 when the file has no preamble.
  var bodyStarts = new WeakMap();
  function bodyStart(doc) {
    if (bodyStarts.has(doc)) return bodyStarts.get(doc);
    var head = doc.sliceString(0, Math.min(doc.length, 200000));
    var at = head.indexOf('\\begin{document}');
    var value = at === -1 ? (head.indexOf('\\documentclass') === -1 ? 0 : doc.length) : at + 16;
    bodyStarts.set(doc, value);
    return value;
  }

  // The paragraphs that overlap [from, to). A paragraph ends at a blank line.
  function paragraphs(doc, from, to) {
    var start = Math.max(0, from - CONFIG.window);
    var end = Math.min(doc.length, to + CONFIG.window);
    var text = doc.sliceString(start, end);
    var out = [];
    var re = /\n[ \t]*\n/g;
    var pos = 0, m;
    for (;;) {
      m = re.exec(text);
      var stop = m ? m.index : text.length;
      var a = start + pos, b = start + stop;
      if (b > from && a < to && b > a) out.push({ from: a, to: b });
      if (!m) break;
      pos = m.index + m[0].length;
    }
    return out;
  }

  // Every mark for the given ranges of a document, as {from, to, kind}.
  function marksFor(doc, tree, ranges) {
    var out = [];
    var seen = {};
    var body = bodyStart(doc);
    for (var r = 0; r < ranges.length; r++) {
      var paras = paragraphs(doc, ranges[r].from, ranges[r].to);
      for (var p = 0; p < paras.length; p++) {
        var para = paras[p];
        if (seen[para.from] || para.to <= body) continue;
        seen[para.from] = true;
        var from = Math.max(para.from, body);
        var marks = analyze(maskParagraph(doc, tree, from, para.to));
        for (var i = 0; i < marks.length; i++) {
          if (CONFIG[marks[i].kind]) out.push({ from: from + marks[i].from, to: from + marks[i].to, kind: marks[i].kind });
        }
      }
    }
    return out;
  }

  // ------------------------------------------------------------------ the CodeMirror extension

  function buildExtension(CodeMirror) {
    var Decoration = CodeMirror.Decoration;
    var ViewPlugin = CodeMirror.ViewPlugin;
    var EditorView = CodeMirror.EditorView;
    var syntaxTree = CodeMirror.syntaxTree;

    var deco = {};
    var rules = {};
    KINDS.forEach(function (kind) {
      deco[kind] = Decoration.mark({ class: 'olg-' + kind });
      rules['&light .olg-' + kind] = { color: PALETTE.light[kind] };
      rules['&dark .olg-' + kind] = { color: PALETTE.dark[kind] };
    });
    if (CONFIG.punctFill) {
      rules['&light .olg-punct'].backgroundColor = PALETTE.light.punctFill;
      rules['&dark .olg-punct'].backgroundColor = PALETTE.dark.punctFill;
      rules['&light .olg-punct'].borderRadius = rules['&dark .olg-punct'].borderRadius = '2px';
    }

    function compute(view) {
      try {
        var tree = syntaxTree(view.state);
        if (!tree || !tree.topNode || tree.topNode.name !== 'LaTeX') return Decoration.none;
        var marks = marksFor(view.state.doc, tree, view.visibleRanges);
        if (wanted.length) window.OLGrammar.request(wanted.splice(0), refresh);
        var ranges = [];
        for (var i = 0; i < marks.length; i++) ranges.push(deco[marks[i].kind].range(marks[i].from, marks[i].to));
        return Decoration.set(ranges, true);
      } catch (error) {
        warn(error);
        return Decoration.none;
      }
    }

    var plugin = ViewPlugin.define(function (view) {
      views.add(view);
      return {
        decorations: compute(view),
        seen: version,
        update: function (update) {
          if (update.docChanged || update.viewportChanged || this.seen !== version || syntaxTree(update.startState) !== syntaxTree(update.state)) {
            this.seen = version;
            this.decorations = compute(update.view);
          }
        },
        destroy: function () { views.delete(view); }
      };
    }, { decorations: function (value) { return value.decorations; } });

    return [EditorView.baseTheme(rules), plugin];
  }

  // ------------------------------------------------------------------ hook into Overleaf

  var built = new WeakMap();

  window.addEventListener('UNSTABLE_editor:extensions', function (event) {
    try {
      var detail = event.detail;
      if (!detail || !detail.CodeMirror || !detail.extensions || !window.OLGrammar) return;
      if (!built.has(detail.CodeMirror)) built.set(detail.CodeMirror, buildExtension(detail.CodeMirror));
      detail.extensions.push(built.get(detail.CodeMirror));
    } catch (error) {
      warn(error);
    }
  });

  // If the editor exists already, this makes Overleaf ask for extensions again.
  window.dispatchEvent(new CustomEvent('editor:extension-loaded'));

  // For the test page and for the browser console.
  window.__olg = window.__olg || {};
  window.__olg.config = CONFIG;
  window.__olg.palette = PALETTE;
  window.__olg.maskParagraph = maskParagraph;
  window.__olg.marksFor = marksFor;
  window.__olg.buildExtension = buildExtension;

  // ------------------------------------------------------------------ the neural tagger, from the page
  // Overleaf's page does not allow WebAssembly. In the extension the model runs in the
  // extension's own world (tagger-host.js), and this is the page's end of the line to it.
  // A page that loads tagger.js itself, as the Markdown editor does, replaces this.
  var calls = {}, count = 0, hostUp = false;
  window.addEventListener('message', function (event) {
    var d = event.data;
    if (event.source !== window || !d || d.olg !== 'tags') return;
    if (d.hello) { if (!hostUp) { hostUp = true; refresh([]); } return; }   // paint again, so that the request goes out
    var call = calls[d.id];
    delete calls[d.id];
    if (call) (d.tags ? call.resolve : call.reject)(d.tags);
  });
  window.__olg.tagger = window.__olg.tagger || {
    ready: function () { return hostUp; },
    tag: function (text, words) {
      return new Promise(function (resolve, reject) {
        calls[++count] = { resolve: resolve, reject: reject };
        window.postMessage({ olg: 'tag', id: count, text: text, words: words.map(function (w) { return { text: w.text, start: w.start, end: w.end }; }) }, '*');
      });
    }
  };
  window.postMessage({ olg: 'ping' }, '*');
})();
