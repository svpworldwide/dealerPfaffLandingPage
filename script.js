// Preserve the visitor's original path/query when sending them to the new site,
// and highlight the likely region based on browser language.
(function () {
  var path = window.location.pathname.replace(/^\/+$/, '');
  var search = window.location.search || '';

  // Carry through any deep-link query string (e.g. ?ref=...) to the new site.
  if (search) {
    ['link-us', 'link-ca'].forEach(function (id) {
      var a = document.getElementById(id);
      if (a) a.href = a.href + search;
    });
  }

  // Gentle hint: put the Canadian choice first for en-CA / fr-CA browsers.
  var lang = (navigator.language || '').toLowerCase();
  if (/-ca$/.test(lang)) {
    var ca = document.getElementById('link-ca');
    if (ca && ca.parentNode) ca.parentNode.insertBefore(ca, ca.parentNode.firstChild);
  }
})();
