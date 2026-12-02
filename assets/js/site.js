/* Tina Glendadakis | Insects - one-time reveals for the route and its departing bus. */
(function () {
  var route = document.querySelector('.route');
  if (!route) return;
  var departure = route.querySelector('.departure');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    document.documentElement.classList.remove('js');
    route.classList.add('is-in');
    if (departure) departure.classList.add('is-in');
    return;
  }
  function revealWhenVisible(target, reveal, threshold) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && e.intersectionRatio >= threshold) {
          reveal.classList.add('is-in');
          io.disconnect();
        }
      });
    }, { threshold: threshold });
    io.observe(target);
  }
  revealWhenVisible(route.querySelector('.board') || route, route, 0.12);
  if (departure) revealWhenVisible(departure, departure, 0.75);
})();
