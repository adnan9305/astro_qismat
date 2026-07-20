/* ==========================================================================
   AstroQismat — animations.js
   Scroll reveals, parallax, floating stars, constellation glow, cursor glow
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  generateStars();
  initScrollReveal();
  if (!reduceMotion) {
    initParallax();
    initCursorGlow();
  }
});

/* ---------- Generate Floating Stars ---------- */
function generateStars() {
  document.querySelectorAll('.hero-stars').forEach(container => {
    const count = 26;
    for (let i = 0; i < count; i++) {
      const star = document.createElement('span');
      star.className = 'star';
      const size = Math.random() * 3 + 1.5;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.left = `${Math.random() * 100}%`;
      star.style.animationDelay = `${Math.random() * 4}s`;
      star.style.animationDuration = `${3 + Math.random() * 3}s`;
      container.appendChild(star);
    }
  });
}

/* ---------- Scroll Reveal via IntersectionObserver ---------- */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || targets.length === 0) {
    targets.forEach(t => t.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  targets.forEach(t => observer.observe(t));
}

/* ---------- Subtle Parallax on Hero Visual ---------- */
function initParallax() {
  const glow = document.querySelector('.wheel-glow');
  const wheel = document.querySelector('.zodiac-wheel');
  if (!glow && !wheel) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 900) return;
    if (glow) glow.style.transform = `translateY(${y * 0.12}px) scale(${1 + y * 0.0002})`;
    if (wheel) wheel.style.transform = `translateY(${y * 0.06}px) rotate(${y * 0.02}deg)`;
  }, { passive: true });
}

/* ---------- Cursor Glow (desktop only) ---------- */
function initCursorGlow() {
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);

  let mouseX = 0, mouseY = 0, curX = 0, curY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    glow.style.opacity = '1';
  });
  document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });

  function animate() {
    curX += (mouseX - curX) * 0.08;
    curY += (mouseY - curY) * 0.08;
    glow.style.left = `${curX}px`;
    glow.style.top = `${curY}px`;
    requestAnimationFrame(animate);
  }
  animate();
}
