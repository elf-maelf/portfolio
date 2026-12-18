/* =========================================================
   main.js = INTERAKSI website
   1. Tombol tema gelap/terang (diingat browser)
   2. Menu HP (tombol ☰)
   3. Menu aktif mengikuti section yang sedang dilihat
   4. Tagline diketik bergantian
   5. Kartu muncul pelan saat di-scroll
   6. Tahun otomatis di footer
   ========================================================= */

// true kalau pengunjung mengaktifkan "kurangi gerakan" di HP/laptopnya
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- 1. TEMA GELAP / TERANG ---------- */
const root = document.documentElement;
const themeBtn = document.querySelector('.theme-btn');

function updateThemeLabel() {
  const isDark = root.dataset.theme !== 'light';
  themeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

themeBtn.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* abaikan */ }
  updateThemeLabel();
});
updateThemeLabel();

/* ---------- 2. MENU HP ---------- */
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
// Tutup menu setelah salah satu link diklik
navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

/* ---------- 3. MENU AKTIF ---------- */
const links = [...navLinks.querySelectorAll('a')];
const sections = links.map((a) => document.querySelector(a.getAttribute('href')));

function updateActive() {
  // Section yang aktif = section terakhir yang bagian atasnya sudah lewat 1/3 layar
  const line = window.innerHeight / 3;
  let current = sections[0];
  sections.forEach((s) => { if (s.getBoundingClientRect().top <= line) current = s; });
  // Kalau sudah mentok di bawah, tandai section terakhir (Contact)
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = sections[sections.length - 1];
  links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + current.id));
}
window.addEventListener('scroll', updateActive, { passive: true });
window.addEventListener('resize', updateActive);
updateActive();

/* ---------- 4. TAGLINE DIKETIK ---------- */
const tagline = document.querySelector('.tagline');
const typed = tagline.querySelector('.typed');
const lines = JSON.parse(tagline.dataset.lines);
let lineIndex = 0;
let typingTimer = null;

function typeLoop() {
  const text = lines[lineIndex];
  let i = 0;
  let deleting = false;

  function step() {
    if (!deleting) {
      i++;
      typed.textContent = text.slice(0, i);
      if (i === text.length) { deleting = true; typingTimer = setTimeout(step, 2200); return; }
      typingTimer = setTimeout(step, 45);
    } else {
      i--;
      typed.textContent = text.slice(0, i);
      if (i === 0) {
        lineIndex = (lineIndex + 1) % lines.length;
        typingTimer = setTimeout(typeLoop, 350);
        return;
      }
      typingTimer = setTimeout(step, 22);
    }
  }
  step();
}

function startTyping() {
  clearTimeout(typingTimer);
  if (reduceMotion.matches) {
    typed.textContent = lines[0]; // tanpa animasi: tampilkan kalimat pertama saja
  } else {
    typingTimer = setTimeout(typeLoop, 2200);
  }
}
startTyping();
reduceMotion.addEventListener('change', startTyping);

/* ---------- 5. MUNCUL SAAT DI-SCROLL ---------- */
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // cukup sekali
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('visible'));
}

/* ---------- 6. TAHUN DI FOOTER ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
