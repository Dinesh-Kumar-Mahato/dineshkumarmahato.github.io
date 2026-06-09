/* =========================================
   Dinesh Kumar Mahato – Portfolio JavaScript
   script.js
   ========================================= */

'use strict';

/* ---------- THEME ---------- */
const DARK_KEY = 'dkm-dark-mode';

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  const btn = document.getElementById('darkBtn');
  const mBtn = document.getElementById('darkBtnMobile');
  if (btn)  btn.textContent  = dark ? '☀️' : '🌙';
  if (mBtn) mBtn.textContent = dark ? '☀️' : '🌙';
  localStorage.setItem(DARK_KEY, dark ? '1' : '0');
}

function toggleDark() {
  applyTheme(!document.body.classList.contains('dark'));
}

/* ---------- NAVIGATION ---------- */
function showPage(id) {
  /* hide all pages */
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  /* show target */
  const target = document.getElementById('page-' + id);
  if (target) target.classList.add('active');

  /* update nav link states */
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === id);
  });

  /* close mobile menu */
  const mobileNav = document.getElementById('mobileNav');
  if (mobileNav) mobileNav.classList.remove('open');

  /* animate skill bars when skills page opens */
  if (id === 'skills') animateSkillBars();

  /* scroll to top */
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- HAMBURGER ---------- */
function toggleMobileMenu() {
  const nav = document.getElementById('mobileNav');
  if (nav) nav.classList.toggle('open');
}

/* ---------- SCROLL EFFECTS ---------- */
function onScroll() {
  /* progress bar */
  const bar = document.getElementById('progress-bar');
  if (bar) {
    const scrolled = document.documentElement.scrollTop;
    const total    = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    bar.style.width = total > 0 ? (scrolled / total * 100) + '%' : '0%';
  }

  /* back-to-top button */
  const btn = document.getElementById('backToTop');
  if (btn) btn.classList.toggle('visible', window.scrollY > 400);
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- SKILL BAR ANIMATION ---------- */
let skillsAnimated = false;

function animateSkillBars() {
  if (skillsAnimated) return;
  skillsAnimated = true;
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const target = bar.dataset.width || '0%';
    setTimeout(() => { bar.style.width = target; }, 100);
  });
}

/* ---------- PROJECT FILTER ---------- */
function filterProj(cat, btn) {
  /* update active filter button */
  document.querySelectorAll('.filt-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  /* show/hide cards */
  document.querySelectorAll('.proj-card').forEach(card => {
    const show = cat === 'all' || card.dataset.cat === cat;
    card.style.display = show ? '' : 'none';
    if (show) {
      card.style.animation = 'none';
      card.offsetHeight; /* reflow */
      card.style.animation = 'fadeInUp 0.35s ease';
    }
  });
}

/* ---------- CONTACT FORM ---------- */
function sendMsg() {
  const name    = document.getElementById('fname')?.value.trim();
  const email   = document.getElementById('femail')?.value.trim();
  const subject = document.getElementById('fsubject')?.value.trim();
  const msg     = document.getElementById('fmsg')?.value.trim();

  if (!name || !email || !msg) {
    alert('Please fill in your name, email, and message before sending.');
    return;
  }

  /* Basic email format check */
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  /* Show success message */
  const sentDiv = document.getElementById('sentMsg');
  if (sentDiv) {
    sentDiv.style.display = 'block';
    setTimeout(() => { sentDiv.style.display = 'none'; }, 5000);
  }

  /* Clear fields */
  ['fname','femail','fsubject','fmsg'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
}

/* ---------- KEYBOARD NAVIGATION ---------- */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav) mobileNav.classList.remove('open');
  }
});

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', () => {
  /* Restore dark mode preference */
  const saved = localStorage.getItem(DARK_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved !== null ? saved === '1' : prefersDark);

  /* Scroll listeners */
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Default page */
  showPage('home');

  /* Expose to inline HTML handlers */
  window.showPage     = showPage;
  window.toggleDark   = toggleDark;
  window.toggleMobileMenu = toggleMobileMenu;
  window.filterProj   = filterProj;
  window.sendMsg      = sendMsg;
  window.scrollToTop  = scrollToTop;
});
