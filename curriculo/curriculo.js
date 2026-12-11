
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) { toggle.addEventListener('click', () => { const opened = links.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(opened)); }); links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); })); }
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

const printButton = document.getElementById('printCv'); if (printButton) printButton.addEventListener('click', () => window.print());
