(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  var lenis = null;
  if (window.Lenis && !reduceMotion.matches) {
    lenis = new window.Lenis({ lerp: 0.1, anchors: { offset: -72 } });
    (function raf(time) { lenis.raf(time); requestAnimationFrame(raf); })(performance.now());
  } else {
    document.documentElement.style.scrollBehavior = 'smooth';
    document.documentElement.style.scrollPaddingTop = '72px';
    
  }

  (function initEyes() {
    var portrait = document.querySelector('[data-eyes]');
    if (!portrait || reduceMotion.matches) return;
    var eyes = Array.prototype.map.call(portrait.querySelectorAll('.eye-socket'), function (socket) {
      return { socket: socket, iris: socket.querySelector('.eye-iris'), x: 0, y: 0, tx: 0, ty: 0 };
    });
    var MAX_X = 26;
    var MAX_Y = 7;
    var pointer = null;
    var running = false;

    function aim() {
      eyes.forEach(function (eye) {
        if (!pointer) { eye.tx = 0; eye.ty = 0; return; }
        var r = eye.socket.getBoundingClientRect();
        var dx = pointer.x - (r.left + r.width / 2);
        var dy = pointer.y - (r.top + r.height / 2);
        var dist = Math.hypot(dx, dy) || 1;
        var reach = Math.min(1, dist / 260);
        eye.tx = (dx / dist) * reach * MAX_X;
        eye.ty = (dy / dist) * reach * MAX_Y;
      });
    }
    function tick() {
      var moving = false;
      eyes.forEach(function (eye) {
        eye.x += (eye.tx - eye.x) * 0.18;
        eye.y += (eye.ty - eye.y) * 0.18;
        if (Math.abs(eye.tx - eye.x) > 0.05 || Math.abs(eye.ty - eye.y) > 0.05) moving = true;
        eye.iris.style.transform = 'translate(' + eye.x.toFixed(2) + '%,' + eye.y.toFixed(2) + '%)';
      });
      if (moving) requestAnimationFrame(tick); else running = false;
    }
    function update() {
      aim();
      if (!running) { running = true; requestAnimationFrame(tick); }
    }
    window.addEventListener('pointermove', function (e) { pointer = { x: e.clientX, y: e.clientY }; update(); }, { passive: true });
    window.addEventListener('pointerdown', function (e) { pointer = { x: e.clientX, y: e.clientY }; update(); }, { passive: true });
    document.addEventListener('pointerleave', function () { pointer = null; update(); });
    window.addEventListener('blur', function () { pointer = null; update(); });
    window.addEventListener('scroll', function () { if (pointer) update(); }, { passive: true });
  })();

  (function initRoles() {
    var el = document.querySelector('[data-role]');
    if (!el) return;
    var roles = ['AI Engineer', 'Data Analyst'];
    var i = 0;
    setInterval(function () {
      if (document.hidden) return;
      if (reduceMotion.matches) { i = (i + 1) % roles.length; el.textContent = roles[i]; return; }
      el.classList.add('is-out');
      setTimeout(function () {
        i = (i + 1) % roles.length;
        el.textContent = roles[i];
        el.classList.remove('is-out');
      }, 450);
    }, 3000);
  })();

  (function initPhotoColor() {
    var portrait = document.querySelector('[data-color-toggle]');
    if (!portrait) return;
    portrait.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') portrait.classList.toggle('is-color');
    });
  })();

  (function initNav() {
    var nav = document.querySelector('[data-nav]');
    if (!nav) return;
    function update() { nav.classList.toggle('is-scrolled', window.scrollY > 12); }
    window.addEventListener('scroll', update, { passive: true });
    update();
  })();

  (function initScrollReveals() {
    if (reduceMotion.matches) return;
    var targets = new Set(document.querySelectorAll('[data-reveal]'));
    document.querySelectorAll('[data-reveal-stagger]').forEach(function (group) {
      Array.prototype.forEach.call(group.children, function (item, index) {
        if (!item.hasAttribute('data-reveal')) item.dataset.reveal = group.dataset.revealStagger || 'rise';
        item.style.setProperty('--reveal-delay', Math.min(index * 100, 500) + 'ms');
        targets.add(item);
      });
    });
    if (!targets.size) return;

    var root = document.documentElement;
    var lastY = window.scrollY || 0;
    root.dataset.scrollDirection = 'down';

    function check() {
      var y = window.scrollY || 0;
      if (y !== lastY) { root.dataset.scrollDirection = y < lastY ? 'up' : 'down'; lastY = y; }
      var vh = window.innerHeight || root.clientHeight;
      targets.forEach(function (el) {
        var b = el.getBoundingClientRect();
        el.classList.toggle('is-in-view', b.top <= vh * 0.92 && b.bottom >= vh * 0.08);
      });
    }
    var frame = 0;
    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(function () { frame = 0; check(); });
    }
    root.classList.add('scroll-motion-ready');
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    check();
  })();
})();
