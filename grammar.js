/*
 * grammar.js: find the subject, the main verb, the conjunctions, and the punctuation
 * of English prose. No editor code lives here.
 *
 *   OLGrammar.analyze(text, backend) -> [{from, to, kind}]
 *     kind is 'subject', 'verb', 'conj', or 'punct'. Ranges do not overlap.
 *   OLGrammar.tokenize(text, backend) -> the tagged words, for tests.
 *   OLGrammar.request(texts, done). For the `neural` back end: fetch the tags of these texts
 *     in the background and call done(texts) as they arrive. prepare(text) fetches one, as a Promise.
 *     pending() is the number of texts still waiting.
 *
 * The text must already have its LaTeX masked with spaces.
 * A back end tags each word with a part of speech. The rules below do the rest.
 */
(function (root) {
  'use strict';

  // ---------------------------------------------------------------- word lists

  var COORD = { and: 1, but: 1, or: 1, nor: 1 };
  var COORD_LOOSE = { so: 1, yet: 1 };
  var SUBORD_ALWAYS = { 'if': 1, because: 1, although: 1, though: 1, whereas: 1, unless: 1, whether: 1 };
  var SUBORD_CLAUSE = { when: 1, once: 1, 'while': 1, since: 1, until: 1, as: 1, before: 1, after: 1, where: 1, that: 1 };
  // These words open a clause but do not get the conjunction color.
  var CLAUSE_OPENERS = { which: 1, who: 1, whom: 1, whose: 1, how: 1, what: 1, whatever: 1, than: 1, why: 1, whichever: 1, whoever: 1 };
  // "the review that ...": the clause describes the noun before it.
  var RELATIVIZER = { that: 1, which: 1, who: 1, whom: 1, whose: 1 };
  // "once a review is cheap ...": the clause sets the scene for a main clause.
  var ADVERBIAL = { 'if': 1, when: 1, once: 1, because: 1, although: 1, though: 1, 'while': 1, since: 1, unless: 1, until: 1, as: 1, after: 1, before: 1, whereas: 1, where: 1 };
  // "Whether X holds depends on Y": a clause that opens with one of these can be a subject.
  var CLAUSAL_SUBJECT = { whether: 1, what: 1, who: 1, how: 1, why: 1, whatever: 1, that: 1 };
  // "Which reviews cost more?": one of these can open a question about the subject.
  var QUESTION_SUBJECT = { what: 1, which: 1, who: 1, whose: 1 };
  // "Send it to the editor.": like a determiner, one of these starts the object of a command.
  var OBJECT_PRONOUN = { it: 1, them: 1, 'this': 1, these: 1, those: 1 };
  var NOMINATIVE = { we: 1, they: 1, it: 1, he: 1, she: 1, i: 1, you: 1 };
  var DET_PRONOUN = { each: 1, 'this': 1, these: 1, those: 1, all: 1, both: 1, some: 1, many: 1, most: 1, none: 1, one: 1, several: 1, few: 1, neither: 1, either: 1 };
  var POSSESSIVE = { its: 1, their: 1, our: 1, his: 1, her: 1, my: 1, your: 1 };
  // A finite verb cannot directly follow one of these.
  var STRICT_DET = { the: 1, a: 1, an: 1, no: 1, every: 1, its: 1, their: 1, our: 1, his: 1, her: 1, my: 1, your: 1 };
  var ING_FINITE = { bring: 1, sing: 1, ring: 1, spring: 1, swing: 1, cling: 1, sting: 1, fling: 1, string: 1, wring: 1 };
  // Participles that differ from the past tense. Alone, one of these is never the verb of a clause.
  var PURE_PARTICIPLE = { known: 1, given: 1, shown: 1, written: 1, drawn: 1, taken: 1, chosen: 1, seen: 1, done: 1, born: 1, been: 1, gone: 1, grown: 1, driven: 1, proven: 1, broken: 1, spoken: 1, hidden: 1, forgotten: 1, fallen: 1, risen: 1, thrown: 1, worn: 1, torn: 1, begun: 1 };
  // Nouns that take a "that" clause: "the assumption that ...".
  var THAT_NOUNS = { assumption: 1, claim: 1, fact: 1, idea: 1, hypothesis: 1, evidence: 1, result: 1, finding: 1, conclusion: 1, belief: 1, observation: 1, possibility: 1, sense: 1, notion: 1, view: 1, concern: 1, risk: 1, guarantee: 1, condition: 1, requirement: 1, property: 1, premise: 1, proof: 1, intuition: 1, argument: 1, worry: 1, hope: 1, proposition: 1, statement: 1, suggestion: 1, constraint: 1 };

  var NP_POS = { DET: 1, ADJ: 1, NOUN: 1, PROPN: 1, NUM: 1, SYM: 1, PRON: 1 };
  var HEAD_POS = { NOUN: 1, PROPN: 1, PRON: 1 };
  var WORD_CHAR = /[A-Za-z0-9]/;
  // The caller writes inline math and a textual citation as "Xxxx": one capital X, then
  // small x's. The rules read such a word as a noun, and analyze() never colors it.
  var PLACEHOLDER = /^Xx*$/;
  var PUNCT_GAP = /[,;:.!?()]|--/;

  // ---------------------------------------------------------------- back ends

  var backends = {};

  // compromise: rule-based tagger. Needs the global `nlp`.
  backends.compromise = function (text) {
    var nlp = (root.__olg && root.__olg.nlp) || root.nlp;
    if (!nlp) throw new Error('compromise is not loaded');
    var json = nlp(text).json();
    var raw = [];
    var cursor = 0;
    for (var s = 0; s < json.length; s++) {
      var terms = json[s].terms || [];
      for (var t = 0; t < terms.length; t++) {
        var term = terms[t];
        var word = term.text;
        if (!word) continue;
        var at = text.indexOf(word, cursor);
        if (at === -1) continue;
        cursor = at + word.length;
        raw.push({ text: word, start: at, end: cursor, pos: compromisePos(term.tags || [], word) });
      }
    }
    return raw;
  };

  function compromisePos(tags, word) {
    var has = {};
    for (var i = 0; i < tags.length; i++) has[tags[i]] = 1;
    var lower = word.toLowerCase();
    if (has.Conjunction) return (COORD[lower] || COORD_LOOSE[lower]) ? 'CCONJ' : 'SCONJ';
    if (has.Preposition) return 'ADP';
    if (has.Determiner) return 'DET';
    if (has.Auxiliary || has.Modal || has.Copula) return 'AUX';
    if (has.Verb) return 'VERB';
    if (has.Pronoun) return 'PRON';
    if (has.ProperNoun) return 'PROPN';
    if (has.Value || has.Cardinal || has.NumericValue || has.Percent) return 'NUM';
    if (has.Noun) return 'NOUN';
    if (has.Adjective) return 'ADJ';
    if (has.Adverb) return 'ADV';
    if (has.Negative) return 'PART';
    return 'X';
  }

  // wink-nlp: statistical tagger. Needs `winkNLP` and `winkModel` on the root.
  var winkInstance = null;
  backends.wink = function (text) {
    if (!winkInstance) {
      var lib = (root.__olg && root.__olg.winkNLP) || root.winkNLP;
      var model = (root.__olg && root.__olg.winkModel) || root.winkModel;
      if (!lib || !model) throw new Error('wink-nlp is not loaded');
      winkInstance = lib(model, ['sbd', 'pos']);
    }
    var its = winkInstance.its;
    var doc = winkInstance.readDoc(text);
    var raw = [];
    var cursor = 0;
    doc.tokens().each(function (tok) {
      var word = tok.out(its.value);
      var at = text.indexOf(word, cursor);
      if (at === -1) return;
      cursor = at + word.length;
      raw.push({ text: word, start: at, end: cursor, pos: tok.out(its.pos) });
    });
    return raw;
  };

  // both: wink tags every word. Wink often calls a verb a noun when the word can be
  // either ("scores", "costs"). Compromise finds more of those verbs. So a word that
  // wink calls a noun and compromise calls a verb becomes a verb, unless its
  // neighbors rule a verb out.
  backends.both = function (text) {
    var raw = backends.wink(text);
    var other = backends.compromise(text);
    var verbAt = {};
    for (var i = 0; i < other.length; i++) if (other[i].pos === 'VERB') verbAt[other[i].start] = other[i].end;

    function joined(a, b) { return a && b && !PUNCT_GAP.test(text.slice(a.end, b.start)) && WORD_CHAR.test(a.text) && WORD_CHAR.test(b.text); }

    for (var k = 0; k < raw.length; k++) {
      var r = raw[k];
      if (verbAt[r.start] !== r.end) continue;
      var p = raw[k - 1], n = raw[k + 1], n2 = raw[k + 2];
      var near = joined(p, r);
      var prevLower = p ? p.text.toLowerCase() : '';
      // "A review that forwards the output": a verb must follow "that" here.
      if (near && RELATIVIZER[prevLower] && (r.pos === 'ADV' || r.pos === 'ADJ' || r.pos === 'NOUN')) { r.pos = 'VERB'; continue; }
      if (r.pos !== 'NOUN') continue;
      if (p && p.end === r.start) continue;                       // glued to the word before
      // "reviewer rewards.": a verb that this rule adds must have a word after it.
      if (!joined(r, n)) continue;
      // "low-effort reviews": a hyphenated word names the noun after it.
      if (near && p.text.indexOf('-') > 0) continue;
      if (near && raw[k - 2] && raw[k - 2].text === '-' && raw[k - 2].end === p.start) continue;
      // "pressure and signal shrinkage,": after "and", a noun pair that ends the phrase.
      if (near && COORD[prevLower] && n.pos === 'NOUN' && !joined(n, n2)) continue;
      // "by hand", "a USD 100 charge", "the review": no verb can stand here.
      if (near && (p.pos === 'DET' || p.pos === 'ADJ' || p.pos === 'ADP' || p.pos === 'PART' || p.pos === 'NUM' || POSSESSIVE[prevLower])) continue;
      // "low-effort review it": a singular noun does not take a verb without -s,
      // unless "and" joins two nouns before it.
      if (near && p.pos === 'NOUN' && !/s$/.test(p.text) && !/s$/.test(r.text) && !andBefore(raw, k, joined)) continue;
      // "review supply grows": the word names the next noun, and the verb comes after.
      if (joined(r, n) && n.pos === 'NOUN' && joined(n, n2) && (n2.pos === 'VERB' || n2.pos === 'AUX')) continue;
      r.pos = 'VERB';
    }
    return raw;
  };

  // neural: wink's words with the tags of the model in tagger.js. The model answers later, so
  // an editor asks for the tags of its texts with request(). Until they are in, this back end
  // gives the answer of `both`.
  var neuralTags = new Map();
  backends.neural = function (text) {
    var tags = neuralTags.get(text);
    if (!tags) return backends.both(text);
    var raw = backends.wink(text);
    for (var i = 0; i < raw.length; i++) raw[i].pos = tags[i];
    return raw;
  };

  // Resolves to true once the neural tags of `text` are in, and to false if they already were.
  function prepare(text) {
    if (neuralTags.has(text)) return Promise.resolve(false);
    return root.__olg.tagger.tag(text, backends.wink(text)).then(function (tags) {
      if (neuralTags.size > 5000) neuralTags.clear();
      neuralTags.set(text, tags);
      return true;
    });
  }

  // request(texts, done): fetches the neural tags of these texts in the background, one text
  // at a time, and calls done(texts that now have tags) so that the editor can paint them
  // again. A text that was not asked for before goes first: after an edit, that is the
  // paragraph in hand. New texts start the work only after a pause, so that the model does
  // not run on every key. Does nothing when tagger.js is not there or not ready.
  var todo = [], asked = new Set(), arrived = [], notify = null, working = false, pause = 0, told = 0, failed = false;
  function request(texts, done) {
    var tagger = root.__olg && root.__olg.tagger;
    if (failed || !tagger || !tagger.ready()) return;
    var fresh = [], rest = [];
    texts.forEach(function (t) { if (!neuralTags.has(t)) (asked.has(t) ? rest : fresh).push(t); });
    if (asked.size > 20000) asked.clear();
    fresh.forEach(function (t) { asked.add(t); });
    todo = fresh.concat(rest);
    notify = done;
    if (fresh.length) { clearTimeout(pause); pause = setTimeout(function () { pause = 0; work(); }, 300); } else work();
  }

  function work() {
    if (working || pause) return;
    var text = todo.shift();
    if (text === undefined) return;
    working = true;
    prepare(text).then(function (got) {
      working = false;
      if (got) arrived.push(text);
      // Tell the editor at most five times a second, and once more when the work is done.
      if (arrived.length && (!todo.length || Date.now() - told > 200)) { told = Date.now(); notify(arrived.splice(0)); }
      setTimeout(work, 0);
    }, function () { working = false; failed = true; todo = []; });   // the model broke: keep the answer of `both`
  }

  function andBefore(raw, k, joined) {
    for (var j = k - 1; j > 0; j--) {
      if (!joined(raw[j - 1], raw[j])) return false;
      var w = raw[j - 1];
      if (w.text.toLowerCase() === 'and') return true;
      if (!(NP_POS[w.pos] || w.pos === 'VERB')) return false;
    }
    return false;
  }

  // ---------------------------------------------------------------- tokens

  function verbalPos(pos) { return pos === 'VERB' || pos === 'AUX'; }

  // Turns the raw back-end tokens into words: joins hyphenated compounds and
  // possessives, drops punctuation, and records the punctuation between words.
  function buildTokens(text, raw) {
    var words = [];
    for (var i = 0; i < raw.length; i++) {
      var r = raw[i];
      var prev = words.length ? words[words.length - 1] : null;
      var glued = prev && prev.end === r.start;
      // possessive: reviewer + 's
      if (glued && /^['’]s?$/.test(r.text)) { prev.end = r.end; prev.poss = true; continue; }
      // hyphenated compound: weak + - + accept
      if (glued && r.text === '-' && raw[i + 1] && raw[i + 1].start === r.end && WORD_CHAR.test(raw[i + 1].text)) {
        var tail = raw[i + 1];
        prev.end = tail.end;
        prev.pos = tail.pos;
        prev.compound = true;
        i += 1;
        continue;
      }
      if (r.text === '%') { words.push({ start: r.start, end: r.end, pos: 'SYM' }); continue; }
      if (!WORD_CHAR.test(r.text)) continue; // punctuation lives in the gaps
      words.push({ start: r.start, end: r.end, pos: r.pos, compound: r.text.indexOf('-') > 0 });
    }
    var sent = 0, k, w;
    for (k = 0; k < words.length; k++) {
      w = words[k];
      w.text = text.slice(w.start, w.end);
      if (PLACEHOLDER.test(w.text)) { w.pos = 'PROPN'; w.placeholder = true; }
      w.lower = w.text.toLowerCase().replace(/['’]s?$/, '');
      var gap = text.slice(k ? words[k - 1].end : 0, w.start);
      // "IJCAI--ECAI": a dash with no space around it joins two words. It is not a clause break.
      w.punctBefore = PUNCT_GAP.test(gap) && /\s/.test(gap);
      w.commaBefore = /,/.test(gap);
      w.colonBefore = /:/.test(gap);
      if (k && (/[.!?]/.test(gap) || /\n\s*\n/.test(gap))) sent += 1;
      w.sent = sent;
    }
    // Every word of a sentence that ends in a question mark gets `question`.
    for (k = words.length - 1; k >= 0; k--) {
      var after = words[k + 1];
      words[k].question = after && after.sent === words[k].sent ? after.question
        : /^[^.!]*\?/.test(text.slice(words[k].end, after ? after.start : text.length));
    }
    for (k = 0; k < words.length; k++) {
      w = words[k];
      var p = words[k - 1], n = words[k + 1];
      var pNear = p && p.sent === w.sent && !w.punctBefore;
      var nNear = n && n.sent === w.sent && !n.punctBefore;
      // "low-effort reviews": a hyphenated noun before a noun describes it.
      if (w.compound && w.pos === 'NOUN' && nNear && n.pos === 'NOUN') { w.pos = 'ADJ'; continue; }
      // "Review the draft.", "plot the learning curves": before a determiner, a word in its
      // base form is a command, even where the tagger calls it a name or a noun.
      var command = nNear && (n.pos === 'DET' || OBJECT_PRONOUN[n.lower]) && !/(?:s|ed|ing)$/.test(w.lower);
      if (command && !pNear && !w.placeholder && (w.pos === 'PROPN' || w.pos === 'NOUN')) w.pos = 'VERB';
      if (w.pos !== 'VERB') continue;
      var nounNext = nNear && (n.pos === 'NOUN' || n.pos === 'PROPN' || n.pos === 'ADJ');
      if (w.compound) {
        // "weak-accept scores", "LLM-generated reviews": the compound describes a noun.
        // "ICML 2026 desk-rejected 497 submissions": the compound is the verb.
        var subjectBefore = pNear && (p.pos === 'NOUN' || p.pos === 'PROPN' || p.pos === 'NUM' || p.pos === 'PRON');
        if (!(subjectBefore && nNear && !nounNext && /(?:ed|s)$/.test(w.lower))) w.pos = 'ADJ';
        continue;
      }
      // "an invited reviewer", "against automated pipelines": a participle that describes a noun.
      var p0 = words[k - 2];
      var detAdverb = pNear && p.pos === 'ADV' && p0 && p0.sent === w.sent && !p.punctBefore && STRICT_DET[p0.lower];
      if (detAdverb || (pNear && (STRICT_DET[p.lower] || p.poss || (p.pos === 'ADP' && p.lower !== 'to')))) {
        w.pos = nounNext ? 'ADJ' : 'NOUN';
        // "between reject and accept": the word after "and" plays the same part.
        var n2 = words[k + 2];
        if (nNear && COORD[n.lower] && n2 && n2.sent === w.sent && !n2.punctBefore && n2.pos === 'VERB') n2.pos = w.pos;
        continue;
      }
      // "so review supply grows": with no subject before it, a verb that stands before
      // a noun and that noun's verb is a noun itself.
      // "Pay in our model never depends on ...", "so review supply grows": a verb with no
      // subject before it is a noun when another verb follows it in the same stretch.
      // "A careful reviewer still gains": look past an adverb for the subject.
      var sp = p, spNear = pNear;
      if (spNear && sp.pos === 'ADV' && words[k - 2] && words[k - 2].sent === w.sent && !sp.punctBefore) sp = words[k - 2];
      var subjectLike = spNear && (sp.pos === 'NOUN' || sp.pos === 'PROPN' || sp.pos === 'PRON' || sp.pos === 'NUM' || sp.pos === 'SYM');
      subjectLike = subjectLike || pNear && (p.pos === 'NOUN' || p.pos === 'PROPN' || p.pos === 'PRON' || p.pos === 'NUM' || p.pos === 'SYM' || p.pos === 'AUX' || p.pos === 'PART' || p.lower === 'to');
      if (!subjectLike && !command && !COORD[p ? p.lower : ''] && laterVerb(words, k)) w.pos = 'NOUN';
    }
    return words;
  }

  // True when a verb follows word k before any punctuation, conjunction, or clause opener.
  function laterVerb(words, k) {
    for (var j = k + 1; j < words.length; j++) {
      var w = words[j];
      if (w.sent !== words[k].sent || w.punctBefore) return false;
      if (COORD[w.lower] || COORD_LOOSE[w.lower] || SUBORD_ALWAYS[w.lower] || SUBORD_CLAUSE[w.lower] || CLAUSE_OPENERS[w.lower]) return false;
      if (w.lower === 'to') return false;
      if (verbalPos(w.pos)) return true;
    }
    return false;
  }

  // ---------------------------------------------------------------- verb groups

  function isVerbal(w) { return !!w && verbalPos(w.pos); }

  function findGroups(words) {
    var groups = [];
    var i = 0;
    while (i < words.length) {
      var w = words[i];
      if (!isVerbal(w)) { i += 1; continue; }
      var start = i, end = i, hasAux = w.pos === 'AUX', allAux = w.pos === 'AUX';
      for (;;) {
        var n = words[end + 1];
        if (!n || n.sent !== w.sent || n.punctBefore) break;
        if (allAux && isVerbal(n)) { end += 1; if (n.pos === 'VERB') allAux = false; continue; }
        var n2 = words[end + 2];
        var filler = n.lower === 'not' || n.lower === 'never' || n.pos === 'ADV' || n.pos === 'PART';
        if (allAux && filler && n.lower !== 'to' && isVerbal(n2) && n2.sent === w.sent && !n2.punctBefore) {
          end += 2; if (n2.pos === 'VERB') allAux = false; continue;
        }
        break;
      }
      var head = words[end];
      var before = words[start - 1];
      var infinitive = !!before && before.lower === 'to' && before.sent === w.sent && !w.punctBefore;
      var gerund = !hasAux && head.lower.length > 4 && /ing$/.test(head.lower) && !ING_FINITE[head.lower];
      var participle = !hasAux && !!PURE_PARTICIPLE[head.lower];
      if ((gerund || participle) && start === end && !infinitive) {
        // "reporting", "moving": an -ing word with no auxiliary acts as a noun here.
        // "a condition known as X": a bare participle describes the noun before it.
        w.pos = gerund ? 'NOUN' : 'ADJ';
        i = end + 1;
        continue;
      }
      groups.push({ start: start, end: end, hasAux: hasAux, finite: !infinitive && !gerund && !participle,
                    status: 'none', subject: null, marked: false, sent: w.sent, opener: -1 });
      i = end + 1;
    }
    return groups;
  }

  // ---------------------------------------------------------------- clauses

  // True when a finite verb follows word k before the next punctuation mark.
  function verbFollows(words, k) {
    for (var j = k + 1; j < words.length; j++) {
      var w = words[j];
      if (w.sent !== words[k].sent || w.punctBefore) return false;
      if (isVerbal(w) && words[j - 1].lower !== 'to') return true;
    }
    return false;
  }

  // True when a subject and its verb come right after word k: "as [a careful review] does".
  function clauseFollows(words, k) {
    var j = k + 1, nouns = 0;
    for (; j < words.length; j++) {
      var w = words[j];
      if (w.sent !== words[k].sent || w.punctBefore) return false;
      if (NP_POS[w.pos] && !isVerbal(w)) { nouns += 1; continue; }
      break;
    }
    if (!nouns || j >= words.length) return false;
    var v = words[j];
    if (v.sent !== words[k].sent || v.punctBefore) return false;
    if (v.pos === 'ADV' && words[j + 1] && words[j + 1].sent === v.sent && !words[j + 1].punctBefore) v = words[j + 1];
    return isVerbal(v);
  }

  // "that share", "of that reviewer's scores": the word points at a noun.
  // "reason that H-DIPP does not work": the word opens a clause.
  function isThatDeterminer(words, k) {
    var w = words[k], n = words[k + 1], p = words[k - 1];
    if (w.lower !== 'that') return false;
    if (!n || n.sent !== w.sent || n.punctBefore) return false;
    if (!(n.pos === 'NOUN' || n.pos === 'ADJ' || n.pos === 'PROPN' || n.pos === 'NUM')) return false;
    if (!p || p.sent !== w.sent) return true;                   // "That spread rests ..."
    if (p.pos === 'ADP' && !w.punctBefore) return true;         // "of that reviewer's ..."
    return !verbFollows(words, k);                              // "rewards that clustering as well."
  }

  function opensClause(words, k) {
    var w = words[k];
    if (SUBORD_ALWAYS[w.lower] || CLAUSE_OPENERS[w.lower]) return true;
    if (w.lower === 'that') return !isThatDeterminer(words, k);
    if (w.lower === 'as') return !comparisonAs(words, k);
    if (SUBORD_CLAUSE[w.lower]) return true;
    return false;
  }

  // "as often as real work": the first "as" is an adverb, and the second one compares
  // two things unless a clause follows it.
  function comparisonAs(words, k) {
    var n = words[k + 1], n2 = words[k + 2], p = words[k - 1], p2 = words[k - 2];
    if (n && n2 && n2.lower === 'as' && (n.pos === 'ADV' || n.pos === 'ADJ') && n2.sent === words[k].sent) return true;
    if (p && p2 && p2.lower === 'as' && (p.pos === 'ADV' || p.pos === 'ADJ') && p2.sent === words[k].sent) return !clauseFollows(words, k);
    return false;
  }

  function isCoord(w) {
    return !!COORD[w.lower] || (!!COORD_LOOSE[w.lower] && (w.pos === 'CCONJ' || w.pos === 'SCONJ' || w.pos === 'ADV'));
  }

  // Walks left from word `from`, across the words that can belong to a subject.
  // Stops at punctuation, at a word that opens a clause, at a verb, or at the sentence start.
  function walkLeft(words, from) {
    var first = words[from];
    var k = from - 1;
    var span = [];
    var boundary = 'START', boundaryIndex = -1;
    for (;;) {
      if (k < 0 || words[k].sent !== first.sent) { boundary = 'START'; break; }
      if (words[k + 1].punctBefore) { boundary = 'PUNCT'; boundaryIndex = k; break; }
      var w = words[k];
      if (opensClause(words, k)) { boundary = 'SUB'; boundaryIndex = k; break; }
      if (isVerbal(w)) {
        var to = words[k - 1], noun = words[k - 2];
        var nounTo = to && noun && to.lower === 'to' && to.sent === first.sent && noun.sent === first.sent &&
          !w.punctBefore && !to.punctBefore && (noun.pos === 'NOUN' || noun.pos === 'PROPN');
        if (nounTo) { span.unshift(k); span.unshift(k - 1); k -= 2; continue; }
        boundary = 'VERB'; boundaryIndex = k; break;
      }
      if (isCoord(w) || NP_POS[w.pos] || w.pos === 'ADP' || w.pos === 'ADV' || w.pos === 'PART' || w.pos === 'SCONJ' || w.pos === 'CCONJ') {
        span.unshift(k); k -= 1; continue;
      }
      boundary = 'OTHER'; boundaryIndex = k; break;
    }
    return { span: span, boundary: boundary, boundaryIndex: boundaryIndex };
  }

  function hasHead(words, span) {
    for (var i = 0; i < span.length; i++) {
      var w = words[span[i]];
      if (HEAD_POS[w.pos]) return true;
    }
    if (!span.length) return false;
    var last = words[span[span.length - 1]];
    return last.lower === 'one' || (span.length === 1 && !!DET_PRONOUN[last.lower]);
  }

  function stripEdges(words, span) {
    var a = 0, b = span.length;
    var lead = [];
    while (a < b) {
      var w = words[span[a]];
      if (isCoord(w) || w.pos === 'ADV' || w.pos === 'CCONJ') { if (isCoord(w)) lead.push(span[a]); a += 1; } else break;
    }
    while (b > a && (words[span[b - 1]].pos === 'ADV' || words[span[b - 1]].pos === 'PART') && !words[span[b - 1]].poss) b -= 1;
    return { span: span.slice(a, b), lead: lead };
  }

  // The place where a new noun phrase starts inside a span: "cheap | a careful one".
  // With afterPredicate, a noun may not come before the new phrase: in
  // "the papers | a venue wants", the second phrase belongs to a clause about the papers.
  function restart(words, span, afterPredicate) {
    for (var i = span.length - 1; i > 0; i--) {
      var w = words[span[i]], p = words[span[i - 1]];
      var starts = w.pos === 'DET' || (w.pos === 'PRON' && NOMINATIVE[w.lower]) || (w.pos === 'PROPN' && p.pos !== 'PROPN');
      var ends = p.pos === 'NUM' || p.pos === 'SYM' || p.pos === 'ADJ' || p.pos === 'ADV';
      if (!afterPredicate) ends = ends || p.pos === 'NOUN' || p.pos === 'PROPN';
      if (starts && ends && !p.poss) return i;
    }
    return -1;
  }

  // "from a share of 11.3% H-DIPP" -> "H-DIPP". A leading preposition phrase is not the subject.
  function dropLeadingPhrase(words, span) {
    if (!span.length) return span;
    var last = words[span[span.length - 1]];
    if (NOMINATIVE[last.lower] && last.pos === 'PRON') {
      if (span.length > 1 && words[span[0]].pos !== 'ADP' && words[span[0]].pos !== 'ADV') return [];
      return [span[span.length - 1]];
    }
    if (words[span[0]].pos !== 'ADP') return span;
    var i = restart(words, span);
    return i > 0 ? span.slice(i) : [];
  }

  // The subject that a span holds, or null.
  function subjectOf(words, span) {
    if (!hasHead(words, span)) return null;
    var subject = dropLeadingPhrase(words, span);
    return subject.length && hasHead(words, subject) ? subject : null;
  }

  function classify(words, groups) {
    var byWord = {};
    for (var g = 0; g < groups.length; g++) for (var x = groups[g].start; x <= groups[g].end; x++) byWord[x] = groups[g];
    var info = { subBoundary: {}, leadCoord: {} };
    var prevInSent = null;   // the last verb group with a known status in this sentence
    var pending = null;      // a subject that still waits for its verb: "A review that ... costs"
    var mainSeen = false;
    var sent = -1;

    function setMain(grp, subject, leads) {
      grp.status = 'main'; grp.marked = true; grp.subject = subject || null;
      if (leads) for (var l = 0; l < leads.length; l++) info.leadCoord[leads[l]] = true;
      mainSeen = true;
      if (subject) pending = null;
    }

    function usePending(grp) {
      var p = pending;
      pending = null;
      if (p.status === 'main') setMain(grp, p.subject, p.lead); else grp.status = 'sub';
    }

    for (var i = 0; i < groups.length; i++) {
      var grp = groups[i];
      if (grp.sent !== sent) { sent = grp.sent; prevInSent = null; pending = null; mainSeen = false; }
      var walk = walkLeft(words, grp.start);
      if (walk.boundary === 'SUB') grp.opener = walk.boundaryIndex;
      if (!grp.finite) continue;
      if (walk.boundary === 'SUB') info.subBoundary[walk.boundaryIndex] = true;
      var parts = stripEdges(words, walk.span);
      var span = parts.span;
      var nearest = walk.boundary === 'VERB' ? byWord[walk.boundaryIndex] : prevInSent;
      // "Does ...", "What do ...": no subject stands before this verb in its clause.
      grp.lone = walk.boundary === 'SUB' || (walk.boundary !== 'VERB' && !span.length);

      if (walk.boundary === 'SUB' && asksForSubject(words, walk.boundaryIndex)) {
        // "Which reviews cost more?": the question is the main clause.
        setMain(grp, [walk.boundaryIndex].concat(span));
      } else if (walk.boundary === 'SUB') {
        grp.status = 'sub';
        var opener = words[walk.boundaryIndex];
        if (RELATIVIZER[opener.lower]) {
          // "A review that forwards X costs Y": remember "A review" for the verb "costs".
          var back = walkLeft(words, walk.boundaryIndex);
          var backParts = stripEdges(words, back.span);
          if (back.boundary === 'SUB') {
            info.subBoundary[back.boundaryIndex] = true;
            pending = { status: 'sub' };
          } else if (back.boundary !== 'VERB') {
            var antecedent = subjectOf(words, backParts.span);
            if (antecedent) pending = { status: 'main', subject: antecedent, lead: backParts.lead };
          } else {
            // "... and a price that deters it deters everyone": a new clause after "and".
            var bc = -1;
            for (var b = 0; b < back.span.length; b++) if (isCoord(words[back.span[b]])) bc = b;
            var afterAnd = bc >= 0 ? stripEdges(words, back.span.slice(bc + 1)).span : [];
            if (hasHead(words, afterAnd)) pending = { status: nearestStatus(groups, i) || 'main', subject: afterAnd };
          }
        }
      } else if (walk.boundary === 'VERB') {
        var c = -1;
        for (var s = 0; s < walk.span.length; s++) if (isCoord(words[walk.span[s]])) c = s;
        if (nearest && nearest.lone && nearest.start === nearest.end && auxOnly(words, nearest) &&
            words[grp.end].question && subjectOf(words, span)) {
          // "Does the venue pay?", "What do we want?": the subject stands between the two verbs.
          nearest.status = 'main'; nearest.marked = true; nearest.subject = null;
          setMain(grp, subjectOf(words, span));
        } else if (c >= 0) {
          var after = stripEdges(words, walk.span.slice(c + 1)).span;
          if (hasHead(words, after)) {
            // "... and scores are independent": a new clause after the conjunction.
            var inherited = nearestStatus(groups, i) || 'main';
            if (inherited === 'main') setMain(grp, after); else grp.status = inherited;
          } else if (!after.length) {
            // A verb with no subject of its own shares the subject of an earlier verb.
            var partner = nearest;
            if (partner && partner.status === 'sub' && auxOnly(words, partner) && words[grp.end].pos === 'VERB') {
              // "gives X whatever the paper is and otherwise scores": a full verb pairs with
              // the full verb "gives", not with the bare "is".
              var earlier = previousMain(words, groups, i);
              if (earlier) partner = earlier;
            }
            if (partner && partner.status === 'main') setMain(grp, null);
            else grp.status = partner ? partner.status : 'none';
          }
        } else if (reducedClause(words, nearest, grp)) {
          // "A paper reviewed in mode j is recommended": "reviewed" describes the paper,
          // and this verb is the verb of the clause.
          var kept = nearest.subject;
          nearest.marked = false; nearest.subject = null; nearest.status = 'none';
          setMain(grp, kept);
        } else if (pending) {
          usePending(grp);
        } else if (!hasHead(words, span) && ((!mainSeen && clausalSubject(words, grp)) || clauseIsSubject(words, nearest))) {
          // "Whether that condition holds depends on ...": the subject is a whole clause.
          setMain(grp, null);
        } else if (nearest && nearest.status === 'sub' && nearest.opener >= 0 && ADVERBIAL[words[nearest.opener].lower]) {
          // "once a low-effort review is cheap a careful one has to be paid for"
          var cut = restart(words, span, true);
          // "Once the reviewer reads the paper the venue pays.": while the sentence has no
          // main clause yet, a noun may come before the new phrase.
          if (cut < 0 && !mainSeen) cut = restart(words, span, false);
          var tailSpan = cut > 0 ? span.slice(cut) : null;
          // "When the paper is accepted we pay.": or the new phrase comes right after the verb.
          if (!tailSpan && !mainSeen && span.length && span[0] === nearest.end + 1 && startsPhrase(words[span[0]])) tailSpan = span;
          if (tailSpan && hasHead(words, tailSpan)) setMain(grp, tailSpan);
        }
      } else {
        // START, PUNCT, or OTHER: a new clause can begin here.
        var subject = subjectOf(words, span);
        if (subject) {
          setMain(grp, subject, parts.lead);
        } else if (!span.length) {
          var comma = walk.boundary === 'PUNCT' && words[walk.span.length ? walk.span[0] : grp.start].commaBefore;
          var opening = !mainSeen && !pending && walk.boundary === 'PUNCT' && !parts.lead.length ? openingSubject(words, grp) : null;
          if (pending && walk.boundary === 'PUNCT' && !parts.lead.length) {
            // "A paper that ..., and not because ..., is now nearly free"
            usePending(grp);
          } else if (opening) {
            setMain(grp, opening);
          } else if (prevInSent && (parts.lead.length || comma)) {
            // "predicts ..., sees ..., and predicts": the verbs share one subject.
            // After a comma, the verb pairs with the main verb of the sentence if there is one:
            // "describe an attack in which agents flood a venue, and discuss fees".
            var anchor = lastMain(groups, i) || prevInSent;
            if (anchor.status === 'main') setMain(grp, null, parts.lead);
            // "If the fee fails, try a deposit.": a command after an opening clause.
            else if (!mainSeen && !parts.lead.length && droppedSubject(words, grp)) setMain(grp, null);
            else grp.status = anchor.status;
          } else if (!mainSeen && !parts.lead.length && droppedSubject(words, grp)) {
            // "Take the first score.", "Could take ...", "TODO: run the audit.": a command or a
            // note leaves its subject out.
            setMain(grp, null);
          }
        }
      }
      if (grp.status !== 'none') prevInSent = grp;
    }
    return info;
  }

  // True when word `o` opens a direct question about its subject: "Which reviews cost more?".
  // Only a conjunction, an adverb, or a label that ends in a colon may stand before it.
  function asksForSubject(words, o) {
    if (!words[o].question || !QUESTION_SUBJECT[words[o].lower]) return false;
    for (var k = o; k > 0 && words[k - 1].sent === words[o].sent && !(words[k].punctBefore && !words[k].commaBefore); k--) {
      if (!isCoord(words[k - 1]) && words[k - 1].pos !== 'ADV') return false;
    }
    return true;
  }

  // True when this verb can stand with no subject. Not in a question, not an -ing word,
  // not a bare participle ("Blocked by ...", "Tested in Chrome."), and not the first word
  // of a label that ends in a colon ("Run time per epoch: 14 min").
  function droppedSubject(words, grp) {
    var v = words[grp.end], next = words[grp.end + 1];
    var near = !!next && next.sent === v.sent && !next.punctBefore;
    if (v.question || /ing$/.test(v.lower)) return false;
    if (grp.hasAux) return true;
    if (/ed$/.test(v.lower) && (!near || next.pos === 'ADP')) return false;
    if (near && (next.pos === 'DET' || next.pos === 'PRON')) return true;   // "Check the logs: nothing unusual."
    for (var k = grp.end + 1; k < words.length && words[k].sent === v.sent && !words[k].punctBefore; k++);
    return !(words[k] && words[k].sent === v.sent && words[k].colonBefore);
  }

  function startsPhrase(w) { return w.pos === 'DET' || w.pos === 'PROPN' || (w.pos === 'PRON' && !!NOMINATIVE[w.lower]); }

  // True when `first` is a marked verb that reads better as a participle: it ends in -ed,
  // a preposition or an adverb follows it, and `grp` comes after it with no break.
  function reducedClause(words, first, grp) {
    if (!first || !first.marked || !first.subject || first.hasAux || first.start !== first.end) return false;
    if (first.sent !== grp.sent) return false;
    var v = words[first.end], next = words[first.end + 1];
    if (!/ed$/.test(v.lower) && !PURE_PARTICIPLE[v.lower]) return false;
    if (!next || next.punctBefore || !(next.pos === 'ADP' || next.pos === 'ADV')) return false;
    if (words[first.subject[first.subject.length - 1]].pos === 'PRON') return false;
    for (var x = first.end + 1; x <= grp.start; x++) if (words[x].punctBefore) return false;
    return true;
  }

  // "One of its reviews, drawn at random, decides": the noun phrase that opens the
  // sentence, when an aside between commas separates it from its verb.
  function openingSubject(words, grp) {
    var k = grp.start;
    while (k > 0 && words[k - 1].sent === grp.sent) k -= 1;
    var span = [];
    for (var j = k; j < grp.start; j++) {
      if (j > k && words[j].punctBefore) break;
      span.push(j);
    }
    if (span.length === grp.start - k) return null;          // no aside in between
    var first = words[span[0]];
    if (first.pos === 'ADP' || first.pos === 'ADV' || first.pos === 'SCONJ' || first.pos === 'CCONJ') return null;
    for (var s = 0; s < span.length; s++) {
      var w = words[span[s]];
      if (isVerbal(w) || opensClause(words, span[s]) || !(NP_POS[w.pos] || w.pos === 'ADP')) return null;
    }
    return hasHead(words, span) ? span : null;
  }

  // True when the sentence of this verb opens with a clause that can be its subject.
  function clausalSubject(words, grp) {
    var k = grp.start;
    while (k > 0 && words[k - 1].sent === grp.sent) k -= 1;
    var first = words[k];
    if (!CLAUSAL_SUBJECT[first.lower]) return false;
    if (first.lower === 'that' && isThatDeterminer(words, k)) return false;
    for (var j = k + 1; j <= grp.start; j++) if (words[j].punctBefore) return false;
    return true;
  }

  // "..., and what the flood pays for is the audit": the clause before this verb opens
  // with a word such as "what" at the start of a clause, so the clause is the subject.
  function clauseIsSubject(words, nearest) {
    if (!nearest || nearest.status !== 'sub' || nearest.opener < 0) return false;
    var o = nearest.opener, opener = words[o], before = words[o - 1];
    if (!CLAUSAL_SUBJECT[opener.lower] || opener.lower === 'that' || opener.lower === 'who') return false;
    if (!before || before.sent !== opener.sent || opener.punctBefore) return true;
    return isCoord(before);
  }

  function auxOnly(words, grp) {
    for (var x = grp.start; x <= grp.end; x++) if (words[x].pos === 'VERB') return false;
    return true;
  }

  // The last marked main verb before group i, with no punctuation in between.
  function previousMain(words, groups, i) {
    for (var j = i - 1; j >= 0; j--) {
      var g = groups[j];
      if (g.sent !== groups[i].sent) return null;
      if (g.status === 'main' && g.marked) {
        for (var x = g.end + 1; x <= groups[i].start; x++) if (words[x].punctBefore) return null;
        return g;
      }
    }
    return null;
  }

  function lastMain(groups, i) {
    for (var j = i - 1; j >= 0; j--) {
      if (groups[j].sent !== groups[i].sent) return null;
      if (groups[j].status === 'main' && groups[j].marked) return groups[j];
    }
    return null;
  }

  function nearestStatus(groups, i) {
    for (var j = i - 1; j >= 0; j--) {
      if (groups[j].sent !== groups[i].sent) return null;
      if (groups[j].status === 'main' || groups[j].status === 'sub') return groups[j].status;
    }
    return null;
  }

  // ---------------------------------------------------------------- conjunctions

  function isConjunction(words, k, info) {
    var w = words[k];
    if (w.compound) return false;
    var next = words[k + 1];
    var prev = words[k - 1];
    var nextNear = next && next.sent === w.sent && !next.punctBefore;
    var prevNear = prev && prev.sent === w.sent && !w.punctBefore;
    if (COORD[w.lower]) return true;
    if (SUBORD_ALWAYS[w.lower]) return true;
    if (COORD_LOOSE[w.lower]) {
      if (info.leadCoord[k]) return true;
      return w.pos === 'CCONJ' || w.pos === 'SCONJ';
    }
    if (w.lower === 'that') {
      if (isThatDeterminer(words, k)) return false;
      if (!nextNear || isVerbal(next)) return false;                  // "scores that predict"
      if (w.punctBefore && prev && prev.sent === w.sent) return true; // "first, that ..."
      if (prevNear && (isVerbal(prev) || THAT_NOUNS[prev.lower] || isCoord(prev))) return true;
      return false;
    }
    if (SUBORD_CLAUSE[w.lower]) {
      // "as the share rises" has a clause after it. "as well" and "before the flood," do not.
      return !!info.subBoundary[k] || clauseFollows(words, k);
    }
    return false;
  }

  // ---------------------------------------------------------------- punctuation

  function punctuation(text) {
    var out = [];
    var re = /---?|[,;:.!?()]/g;
    var m;
    while ((m = re.exec(text))) {
      var at = m.index, ch = m[0];
      if ((ch === '.' || ch === ',') && /[0-9]/.test(text.charAt(at - 1)) && /[0-9]/.test(text.charAt(at + 1))) continue;
      out.push({ from: at, to: at + ch.length, kind: 'punct' });
    }
    return out;
  }

  // ---------------------------------------------------------------- entry points

  function tokenize(text, backend) {
    var fn = backends[backend || 'both'];
    if (!fn) throw new Error('unknown back end: ' + backend);
    var words = buildTokens(text, fn(text));
    findGroups(words); // settles which -ing words and participles act as nouns
    return words;
  }

  function analyze(text, backend) {
    var fn = backends[backend || 'both'];
    if (!fn) throw new Error('unknown back end: ' + backend);
    var words = buildTokens(text, fn(text));
    var groups = findGroups(words);
    var info = classify(words, groups);
    var kindOf = {};
    var g, k;
    for (g = 0; g < groups.length; g++) {
      var grp = groups[g];
      if (!grp.marked) continue;
      if (grp.subject) for (k = 0; k < grp.subject.length; k++) kindOf[grp.subject[k]] = 'subject';
      for (k = grp.start; k <= grp.end; k++) if (words[k].pos !== 'ADV') kindOf[k] = 'verb';
    }
    for (k = 0; k < words.length; k++) if (isConjunction(words, k, info)) kindOf[k] = 'conj';
    var out = punctuation(text);
    for (k = 0; k < words.length; k++) {
      if (kindOf[k] && !words[k].placeholder) out.push({ from: words[k].start, to: words[k].end, kind: kindOf[k] });
    }
    out.sort(function (a, b) { return a.from - b.from; });
    return out;
  }

  root.OLGrammar = { analyze: analyze, tokenize: tokenize, punctuation: punctuation, backends: backends, prepare: prepare, request: request,
    pending: function () { return todo.length + (working ? 1 : 0); } };
})(typeof window !== 'undefined' ? window : globalThis);
