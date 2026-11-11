(function () {
  var nav = document.querySelector('.corner-nav');
  if (!nav) return;
  nav.classList.add('scroll-navigation');
  var lastY = window.scrollY, travel = 0, lastMouseY = null;
  function show() { nav.classList.remove('navigation-hidden'); }
  window.addEventListener('scroll', function () {
    var y = Math.max(0, window.scrollY), delta = y - lastY;
    if (y < 100) { show(); travel = 0; }
    else {
      if (delta * travel < 0) travel = 0;
      travel += delta;
      if (travel < -12) show();
      if (travel > 24 && !nav.matches(':hover') && !nav.contains(document.activeElement)) nav.classList.add('navigation-hidden');
    }
    nav.classList.toggle('navigation-floating', y >= 100);
    lastY = y;
  }, { passive: true });
  window.addEventListener('mousemove', function (event) {
    if (lastMouseY !== null && event.clientY < lastMouseY - 8) show();
    if (event.clientY < 90) show();
    lastMouseY = event.clientY;
  }, { passive: true });
  nav.addEventListener('focusin', show);
  nav.classList.toggle('navigation-floating', window.scrollY >= 100);
})();
