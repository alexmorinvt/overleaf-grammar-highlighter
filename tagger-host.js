/*
 * tagger-host.js: connects the Overleaf page to the neural tagger.
 *
 * Overleaf's page does not allow WebAssembly, and Chrome applies that rule to a content
 * script too. So the model runs in tagger-frame.html, a hidden page of the extension that
 * this content script puts in the tab. This script passes the page's requests for tags to
 * that page, and the answers back. highlight.js holds the page's end of the line.
 */
(function () {
  'use strict';

  var frame = null;
  var loaded = null;
  var origin = new URL(chrome.runtime.getURL('')).origin;

  // The page hears from this script only when the files of the model are there.
  var there = fetch(chrome.runtime.getURL('vendor/neural/vocab.txt'), { method: 'HEAD' }).then(function (r) { return r.ok; }, function () { return false; });
  function hello() { there.then(function (yes) { if (yes) window.postMessage({ olg: 'tags', hello: true }, '*'); }); }

  // The hidden page is made with the first request, so a tab that shows no prose never loads it.
  function start() {
    loaded = loaded || new Promise(function (resolve) {
      frame = document.createElement('iframe');
      frame.src = chrome.runtime.getURL('tagger-frame.html');
      frame.style.display = 'none';
      frame.addEventListener('load', resolve);
      document.documentElement.appendChild(frame);
    });
    return loaded;
  }

  window.addEventListener('message', function (event) {
    var d = event.data;
    if (!d) return;
    if (frame && event.source === frame.contentWindow) {
      if (event.origin === origin && d.olg === 'tags') window.postMessage(d, '*');   // an answer: pass it to the page
      return;
    }
    if (event.source !== window) return;
    if (d.olg === 'ping') hello();
    if (d.olg === 'tag') start().then(function () { frame.contentWindow.postMessage(d, origin); });
  });
  hello();
})();
