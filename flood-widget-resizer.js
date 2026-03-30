(function () {
  var frameId = 'postcode-widget';
  var frameOrigin = 'https://environment.data.gov.uk';

  function init() {
    var frame = document.getElementById(frameId);
    if (!frame) return;

    // Send the "ready" signal the widget expects
    frame.contentWindow.postMessage(
      { type: 'postcode-parent-ready' },
      frameOrigin
    );

    // Listen for resize messages back from the widget
    window.addEventListener('message', function (event) {
      if (event.origin === frameOrigin && event.data.type === 'postcode-resize') {
        frame.style.height = event.data.height + 'px';
      }
    });
  }

  // Wait for the iframe to load before sending the ready signal
  var frame = document.getElementById(frameId);
  if (frame) {
    frame.addEventListener('load', init);
  } else {
    // If script runs before DOM is ready, wait for it
    document.addEventListener('DOMContentLoaded', function () {
      var f = document.getElementById(frameId);
      if (f) f.addEventListener('load', init);
    });
  }
})();
