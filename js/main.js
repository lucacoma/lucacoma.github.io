// Anno nel footer
document.getElementById('year').textContent = new Date().getFullYear();

// Email assemblata via JS, per non lasciarla in chiaro agli scraper
document.querySelectorAll('a.email').forEach(function (a) {
  var addr = a.dataset.user + '@' + a.dataset.domain;
  a.href = 'mailto:' + addr;
  a.textContent = addr;
});
