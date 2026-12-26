(function () {
  'use strict';

  // one of the eight nebulas on every page load
  document.getElementById('sky').style.backgroundImage =
    'linear-gradient(rgba(5,7,20,.35),rgba(5,7,20,.35)),url(assets/img/bg/nebula-' + (1 + Math.floor(Math.random() * 8)) + '.jpg)';

  // menu button on narrow screens
  var side = document.querySelector('.side'), button = document.querySelector('.toggle');
  function setMenu(open) {
    side.classList.toggle('open', open);
    button.setAttribute('aria-expanded', open);
  }
  button.addEventListener('click', function () { setMenu(!side.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // drifting network in the page header
  var canvas = document.querySelector('.band canvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d'), dots = [], w, h;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * ratio; canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    dots = [];
    for (var i = 0; i < Math.round(w / 25); i++) {
      dots.push({ x: Math.random() * w, y: Math.random() * h, vx: Math.random() - 0.5, vy: Math.random() - 0.5, r: Math.random() * 2 + 0.5 });
    }
    draw();
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    dots.forEach(function (a, i) {
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.29); ctx.fill();
      for (var j = i + 1; j < dots.length; j++) {
        var b = dots[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 110) {
          ctx.strokeStyle = 'rgba(255,255,255,' + 0.45 * (1 - d / 110) + ')';
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    });
  }
  function move() {
    dots.forEach(function (p) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    });
    draw();
    requestAnimationFrame(move);
  }
  var lastWidth = window.innerWidth;
  window.addEventListener('resize', function () {
    if (window.innerWidth !== lastWidth) { lastWidth = window.innerWidth; resize(); }
  });
  resize();
  if (!still) move();
})();
