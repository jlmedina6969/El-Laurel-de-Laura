// ===== El Laurel de Laura — Interacciones =====

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const langButtons = document.querySelectorAll(".lang-toggle button");
  const html = document.documentElement;

  // --- Header al hacer scroll ---
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  };
  onScroll();
  window.addEventListener("scroll", onScroll);

  // --- Menú móvil ---
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // --- Selector de idioma ---
  function setLanguage(lang) {
    html.lang = lang;
    document.querySelectorAll("[data-" + lang + "]").forEach(el => {
      el.textContent = el.getAttribute("data-" + lang);
    });
    document.querySelectorAll("[data-" + lang + "-placeholder]").forEach(el => {
      el.setAttribute("placeholder", el.getAttribute("data-" + lang + "-placeholder"));
    });
    document.querySelectorAll("[data-" + lang + "-alt]").forEach(el => {
      el.setAttribute("alt", el.getAttribute("data-" + lang + "-alt"));
    });
    langButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.lang === lang));
    localStorage.setItem("elLaurelLang", lang);
  }

  langButtons.forEach(btn => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  const savedLang = localStorage.getItem("elLaurelLang");
  if (savedLang === "en") setLanguage("en");

  // --- Lightbox de galería ---
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".gallery-grid img").forEach(img => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.dataset.full || img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("open");
    });
  });
  const closeLightbox = () => lightbox.classList.remove("open");
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

  // --- Acordeón FAQ ---
  document.querySelectorAll(".faq-item").forEach(item => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(other => other.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });

  // --- Formulario de contacto (demo, sin backend) ---
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    success.classList.add("show");
    form.reset();
    success.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
