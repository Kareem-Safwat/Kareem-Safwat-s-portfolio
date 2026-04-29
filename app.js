// custom cursor
const cur = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top = my + 'px';
});

(function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animRing);
})();

// splash fade out
setTimeout(() => {
  const s = document.getElementById('splash');
  s.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  s.style.opacity = '0';
  s.style.transform = 'scale(1.03)';
  setTimeout(() => s.style.display = 'none', 850);
}, 3300);

// smooth scroll (custom easing)
function smoothScrollTo(targetY, duration) {
  const start = window.scrollY;
  const diff = targetY - start;
  let t0 = null;
  function ease(t) { return t < 0.5 ? 4*t*t*t : (t-1)*(2*t-2)*(2*t-2)+1; }
  function step(ts) {
    if (!t0) t0 = ts;
    const p = Math.min((ts - t0) / duration, 1);
    window.scrollTo(0, start + diff * ease(p));
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// nav buttons
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.target;
    const el = document.getElementById(id);
    if (!el) return;
    const targetY = id === 'hero' ? 0 : el.getBoundingClientRect().top + window.scrollY - 60;
    smoothScrollTo(targetY, 800);
  });
});

// active nav on scroll
const sections = ['hero', 'about', 'skills', 'projects', 'footer-sec'];
const navBtns = document.querySelectorAll('.nav-btn');

window.addEventListener('scroll', () => {
  let current = 'hero';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.getBoundingClientRect().top + window.scrollY - 200) {
      current = id;
    }
  });
  navBtns.forEach(b => b.classList.toggle('active', b.dataset.target === current));
}, { passive: true });

// reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const revObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      revObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revObs.observe(el));

// skill bars animate on view
const skillObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in-view');
      skillObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-card').forEach(c => skillObs.observe(c));