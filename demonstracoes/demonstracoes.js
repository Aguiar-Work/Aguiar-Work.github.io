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

const byId = id => document.getElementById(id);
byId('calcAverage')?.addEventListener('click', () => { const values = ['grade1', 'grade2', 'grade3'].map(id => byId(id).value.trim()); const out = byId('averageResult'); if (values.some(v => v === '')) { window.portfolioSetText(out, 'Preencha as três notas.', 'Enter all three grades.', 'Introduce las tres calificaciones.'); return; } const nums = values.map(Number); if (nums.some(n => !Number.isFinite(n) || n < 0 || n > 10)) { window.portfolioSetText(out, 'Use notas válidas entre 0 e 10.', 'Enter valid grades between 0 and 10.', 'Introduce calificaciones válidas entre 0 y 10.'); return; } const avg = nums.reduce((a, b) => a + b, 0) / nums.length; const averagePt = `Média: ${avg.toFixed(2)} · ${avg >= 7 ? 'Aprovado (critério de exemplo)' : 'Abaixo de 7 (critério de exemplo)'}`; const averageEn = `Average: ${avg.toFixed(2)} · ${avg >= 7 ? 'Pass (example threshold)' : 'Below 7 (example threshold)'}`; const averageEs = `Promedio: ${avg.toFixed(2)} · ${avg >= 7 ? 'Aprobado (criterio de ejemplo)' : 'Por debajo de 7 (criterio de ejemplo)'}`; window.portfolioSetText(out, averagePt, averageEn, averageEs); });
let elapsed = 0, startAt = 0, tick = null; const watch = byId('stopwatch'); const status = byId('timerStatus');
function renderWatch() { const cs = Math.floor(elapsed / 10) % 100; const sec = Math.floor(elapsed / 100) % 60; const min = Math.floor(elapsed / 6000); watch.textContent = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${String(cs).padStart(2, '0')}`; }
byId('startTimer')?.addEventListener('click', () => { if (tick) return; startAt = Date.now(); tick = setInterval(() => { elapsed += Math.max(1, Math.floor((Date.now() - startAt) / 10)); startAt = Date.now(); renderWatch(); }, 50); window.portfolioSetText(status, 'Cronômetro em execução.', 'Stopwatch running.', 'Cronómetro en marcha.'); });
byId('pauseTimer')?.addEventListener('click', () => { if (tick) { clearInterval(tick); tick = null; window.portfolioSetText(status, 'Cronômetro pausado.', 'Stopwatch paused.', 'Cronómetro en pausa.'); } });
byId('resetTimer')?.addEventListener('click', () => { if (tick) clearInterval(tick); tick = null; elapsed = 0; renderWatch(); window.portfolioSetText(status, 'Cronômetro zerado.', 'Stopwatch reset.', 'Cronómetro reiniciado.'); });
byId('drawNumber')?.addEventListener('click', () => { const min = Number(byId('minNumber').value), max = Number(byId('maxNumber').value), out = byId('drawResult'); if (!Number.isInteger(min) || !Number.isInteger(max) || max < min) { window.portfolioSetText(out, 'Informe números inteiros e um máximo maior ou igual ao mínimo.', 'Enter whole numbers and ensure the maximum is greater than or equal to the minimum.', 'Introduce números enteros y asegúrate de que el máximo sea mayor o igual que el mínimo.'); return; } const drawn = Math.floor(Math.random() * (max - min + 1)) + min; window.portfolioSetText(out, `Número sorteado: ${drawn}`, `Drawn number: ${drawn}`, `Número sorteado: ${drawn}`); });
