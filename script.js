const items = document.querySelectorAll(".timeline-item");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function showTimeline() {
  if (prefersReducedMotion) {
    items.forEach(item => item.classList.add("visible"));
    return;
  }

  const trigger = window.innerHeight * 0.88;

  items.forEach(item => {
    const top = item.getBoundingClientRect().top;
    if (top < trigger) {
      item.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", showTimeline, { passive: true });
window.addEventListener("resize", showTimeline, { passive: true });
showTimeline();

const formContact = document.getElementById("formulaire-contact");
const etatEnvoi = document.getElementById("etat-envoi");

if (formContact && etatEnvoi) {
  formContact.addEventListener("submit", () => {
    etatEnvoi.textContent = "Envoi de votre message en cours...";
  });
}