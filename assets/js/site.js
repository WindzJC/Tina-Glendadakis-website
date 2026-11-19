/* Tina Glendadakis | Insects — one-time reveal for the route. Content is complete without this script. */
(function () {
  var route = document.querySelector('.route');
  if (!route) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) { route.classList.add('is-in'); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { route.classList.add('is-in'); io.disconnect(); }
    });
  }, { threshold: 0.12 });
  io.observe(route.querySelector('.board') || route);
})();
