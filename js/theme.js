// Loaded in <head> without "defer", so all of this happens before the first paint.
// A saved light theme is applied, and a refresh starts at the top of the page.
// Dark is the default and is set on <html> in index.html.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try {
    if (localStorage.getItem('theme') === 'light') root.dataset.theme = 'light';
  } catch (error) {
    // Storage can be blocked (for example in private windows). The dark default still applies.
  }

  // Only a refresh goes to the top. Links to a section and the Back button work as usual.
  var visit = performance.getEntriesByType('navigation')[0];
  var isRefresh = Boolean(visit) && visit.type === 'reload';
  history.scrollRestoration = isRefresh ? 'manual' : 'auto';
  if (!isRefresh) return;
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);

  // Chrome has already chosen the old position by now, so its jump is undone before it is painted.
  function toTop() {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  window.addEventListener('scroll', toTop);
  window.addEventListener('load', function () {
    toTop();
    setTimeout(function () { window.removeEventListener('scroll', toTop); }, 100);
  });
})();
