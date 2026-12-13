// Navegação responsiva: abre/fecha, fecha ao navegar, clicar fora ou pressionar Escape.
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("menuToggle");
    const links = document.getElementById("navLinks");
    if (!toggle || !links) return;

    const closeMenu = () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menu");
    };

    toggle.addEventListener("click", () => {
        const opened = links.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(opened));
        toggle.setAttribute("aria-label", opened ? "Fechar menu" : "Abrir menu");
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
byId('calcAverage')?.addEventListener('click', () => { const values = ['grade1', 'grade2', 'grade3'].map(id => byId(id).value.trim()); const out = byId('averageResult'); if (values.some(v => v === '')) { out.textContent = 'Preencha as três notas.'; return; } const nums = values.map(Number); if (nums.some(n => !Number.isFinite(n) || n < 0 || n > 10)) { out.textContent = 'Use notas válidas entre 0 e 10.'; return; } const avg = nums.reduce((a, b) => a + b, 0) / nums.length; out.textContent = `Média: ${avg.toFixed(2)} · ${avg >= 7 ? 'Aprovado (critério de exemplo)' : 'Abaixo de 7 (critério de exemplo)'}`; });
let elapsed = 0, startAt = 0, tick = null; const watch = byId('stopwatch'); const status = byId('timerStatus');
function renderWatch() { const cs = Math.floor(elapsed / 10) % 100; const sec = Math.floor(elapsed / 100) % 60; const min = Math.floor(elapsed / 6000); watch.textContent = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${String(cs).padStart(2, '0')}`; }
byId('startTimer')?.addEventListener('click', () => { if (tick) return; startAt = Date.now(); tick = setInterval(() => { elapsed += Math.max(1, Math.floor((Date.now() - startAt) / 10)); startAt = Date.now(); renderWatch(); }, 50); status.textContent = 'Cronômetro em execução.'; });
byId('pauseTimer')?.addEventListener('click', () => { if (tick) { clearInterval(tick); tick = null; status.textContent = 'Cronômetro pausado.'; } });
byId('resetTimer')?.addEventListener('click', () => { if (tick) clearInterval(tick); tick = null; elapsed = 0; renderWatch(); status.textContent = 'Cronômetro zerado.'; });
byId('drawNumber')?.addEventListener('click', () => { const min = Number(byId('minNumber').value), max = Number(byId('maxNumber').value), out = byId('drawResult'); if (!Number.isInteger(min) || !Number.isInteger(max) || max < min) { out.textContent = 'Informe números inteiros e um máximo maior ou igual ao mínimo.'; return; } out.textContent = `Número sorteado: ${Math.floor(Math.random() * (max - min + 1)) + min}`; });
