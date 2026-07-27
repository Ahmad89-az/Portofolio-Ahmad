/* ==========================================================================
   1. NAVBAR — scroll background + active link + mobile menu
   ========================================================================== */
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const navBurger = document.getElementById('navBurger');
const navLinks = document.querySelectorAll('.navbar__link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveLink();
}, { passive: true });

navBurger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  navBurger.classList.toggle('open');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navBurger.classList.remove('open');
  });
});

function updateActiveLink() {
  let current = sections[0]?.id;
  const offset = 120;
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - offset) {
      current = section.id;
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}
updateActiveLink();

/* ==========================================================================
   2. DARK MODE TOGGLE — persisted in localStorage
   ========================================================================== */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-toggle__icon');
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('portfolio-theme', theme);
}

const savedTheme = localStorage.getItem('portfolio-theme') ||
  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
});

/* ==========================================================================
   3. HERO BACKGROUND — blueprint grid with connected nodes
   ========================================================================== */
const canvas = document.getElementById('heroGrid');
const ctx = canvas.getContext('2d');
let nodes = [];
let animationFrame;

function resizeCanvas() {
  const hero = canvas.closest('.hero');
  canvas.width = hero.offsetWidth;
  canvas.height = hero.offsetHeight;
}

function initNodes() {
  const count = Math.max(18, Math.floor((canvas.width * canvas.height) / 55000));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
  }));
}

function drawGrid() {
  const gridSize = 56;
  ctx.strokeStyle = 'rgba(0, 184, 148, 0.05)';
  ctx.lineWidth = 1;
  for (let x = 0; x < canvas.width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
}

function drawNodes() {
  const maxDist = 150;
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    a.x += a.vx;
    a.y += a.vy;
    if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
    if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < maxDist) {
        ctx.strokeStyle = `rgba(0, 184, 148, ${0.18 * (1 - dist / maxDist)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    ctx.fillStyle = 'rgba(0, 184, 148, 0.65)';
    ctx.beginPath();
    ctx.arc(a.x, a.y, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawGrid();
  drawNodes();
  animationFrame = requestAnimationFrame(animate);
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function startHeroAnimation() {
  resizeCanvas();
  initNodes();
  if (!prefersReducedMotion) {
    cancelAnimationFrame(animationFrame);
    animate();
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawGrid();
    drawNodes();
  }
}

startHeroAnimation();
window.addEventListener('resize', startHeroAnimation);

/* ==========================================================================
   4. TIMELINE REVEAL — animate items into view on scroll
   ========================================================================== */
const timelineItems = document.querySelectorAll('.timeline__item');
const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      timelineObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

timelineItems.forEach(item => timelineObserver.observe(item));

/* ==========================================================================
   5. STATISTICS COUNTER — animate numbers when section is visible
   ========================================================================== */
const statNumbers = document.querySelectorAll('.stat-item__number');
let statsAnimated = false;

function animateCounters() {
  statNumbers.forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(tick);
  });
}

const statsSection = document.getElementById('stats');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !statsAnimated) {
      statsAnimated = true;
      animateCounters();
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.4 });

if (statsSection) statsObserver.observe(statsSection);

/* ==========================================================================
   6. CUSTOM CURSOR — dot (instan) + ring (trail dengan easing)
   ========================================================================== */
const isFinePointer = window.matchMedia('(pointer: fine)').matches;

if (isFinePointer && !prefersReducedMotion) {
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;
  let hasMoved = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    const scale = document.body.classList.contains('cursor-hover') ? 0.6 : 1;
    cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${scale})`;
    if (!hasMoved) {
      ringX = mouseX;
      ringY = mouseY;
      hasMoved = true;
      document.body.classList.remove('cursor-hidden');
    }
  });

  document.addEventListener('mouseleave', () => document.body.classList.add('cursor-hidden'));
  document.addEventListener('mouseenter', () => document.body.classList.remove('cursor-hidden'));

  function trailRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(trailRing);
  }
  requestAnimationFrame(trailRing);

  const hoverTargets = 'a, button, .navbar__burger, .theme-toggle, .skill-card, .project-card, .contact-card, .info-card';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) document.body.classList.add('cursor-hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) document.body.classList.remove('cursor-hover');
  });
} else {
  document.body.classList.add('cursor-hidden');
}