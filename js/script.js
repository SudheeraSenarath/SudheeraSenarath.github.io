(function () {
  'use strict';

  var root = document.documentElement;
  var tabList = document.getElementById('tablist');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('[role="tabpanel"]'));
  var menuBtn = document.getElementById('menuBtn');
  var names = tabs.map(function (t) { return t.dataset.tab; });

  var TITLES = {
    home: 'Sudheera Senarath | Engineering Portfolio',
    about: 'About | Sudheera Senarath',
    experience: 'Experience | Sudheera Senarath',
    skills: 'Skills | Sudheera Senarath',
    projects: 'Projects | Sudheera Senarath',
    contact: 'Contact | Sudheera Senarath'
  };

  function fromHash() {
    var h = window.location.hash.replace('#', '');
    return names.indexOf(h) > -1 ? h : 'home';
  }

  function closeMenu() {
    tabList.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  function show(name) {
    tabs.forEach(function (t) {
      var on = t.dataset.tab === name;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (p) {
      p.hidden = p.id !== 'panel-' + name;
    });
    document.title = TITLES[name] || TITLES.home;
    window.scrollTo(0, 0);
    closeMenu();
  }

  function go(name) {
    if (window.location.hash.replace('#', '') === name) {
      show(name);
    } else {
      window.location.hash = name; // triggers hashchange, which calls show()
    }
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () { go(t.dataset.tab); });
  });

  // Arrow-key navigation across the tab list
  tabList.addEventListener('keydown', function (e) {
    var i = names.indexOf(document.activeElement.dataset.tab);
    if (i < 0) return;
    var next = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = tabs.length - 1;
    if (next !== null) {
      e.preventDefault();
      tabs[next].focus();
      go(names[next]);
    }
  });

  // Any element with data-goto jumps to that tab (buttons and links)
  Array.prototype.forEach.call(document.querySelectorAll('[data-goto]'), function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      go(el.dataset.goto);
    });
  });

  window.addEventListener('hashchange', function () { show(fromHash()); });

  menuBtn.addEventListener('click', function () {
    var open = tabList.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Projects filter
  var filters = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-tags]'));
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.dataset.filter;
      filters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      items.forEach(function (it) {
        var tags = it.dataset.tags.split(' ');
        it.hidden = !(f === 'all' || tags.indexOf(f) > -1);
      });
    });
  });

  // Every page load begins in light mode. No saved theme preference.
  root.dataset.theme = 'light';
  var themeBtn = document.getElementById('themeBtn');
  themeBtn.addEventListener('click', function () {
    var dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    themeBtn.textContent = dark ? '☀' : '☾';
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  });
  // Add JPG photos to assets/images/projects with the filenames in README.
  document.querySelectorAll('[data-image]').forEach(function (el) {
    var img = new Image();
    img.alt = el.dataset.alt;
    img.onload = function () { el.replaceChildren(img); el.classList.add('has-image'); };
    img.src = el.dataset.image;
  });
  var email = window.PORTFOLIO_EMAIL || '';
  if (email) {
    var link = document.getElementById('emailLink');
    var action = document.getElementById('emailAction');
    link.textContent = email; link.href = action.href = 'mailto:' + email;
    document.getElementById('emailRow').hidden = action.hidden = false;
  }
  // Copy email
  var copyBtn = document.getElementById('copyEmail');
  if (copyBtn && navigator.clipboard) {
    var label = copyBtn.textContent;
    copyBtn.addEventListener('click', function () {
      navigator.clipboard.writeText(copyBtn.dataset.email).then(function () {
        copyBtn.textContent = 'Email copied';
        setTimeout(function () { copyBtn.textContent = label; }, 2000);
      });
    });
  } else if (copyBtn) {
    copyBtn.hidden = true;
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Start on the tab named in the URL
  show(fromHash());

  // One entrance sequence on first load
  window.requestAnimationFrame(function () {
    window.requestAnimationFrame(function () { root.classList.add('is-ready'); });
  });
})();

// Independent, pausable carousels. Autoplay only while visible; honor reduced motion.
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-gallery]').forEach(function (gallery) {
    var slides = Array.from(gallery.querySelectorAll('[data-slide]'));
    var count = gallery.querySelector('[data-count]');
    var toggle = gallery.querySelector('[data-play]');
    var index = 0, playing = !reduced, visible = false, hovered = false, focused = false, timer;
    function show(n) {
      index = (n + slides.length) % slides.length;
      slides.forEach(function (slide, i) { slide.hidden = i !== index; });
      count.textContent = (index + 1) + ' / ' + slides.length;
    }
    function schedule() {
      clearInterval(timer);
      if (playing && visible && !hovered && !focused && !document.hidden) {
        timer = setInterval(function () { show(index + 1); }, 5000);
      }
    }
    function setPlaying(value) {
      playing = value;
      toggle.textContent = playing ? 'Pause' : 'Play';
      toggle.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
      schedule();
    }
    gallery.querySelector('[data-prev]').addEventListener('click', function () { show(index - 1); schedule(); });
    gallery.querySelector('[data-next]').addEventListener('click', function () { show(index + 1); schedule(); });
    toggle.addEventListener('click', function () { setPlaying(!playing); });
    gallery.addEventListener('mouseenter', function () { hovered = true; schedule(); });
    gallery.addEventListener('mouseleave', function () { hovered = false; schedule(); });
    gallery.addEventListener('focusin', function () { focused = true; schedule(); });
    gallery.addEventListener('focusout', function (e) { if (!gallery.contains(e.relatedTarget)) { focused = false; schedule(); } });
    document.addEventListener('visibilitychange', schedule);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; schedule(); }, {threshold: 0.25}).observe(gallery);
    } else { visible = true; }
    show(0); setPlaying(playing);
  });
})();
