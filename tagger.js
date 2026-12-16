/*
 * tagger.js: part-of-speech tags from a small neural model (MobileBERT), run in the page with
 * onnxruntime-web. It is optional. grammar.js works without it, on its two rule-based taggers.
 *
 *   __olg.tagger.load({ model, vocab, wasm, worker }) -> Promise   fetch the files and start the model
 *   __olg.tagger.tag(text, words) -> Promise<string[]>     one tag per word, in the tag set that
 *                                                          grammar.js uses; words are {text, start, end}
 *
 * The files come from vendor/neural/, which fetch_neural.py fills. `wasm` is the address of
 * that folder: the runtime (onnxruntime-web) is loaded from it too.
 */
(function (root) {
  'use strict';

  var olg = root.__olg = root.__olg || {};
  var vocab = null, session = null, labels = null, queue = Promise.resolve();
  var seen = new Map();   // sentence -> the tags of its pieces, so that an edit re-tags one sentence only
  var CLS = 101, SEP = 102, UNK = 100;

  // ---------------------------------------------------------------- pieces

  // BERT counts every ASCII symbol as punctuation, and so every such character is its own piece.
  function isPunct(ch) { return /[!-\/:-@\[-`{-~]|\p{P}/u.test(ch); }

  // Splits one lowercased word into the longest pieces that the vocabulary holds.
  function wordPieces(word, start, end, ids, offsets) {
    var at = 0, found = [];
    while (at < word.length && word.length <= 100) {
      var stop = word.length, id;
      for (; stop > at; stop--) { id = vocab[(at ? '##' : '') + word.slice(at, stop)]; if (id !== undefined) break; }
      if (stop === at) { found = null; break; }
      found.push([id, Math.min(start + at, end), Math.min(start + stop, end)]);
      at = stop;
    }
    if (!found || !found.length) found = [[UNK, start, end]];
    found.forEach(function (f) { ids.push(f[0]); offsets.push([f[1], f[2]]); });
  }

  // The model's input for one sentence: piece ids, and where each piece sits in the text.
  function pieces(text) {
    var ids = [CLS], offsets = [[0, 0]], word = '', start = 0, end = 0;
    function flush() { if (word) wordPieces(word, start, end, ids, offsets); word = ''; }
    for (var i = 0; i < text.length;) {
      var ch = String.fromCodePoint(text.codePointAt(i)), next = i + ch.length;
      if (/\s/.test(ch)) flush();
      else if (isPunct(ch)) { flush(); wordPieces(ch, i, next, ids, offsets); }
      else if (!/\p{Cc}|\p{Cf}|�/u.test(ch)) {
        var plain = ch.normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase();
        if (plain) { if (!word) start = i; word += plain; end = next; }
      }
      i = next;
    }
    flush();
    ids.push(SEP); offsets.push([0, 0]);
    return { ids: ids, offsets: offsets };
  }

  // ---------------------------------------------------------------- model

  var ort = null;

  function load(opts) {
    var folder = new URL(opts.wasm, root.location.href).href;   // the runtime wants a full address
    return import(folder + 'ort.wasm.min.mjs').then(function (runtime) { ort = runtime; return start(opts, folder); });
  }

  function start(opts, folder) {
    ort.env.wasm.wasmPaths = folder;
    // Several threads need a page that is cross-origin isolated: they about double the speed.
    ort.env.wasm.numThreads = root.crossOriginIsolated ? Math.min(4, root.navigator.hardwareConcurrency || 1) : 1;
    // In a worker, the model never holds up the page. Not every page allows one.
    ort.env.wasm.proxy = !!opts.worker;
    return Promise.all([
      fetch(opts.vocab).then(function (r) { return r.text(); }),
      ort.InferenceSession.create(opts.model, { executionProviders: ['wasm'] }),
    ]).then(function (got) {
      vocab = Object.create(null);
      got[0].split(/\r?\n/).forEach(function (piece, n) { if (piece) vocab[piece] = n; });
      session = got[1];
      labels = LABELS;
    });
  }

  // The Penn tag of every piece of one sentence. Runs one sentence at a time.
  function run(p) {
    var n = p.ids.length;
    function tensor(fill) { var a = new BigInt64Array(n); for (var i = 0; i < n; i++) a[i] = BigInt(fill === null ? p.ids[i] : fill); return new ort.Tensor('int64', a, [1, n]); }
    var job = queue.then(function () {
      return new Promise(function (resolve) { setTimeout(resolve, 0); });   // let the page take a turn between sentences
    }).then(function () {
      return session.run({ input_ids: tensor(null), attention_mask: tensor(1), token_type_ids: tensor(0) });
    }).then(function (out) {
      var logits = out.logits.data, width = labels.length, best = [];
      for (var i = 0; i < n; i++) {
        var top = 0;
        for (var k = 1; k < width; k++) if (logits[i * width + k] > logits[i * width + top]) top = k;
        best.push(top);
      }
      return best;
    });
    queue = job.catch(function () {});
    return job;
  }

  // ---------------------------------------------------------------- tags

  var LABELS = ['O', 'CC', 'CD', 'DT', 'EX', 'FW', 'IN', 'JJ', 'JJR', 'JJS', 'MD', 'NN', 'NNP', 'NNPS', 'NNS', 'PDT', 'POS', 'PRP', 'RB', 'RBR', 'RBS',
    'RP', 'SYM', 'TO', 'UH', 'VB', 'VBD', 'VBG', 'VBN', 'VBP', 'VBZ', 'WDT', 'WP', 'WRB'];
  var UPOS = { CC: 'CCONJ', CD: 'NUM', DT: 'DET', PDT: 'DET', EX: 'PRON', FW: 'X', JJ: 'ADJ', JJR: 'ADJ', JJS: 'ADJ', MD: 'AUX', NN: 'NOUN', NNS: 'NOUN',
    NNP: 'PROPN', NNPS: 'PROPN', POS: 'PART', PRP: 'PRON', RB: 'ADV', RBR: 'ADV', RBS: 'ADV', RP: 'ADP', SYM: 'SYM', TO: 'PART', UH: 'INTJ', WRB: 'ADV', O: 'X' };
  // The Penn tags do not tell an auxiliary from a verb, or "after the review" from "after it runs".
  var AUX = { am: 1, is: 1, are: 1, was: 1, were: 1, be: 1, been: 1, being: 1, "'s": 1, "'re": 1, "'m": 1, have: 1, has: 1, had: 1, having: 1, "'ve": 1, "'d": 1, 'do': 1, does: 1, did: 1 };
  var SCONJ = { 'if': 1, because: 1, although: 1, though: 1, whether: 1, 'while': 1, since: 1, unless: 1, until: 1, as: 1, after: 1, before: 1, once: 1, that: 1, whereas: 1, when: 1, where: 1, so: 1 };

  function upos(tag, text, nextTag) {
    var low = text.toLowerCase().replace(/’/g, "'");
    if (!/[A-Za-z0-9]/.test(text)) return text === '%' ? 'SYM' : 'PUNCT';
    if (low === 'not' || low === "n't") return 'PART';
    if (tag.slice(0, 2) === 'VB') return AUX[low] ? 'AUX' : 'VERB';
    if (tag === 'WDT' || tag === 'WP') return nextTag && /^(?:NN|JJ)/.test(nextTag) ? 'DET' : 'PRON';
    if (tag === 'IN') return SCONJ[low] ? 'SCONJ' : 'ADP';
    return UPOS[tag] || 'X';
  }

  // Tags each sentence apart, then gives every word the tag of its first piece.
  function tag(text, words) {
    var jobs = [], re = /[.!?](?=\s)|\n\s*\n/g, start = 0, m;
    function sentence(from, to) {
      var part = text.slice(from, to), p = pieces(part);
      if (p.ids.length < 3) return;
      if (!seen.has(part)) { if (seen.size > 20000) seen.clear(); seen.set(part, run({ ids: p.ids.slice(0, 512), offsets: p.offsets })); }
      jobs.push(seen.get(part).then(function (best) { return { from: from, offsets: p.offsets, best: best }; }));
    }
    while ((m = re.exec(text))) { sentence(start, m.index + 1); start = m.index + 1; }
    sentence(start, text.length);
    return Promise.all(jobs).then(function (done) {
      var at = {};
      done.forEach(function (s) {
        for (var i = 1; i < s.best.length - 1; i++) { var a = s.from + s.offsets[i][0]; if (!(a in at)) at[a] = labels[s.best[i]]; }
      });
      var penn = words.map(function (w) { for (var a = w.start; a < w.end; a++) if (at[a]) return at[a]; return 'O'; });
      return words.map(function (w, i) { return upos(penn[i], w.text, penn[i + 1]); });
    });
  }

  olg.tagger = { load: load, tag: tag, pieces: pieces, run: run, ready: function () { return !!session; } };
})(typeof window !== 'undefined' ? window : globalThis);
