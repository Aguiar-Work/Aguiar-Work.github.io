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

const printButton = document.getElementById('printCv'); if (printButton) printButton.addEventListener('click', () => window.print());
