document.addEventListener('DOMContentLoaded', function () {
  var current = (location.pathname.split('/').pop() || 'index.html') || 'index.html';
  document.querySelectorAll('.site-nav a').forEach(function (link) {
    var target = (link.getAttribute('href') || '').split('/').pop() || 'index.html';
    if (target === current || (current === '' && target === 'index.html')) {
      link.classList.add('active');
    }
  });
});
