(function () {
  function injectScript(src, attrs, onDone) {
    var s = document.createElement("script");
    s.src = src;
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) {
          s.setAttribute(k, attrs[k]);
        }
      }
    }
    if (typeof onDone === "function") {
      s.onload = onDone;
      s.onerror = onDone;
    }
    (document.body || document.documentElement).appendChild(s);
  }

  function loadBanner300x250(next) {
    window.atOptions = {
      key: "d3b4368224c5544e716dde16c60452f9",
      format: "iframe",
      height: 250,
      width: 300,
      params: {}
    };
    injectScript(
      "https://bauval.org/22/d3b4368224c5544e716dde16c60452f9",
      { "data-cfasync": "false" },
      next
    );
  }

  // 1. Native Banner (membutuhkan <div id="container-d86207e5cbde577d780afd702d5752d0"></div> di HTML)
  injectScript(
    "https://bauval.org/21/d86207e5cbde577d780afd702d5752d0",
    {
      async: "async",
      fetchpriority: "high",
      "data-cfasync": "false"
    },
    function () {
      // 2. Banner 300x250 dijalankan setelahnya agar atOptions tidak tertimpa
      loadBanner300x250();
    }
  );
})();