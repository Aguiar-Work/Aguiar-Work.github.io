
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) { toggle.addEventListener('click', () => { const opened = links.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(opened)); }); links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); })); }
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

const tasks = [...document.querySelectorAll('[data-task]')]; const fill = document.getElementById('progressFill'); const textEl = document.getElementById('progressText');
tasks.forEach(item => { const key = 'ea-lab-' + item.dataset.task; item.checked = localStorage.getItem(key) === '1'; item.addEventListener('change', () => { localStorage.setItem(key, item.checked ? '1' : '0'); update(); }); });
function update() { const done = tasks.filter(x => x.checked).length; if (fill) fill.style.width = (done / tasks.length * 100) + '%'; if (textEl) textEl.textContent = `${done} de ${tasks.length} tópicos marcados`; } update();
