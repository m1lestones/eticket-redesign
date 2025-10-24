// ================================
// DR E-TICKET REDESIGN
// Main JavaScript File
// ================================

// Accordion functionality
function toggleAccordion(header) {
  const item = header.parentElement;
  const wasOpen = item.classList.contains("open");

  // Close all accordion items
  document.querySelectorAll(".accordion-item").forEach((i) => {
    i.classList.remove("open");
  });

  // Open clicked item if it wasn't open
  if (!wasOpen) {
    item.classList.add("open");
  }
}

// Initialize when page loads
document.addEventListener("DOMContentLoaded", function () {
  console.log("✅ DR E-Ticket Redesign cargado correctamente");
  console.log("🇩🇴 Listo para construir!");

  // Language selector
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      // Remove active from all
      document.querySelectorAll(".lang-btn").forEach((b) => {
        b.classList.remove("active");
      });

      // Add active to clicked
      this.classList.add("active");

      // Show notification
      const lang = this.textContent.trim();
      alert("Idioma cambiado a " + lang);

      // TODO: In production, implement actual language switching
    });
  });

  // Card click animations
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", function (e) {
      // Quick scale animation
      this.style.transform = "scale(0.98)";
      setTimeout(() => {
        this.style.transform = "";
      }, 100);

      // Leave navigation to inline onclick or anchor hrefs
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});
