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
      hint.textContent = expanded
        ? 'Clique para reduzir'
        : 'Clique para ampliar';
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
