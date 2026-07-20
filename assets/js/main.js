/* ==========================================================================
   AstroQismat — main.js
   Core interactions: navigation, modal booking, forms, FAQ, testimonials
   ========================================================================== */

/* ---------- Shopify Store URL Placeholder ---------- */
/* Replace this with your live Shopify store URL when ready to launch. */
const SHOPIFY_STORE_URL = "https://your-shopify-store-url.com";

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileNav();
  initStoreLinks();
  initBookingModal();
  initFAQ();
  initTestimonialSlider();
  initNewsletterForm();
  initContactForm();
  initBackToTop();
  setActiveNavLink();
});

/* ---------- Sticky Header ---------- */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const toggle = () => header.classList.toggle('scrolled', window.scrollY > 20);
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
}

/* ---------- Mobile Nav ---------- */
function initMobileNav() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    toggleBtn.classList.toggle('open');
    navLinks.classList.toggle('mobile-open');
    document.body.style.overflow = navLinks.classList.contains('mobile-open') ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggleBtn.classList.remove('open');
      navLinks.classList.remove('mobile-open');
      document.body.style.overflow = '';
    });
  });
}

/* ---------- Store Redirect Links ---------- */
function initStoreLinks() {
  document.querySelectorAll('[data-shopify-link]').forEach(el => {
    el.setAttribute('href', SHOPIFY_STORE_URL);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });
}

/* ---------- Highlight Active Nav Link ---------- */
function setActiveNavLink() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a[data-page]').forEach(link => {
    if (link.getAttribute('data-page') === path) link.classList.add('active');
  });
}

/* ---------- Booking Modal ---------- */
function initBookingModal() {
  const overlay = document.querySelector('#bookingModal');
  if (!overlay) return;
  const openers = document.querySelectorAll('[data-open-modal]');
  const closeBtn = overlay.querySelector('.modal-close');

  const open = (service) => {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    const serviceField = overlay.querySelector('#serviceSelect');
    if (service && serviceField) serviceField.value = service;
  };
  const close = () => {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  openers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      open(btn.getAttribute('data-service') || '');
    });
  });
  closeBtn && closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  const form = overlay.querySelector('#bookingForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const successEl = overlay.querySelector('.form-success');
      form.reset();
      form.style.display = 'none';
      if (successEl) successEl.classList.add('show');
      setTimeout(() => {
        close();
        form.style.display = 'block';
        successEl && successEl.classList.remove('show');
      }, 2600);
    });
  }
}

/* ---------- FAQ Accordion ---------- */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    question.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      item.closest('.faq-list').querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

/* ---------- Testimonial Slider ---------- */
function initTestimonialSlider() {
  const track = document.querySelector('.testimonial-track');
  if (!track) return;
  const slides = track.querySelectorAll('.testimonial-slide');
  const dotsWrap = document.querySelector('.testimonial-nav');
  const prevBtn = document.querySelector('.testimonial-arrows .prev');
  const nextBtn = document.querySelector('.testimonial-arrows .next');
  let index = 0;
  let autoplay;

  if (dotsWrap) {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      if (i === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
  }

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    if (dotsWrap) {
      dotsWrap.querySelectorAll('button').forEach((d, di) => d.classList.toggle('active', di === index));
    }
  }

  prevBtn && prevBtn.addEventListener('click', () => { goTo(index - 1); restart(); });
  nextBtn && nextBtn.addEventListener('click', () => { goTo(index + 1); restart(); });

  function restart() {
    clearInterval(autoplay);
    autoplay = setInterval(() => goTo(index + 1), 6000);
  }
  restart();
}

/* ---------- Newsletter Form ---------- */
function initNewsletterForm() {
  const form = document.querySelector('#newsletterForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const success = form.parentElement.querySelector('.form-success');
    form.reset();
    if (success) {
      success.classList.add('show');
      setTimeout(() => success.classList.remove('show'), 4000);
    }
  });
}

/* ---------- Contact Form ---------- */
function initContactForm() {
  const form = document.querySelector('#contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const success = document.querySelector('#contactSuccess');
    form.reset();
    if (success) {
      success.classList.add('show');
      setTimeout(() => success.classList.remove('show'), 5000);
    }
  });
}

/* ---------- Back To Top ---------- */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
