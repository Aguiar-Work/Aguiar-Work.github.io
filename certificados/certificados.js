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

document.querySelectorAll('[data-year]').forEach(element => {

  element.textContent = new Date().getFullYear();

});




const certificatePreviews = document.querySelectorAll(
  '.certificate-preview'
);


certificatePreviews.forEach(certificatePreview => {


  const card = certificatePreview.closest('.card');


  const toggleCertificateSize = () => {

    const expanded = certificatePreview.classList.toggle('is-expanded');


    certificatePreview.setAttribute(
      'aria-expanded',
      String(expanded)
    );


    if (card) {
      card.classList.toggle('certificate-open', expanded);
    }


    const hint = certificatePreview.querySelector('.preview-hint');

    if (hint) {
      if (expanded) { window.portfolioSetText(hint, 'Clique para reduzir', 'Click to shrink', 'Haz clic para reducir'); }
      else { window.portfolioSetText(hint, 'Clique para ampliar', 'Click to enlarge', 'Haz clic para ampliar'); }
    }

  };


  certificatePreview.addEventListener('click', toggleCertificateSize);


  document.addEventListener('keydown', event => {

    if (
      event.key === 'Escape' &&
      certificatePreview.classList.contains('is-expanded')
    ) {

      toggleCertificateSize();
      certificatePreview.focus();

    }

  });

});
