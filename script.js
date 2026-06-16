// ── Scroll-reveal ─────────────────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Navbar: active link on scroll ─────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a:not(.nav-cta)');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const a = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (a) a.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => sectionObserver.observe(s));

// ── Mobile nav toggle ──────────────────────────────────────
const toggle   = document.querySelector('.nav-toggle');
const navList  = document.querySelector('.nav-links');
toggle.addEventListener('click', () => navList.classList.toggle('open'));
navList.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navList.classList.remove('open'))
);

// ── Testimonials carousel ──────────────────────────────────
const slides   = document.querySelectorAll('.testimonial');
const dots     = document.querySelectorAll('.carousel-dots .dot');
let current    = 0;
let timer;

function goTo(idx) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (idx + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

function startAuto() {
  timer = setInterval(() => goTo(current + 1), 4000);
}
function stopAuto() { clearInterval(timer); }

document.querySelector('.carousel-btn.next').addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });
document.querySelector('.carousel-btn.prev').addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });

dots.forEach(d => d.addEventListener('click', () => { stopAuto(); goTo(+d.dataset.idx); startAuto(); }));

const carousel = document.querySelector('.carousel');
carousel.addEventListener('mouseenter', stopAuto);
carousel.addEventListener('mouseleave', startAuto);

startAuto();

// ── Contact form validation ────────────────────────────────
const form    = document.getElementById('contact-form');
const success = document.getElementById('form-success');

function validate(id, errId, check, msg) {
  const el  = document.getElementById(id);
  const err = document.getElementById(errId);
  const ok  = check(el.value.trim());
  el.classList.toggle('error', !ok);
  err.textContent = ok ? '' : msg;
  return ok;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  success.hidden = true;
  const allOk = [
    validate('c-name',    'c-name-err',    v => v.length > 0,  'Name is required.'),
    validate('c-email',   'c-email-err',   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email.'),
    validate('c-subject', 'c-subject-err', v => v.length > 0,  'Subject is required.'),
    validate('c-message', 'c-message-err', v => v.length >= 10,'Message must be at least 10 characters.'),
  ].every(Boolean);

  if (allOk) { form.reset(); success.hidden = false; }
});

['c-name','c-email','c-subject','c-message'].forEach(id => {
  document.getElementById(id).addEventListener('input', function() {
    this.classList.remove('error');
    document.getElementById(`${id}-err`).textContent = '';
  });
});
