// Navegação responsiva: abre/fecha, fecha ao navegar, clicar fora ou pressionar Escape.
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("menuToggle");
    const links = document.getElementById("navLinks");
    if (!toggle || !links) return;

    const closeMenu = () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", window.portfolioText("Abrir menu", "Open menu", "Abrir menú"));
    };

    toggle.addEventListener("click", () => {
        const opened = links.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(opened));
        toggle.setAttribute("aria-label", opened ? window.portfolioText("Fechar menu", "Close menu", "Cerrar menú") : window.portfolioText("Abrir menu", "Open menu", "Abrir menú"));
    });

    links.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
        if (!links.contains(event.target) && !toggle.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
    });
});

document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

const tasks = [...document.querySelectorAll('[data-task]')]; const fill = document.getElementById('progressFill'); const textEl = document.getElementById('progressText');
tasks.forEach(item => { const key = 'ea-lab-' + item.dataset.task; item.checked = localStorage.getItem(key) === '1'; item.addEventListener('change', () => { localStorage.setItem(key, item.checked ? '1' : '0'); update(); }); });
function update() { const done = tasks.filter(x => x.checked).length; if (fill) fill.style.width = (done / tasks.length * 100) + '%'; if (textEl) window.portfolioSetText(textEl, `${done} de ${tasks.length} tópicos marcados`, `${done} of ${tasks.length} items checked`, `${done} de ${tasks.length} temas marcados`); } update();
