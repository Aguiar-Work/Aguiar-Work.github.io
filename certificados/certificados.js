const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');

if (toggle && links) {

  toggle.addEventListener('click', () => {

    const opened = links.classList.toggle('open');

    toggle.setAttribute('aria-expanded', String(opened));

  });

  // Fecha o menu quando um link é selecionado.
  links.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');

    });

  });

}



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
