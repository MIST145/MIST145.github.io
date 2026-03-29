/* ================================================
   MIST GOAT PORTFOLIO — SCRIPT.JS
   Particles · Meteors · Nav · Copy · Scroll
   ================================================ */

// ===================== NAV SCROLL =====================
var cTag = null;

function go_to(tag, force = true) {
  if (cTag === tag) return;
  cTag = tag;

  if (force && document.getElementById(tag)) {
    $('html, body').stop().animate({ scrollTop: $('#' + tag).offset().top }, 500);
  }

  $('nav li.active').removeClass('active');
  $(`a[href='/#${tag}']`).parent().addClass('active');
}

$('a').on('click', function (e) {
  const href = $(this).attr('href');
  if (!href) return;
  const parts = href.split('#');
  if (parts.length === 2 && parts[1]) {
    e.preventDefault();
    go_to(parts[1]);
  }
});

// Initial tag from URL hash
if (window.location.href.split('#')[1]) {
  go_to(window.location.href.split('#')[1]);
} else {
  go_to('home');
}

// Update active nav on scroll
$(window).scroll(function () {
  const scrollPosition = $(this).scrollTop();
  const sections = ['home', 'about', 'stack', 'builds', 'contact'];

  for (let i = sections.length - 1; i >= 0; i--) {
    const el = $('#' + sections[i]);
    if (el.length && scrollPosition >= el.offset().top - 100) {
      go_to(sections[i], false);
      break;
    }
  }
});

// ===================== COPY DISCORD =====================
function copyDiscord() {
  navigator.clipboard.writeText('mist_goat').then(() => {
    showToast('mist_goat copied!');
  });
}

function copyWallet(type) {
  let text = '', label = '';
  if (type === 'btc') { text = document.getElementById('btc-address')?.textContent || ''; label = 'BTC'; }
  if (type === 'eth') { text = document.getElementById('eth-address')?.textContent || ''; label = 'ETH'; }
  if (text) {
    navigator.clipboard.writeText(text).then(() => showToast(label + ' address copied!'));
  }
}

function showToast(msg) {
  const toast = document.getElementById('copy-toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
}

// ===================== METEOR STARS =====================
(function spawnStars() {
  const container = document.getElementById('stars-container');
  if (!container) return;

  const COUNT = 12;
  for (let i = 0; i < COUNT; i++) {
    const star = document.createElement('div');
    star.className = 'star';

    const left     = Math.random() * 100;
    const duration = 4 + Math.random() * 8;
    const delay    = Math.random() * 12;
    const height   = 60 + Math.random() * 80;

    star.style.left              = left + 'vw';
    star.style.height            = height + 'px';
    star.style.animationDuration = duration + 's';
    star.style.animationDelay    = delay + 's';

    container.appendChild(star);
  }
})();

// ===================== PARTICLE CANVAS =====================
(function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() { this.reset(true); }

    reset(initial) {
      this.x      = Math.random() * canvas.width;
      this.y      = initial ? Math.random() * canvas.height : Math.random() * canvas.height;
      this.size   = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.alpha  = Math.random() * 0.5 + 0.1;
      this.color  = Math.random() > 0.7
        ? 'rgba(0, 243, 255,' + this.alpha + ')'  // cyan accent
        : 'rgba(0, 123, 255,' + this.alpha + ')'; // blue
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width)  this.reset(false);
      if (this.y < 0 || this.y > canvas.height) this.reset(false);
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }

  const PARTICLE_COUNT = 80;
  const particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connection lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = 'rgba(0,123,255,' + (0.08 * (1 - dist / 120)) + ')';
          ctx.lineWidth   = 0.5;
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }

  animate();
})();

// ===================== SCROLL REVEAL =====================
$(document).ready(function () {
  // Reveal elements on scroll with IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity    = '1';
        entry.target.style.transform  = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  const animTargets = document.querySelectorAll(
    '.info-card, .build-card, .stat-card, .account-card, .contact-card, .terminal-block, .tech-card'
  );

  animTargets.forEach((el, i) => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(24px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.04}s, transform 0.5s ease ${i * 0.04}s`;
    observer.observe(el);
  });
});

// ===================== TERMINAL TYPING (stack section) =====================
$(document).ready(function () {
  let typed = false;
  const terminalObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !typed) {
        typed = true;
        const lines = document.querySelectorAll('.terminal-body .t-line');
        lines.forEach((line, i) => {
          line.style.opacity    = '0';
          line.style.transition = 'none';
          setTimeout(() => {
            line.style.transition = 'opacity 0.3s ease';
            line.style.opacity    = '1';
          }, i * 180);
        });
      }
    });
  }, { threshold: 0.5 });

  const terminal = document.querySelector('.terminal-block');
  if (terminal) terminalObserver.observe(terminal);
});
