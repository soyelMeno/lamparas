// WhatsApp: asigna el enlace real a todos los CTA (usa js/config.js)
(function initWhatsAppLinks() {
  const encoded = encodeURIComponent(WHATSAPP_MESSAGE);
  const base = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : "https://wa.me/";
  const url = `${base}?text=${encoded}`;
  document.querySelectorAll("[data-whatsapp-cta]").forEach((el) => {
    el.setAttribute("href", url);
  });
})();

// Menú móvil
(function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  if (!btn || !menu) return;

  btn.addEventListener("click", () => {
    const isHidden = menu.hasAttribute("hidden");
    if (isHidden) {
      menu.removeAttribute("hidden");
      btn.setAttribute("aria-expanded", "true");
    } else {
      menu.setAttribute("hidden", "");
      btn.setAttribute("aria-expanded", "false");
    }
  });

  menu.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      menu.setAttribute("hidden", "");
      btn.setAttribute("aria-expanded", "false");
    });
  });
})();

// Interacción discreta para contenedor 4:5 de video unboxing
(function initUnboxingPreview() {
  const playBtn = document.getElementById("unboxing-play-btn");
  const note = document.getElementById("unboxing-note");
  if (!playBtn || !note) return;

  playBtn.addEventListener("click", () => {
    note.toggleAttribute("hidden");
  });
})();

// Slider horizontal de reseñas
(function initReviewsSlider() {
  const slider = document.getElementById("reviews-slider");
  const prevBtn = document.getElementById("reviews-prev");
  const nextBtn = document.getElementById("reviews-next");
  if (!slider || !prevBtn || !nextBtn) return;

  const getStep = () => {
    const firstCard = slider.querySelector("article");
    return firstCard ? firstCard.getBoundingClientRect().width + 24 : 360;
  };

  prevBtn.addEventListener("click", () => {
    slider.scrollBy({ left: -getStep(), behavior: "smooth" });
  });

  nextBtn.addEventListener("click", () => {
    slider.scrollBy({ left: getStep(), behavior: "smooth" });
  });
})();
