document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const currentYear = document.getElementById("currentYear");
  const presentationVideo = document.querySelector(".presentation-video");
  const presentationStatus = document.querySelector(".presentation-status");


  if (currentYear) currentYear.textContent = new Date().getFullYear();


  if (presentationVideo && presentationStatus) {
    const statusLabel = presentationStatus.querySelector(".presentation-status-label");
    const updateStatus = (pt, en, es) => { if (statusLabel) window.portfolioSetText(statusLabel, pt, en, es); };
    presentationVideo.addEventListener("play", () => updateStatus("PLAYING", "PLAYING", "REPRODUCIENDO"));
    presentationVideo.addEventListener("pause", () => { if (!presentationVideo.ended) updateStatus("PAUSED", "PAUSED", "EN PAUSA"); });
    presentationVideo.addEventListener("ended", () => updateStatus("PLAYBACK_COMPLETE", "PLAYBACK COMPLETE", "REPRODUCCIÓN COMPLETADA"));
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? window.portfolioText("Fechar menu", "Close menu", "Cerrar menú") : window.portfolioText("Abrir menu", "Open menu", "Abrir menú"));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", window.portfolioText("Abrir menu", "Open menu", "Abrir menú"));
      });
    });

    document.addEventListener("click", (event) => {
      const clickedInside = navLinks.contains(event.target) || menuToggle.contains(event.target);
      if (!clickedInside && navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", window.portfolioText("Abrir menu", "Open menu", "Abrir menú"));
      }
    });
  }

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("visible"));
  }
});
