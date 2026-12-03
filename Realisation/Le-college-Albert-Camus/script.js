
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

// Ouverture et fermeture du menu mobile
menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");

  const isOpen = navigation.classList.contains("open");
  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Fermer le menu après un clic sur une rubrique
document.querySelectorAll("#navigation a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Année automatique dans le pied de page
document.getElementById("year").textContent =
  new Date().getFullYear();

// Animation d'apparition des sections
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  ".project-card, .life-card, .news-card, .value-grid article"
).forEach(element => {
  element.classList.add("reveal");
  observer.observe(element);
});
