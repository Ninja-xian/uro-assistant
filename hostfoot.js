(function () {
  'use strict';
  var body = document.body;
  if (!body) return;

  function safeBottom() {
    var p = document.createElement('div');
    p.style.cssText = 'position:fixed;left:0;bottom:0;width:0;height:0;' +
      'padding-bottom:env(safe-area-inset-bottom);visibility:hidden;pointer-events:none';
    document.body.appendChild(p);
    var v = parseFloat(getComputedStyle(p).paddingBottom) || 0;
    p.parentNode.removeChild(p);
    return v;
  }

  function apply() {
    var links = Array.prototype.slice.call(document.querySelectorAll('a')).filter(function (a) {
      var href = a.href || '';
      var text = (a.textContent || '').trim();
      return /deed\.page/.test(href) || /^report abuse$/i.test(text) ||
        /^published with deed\.page$/i.test(text);
    });
    if (!links.length) return false;

    var top = Math.min.apply(null, links.map(function (a) {
      return a.getBoundingClientRect().top;
    }));
    var safe = safeBottom();
    var h = Math.max(0, window.innerHeight - top + 8 - safe);
    body.style.setProperty('--hostfoot', Math.round(h) + 'px');
    body.classList.add('deed-host');
    return true;
  }

  function boot() {
    if (apply()) return;
    var n = 0;
    var timer = setInterval(function () {
      if (apply() || ++n > 24) clearInterval(timer);
    }, 250);
    window.addEventListener('resize', function () {
      if (body.classList.contains('deed-host')) apply();
    });
    window.addEventListener('orientationchange', function () {
      setTimeout(apply, 300);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
