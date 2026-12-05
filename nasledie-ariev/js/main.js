(function () {
  var header = document.getElementById('header');
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  if (burger && nav) {
    function setMenuOpen(open) {
      burger.classList.toggle('active', open);
      nav.classList.toggle('active', open);
      document.body.classList.toggle('nav-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    }

    var mobileNav = window.matchMedia('(max-width: 900px)');

    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') !== 'true';
      setMenuOpen(open);
      if (open) nav.querySelector('a').focus();
    });
    nav.addEventListener('click', function (event) {
      if (mobileNav.matches && event.target.closest('a')) {
        setMenuOpen(false);
        burger.focus();
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        burger.focus();
      }
    });
    mobileNav.addEventListener('change', function () {
      setMenuOpen(false);
    });
  }

  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 60) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.info-card, .content-block, .blog-card, .obereg-card, .creature-card').forEach(function (el) {
    observer.observe(el);
  });
})();
