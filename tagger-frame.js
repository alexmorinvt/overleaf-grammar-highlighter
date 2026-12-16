/*
 * tagger-frame.js: runs the neural tagger inside tagger-frame.html.
 *
 * That page belongs to the extension, so it follows the extension's security policy, which
 * allows WebAssembly. Overleaf's own page does not. tagger-host.js sends the requests of the
 * page here and passes the answers back.
 */
(function () {
  'use strict';

  var tagger = window.__olg.tagger;
  var started = null;

  window.addEventListener('message', function (event) {
    var d = event.data;
    if (event.source !== window.parent || !d || d.olg !== 'tag') return;
    function answer(tags) { event.source.postMessage({ olg: 'tags', id: d.id, tags: tags }, event.origin); }
    // The model starts with the first request, so a tab that shows no prose never loads it.
    started = started || tagger.load({ model: 'vendor/neural/model_q4.onnx', vocab: 'vendor/neural/vocab.txt', wasm: 'vendor/neural/' });
    started.then(function () { return tagger.tag(d.text, d.words); }).then(answer, function (error) {
      if (window.console) console.warn('[overleaf-grammar] the neural tagger failed:', error);
      answer(null);
    });
  });
})();
