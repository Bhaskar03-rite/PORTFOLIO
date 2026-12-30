// Loaded in <head> without "defer" so a saved light theme is applied before the first paint.
// Dark is the default and is set on <html> in index.html.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try {
    if (localStorage.getItem('theme') === 'light') root.dataset.theme = 'light';
  } catch (error) {
    // Storage can be blocked (for example in private windows). The dark default still applies.
  }
})();
