/*
 * tagger-host.js: runs the neural tagger for the Overleaf page.
 *
 * Overleaf's page does not allow WebAssembly, so the model cannot run there. This content
 * script runs in the extension's own world, next to tagger.js, and answers the page's
 * requests for tags. highlight.js holds the page's end of the line.
 */
(function () {
  'use strict';

  var tagger = window.__olg.tagger;
  var base = chrome.runtime.getURL('vendor/neural/');
  var started = null;

  // The page hears from this script only when the files of the model are there.
  var there = fetch(base + 'vocab.txt', { method: 'HEAD' }).then(function (r) { return r.ok; }, function () { return false; });
  function hello() { there.then(function (yes) { if (yes) window.postMessage({ olg: 'tags', hello: true }, '*'); }); }

  window.addEventListener('message', function (event) {
    var d = event.data;
    if (event.source !== window || !d) return;
    if (d.olg === 'ping') hello();
    if (d.olg !== 'tag') return;
    // The model starts with the first request, so a tab that shows no prose never loads it.
    started = started || tagger.load({ model: base + 'model_q4.onnx', vocab: base + 'vocab.txt', wasm: base });
    started.then(function () { return tagger.tag(d.text, d.words); }).then(function (tags) {
      window.postMessage({ olg: 'tags', id: d.id, tags: tags }, '*');
    }, function (error) {
      if (window.console) console.warn('[overleaf-grammar] the neural tagger failed:', error);
      window.postMessage({ olg: 'tags', id: d.id, tags: null }, '*');
    });
  });
  hello();
})();
