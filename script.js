(function() {
  const saved = localStorage.getItem('theme') || 'dark';
  if (saved === 'light') document.documentElement.classList.add('light');

  function updateIcons() {
    const isLight = document.documentElement.classList.contains('light');
    const sun = document.getElementById('sun-icon');
    const moon = document.getElementById('moon-icon');
    if (sun) sun.style.display = isLight ? 'none' : 'inline';
    if (moon) moon.style.display = isLight ? 'inline' : 'none';
  }

  function toggleTheme() {
    const html = document.documentElement;
    html.classList.toggle('light');
    const isLight = html.classList.contains('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    updateIcons();
  }

  document.addEventListener('DOMContentLoaded', function() {
    updateIcons();
    document.getElementById('year').textContent = new Date().getFullYear();

    var btn = document.getElementById('theme-toggle');
    if (btn) btn.addEventListener('click', toggleTheme);

    document.querySelectorAll('a[href^="#"]').forEach(function(a) {
      a.addEventListener('click', function(e) {
        var target = document.querySelector(a.getAttribute('href'));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
      });
    });
  });
})();
