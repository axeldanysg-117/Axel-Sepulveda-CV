const toggleDetailsButton = document.querySelector("#toggle-details");
const moreDetails = document.querySelector("#more-details");

if (toggleDetailsButton && moreDetails) {
  toggleDetailsButton.addEventListener("click", () => {
    const isExpanded = toggleDetailsButton.getAttribute("aria-expanded") === "true";
    toggleDetailsButton.setAttribute("aria-expanded", String(!isExpanded));
    toggleDetailsButton.querySelector("span").textContent = isExpanded
      ? "Conocer mi enfoque"
      : "Ocultar mi enfoque";
    moreDetails.hidden = isExpanded;
  });
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navLinks.classList.toggle("is-open", !isOpen);
    menuToggle.querySelector(".menu-toggle-label").textContent = isOpen
      ? "Menú"
      : "Cerrar";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
      menuToggle.querySelector(".menu-toggle-label").textContent = "Menú";
    });
  });
}

const galleryItems = [
  {
    src: "/publico/img/muestras/article-html.svg",
    alt: "HTML: dos corchetes angulares sobre fondo verde",
    label: "HTML"
  },
  {
    src: "/publico/img/muestras/article-css.svg",
    alt: "CSS: tres capas sobre fondo azul",
    label: "CSS"
  },
  {
    src: "/publico/img/muestras/article-js.svg",
    alt: "JavaScript: símbolo JS sobre fondo amarillo",
    label: "JavaScript"
  }
];

const galleryImage = document.querySelector("#gallery-image");
const imageCounter = document.querySelector("#image-counter");
const previousButton = document.querySelector("#prev-image");
const nextButton = document.querySelector("#next-image");
let galleryIndex = 0;

function renderGalleryItem() {
  if (!galleryImage || !imageCounter) return;

  const item = galleryItems[galleryIndex];
  galleryImage.src = item.src;
  galleryImage.alt = item.alt;
  imageCounter.textContent = [
    String(galleryIndex + 1).padStart(2, "0"),
    String(galleryItems.length).padStart(2, "0"),
    item.label
  ].join(" / ").replace(" / " + item.label, " · " + item.label);
}

previousButton?.addEventListener("click", () => {
  galleryIndex = (galleryIndex - 1 + galleryItems.length) % galleryItems.length;
  renderGalleryItem();
});

nextButton?.addEventListener("click", () => {
  galleryIndex = (galleryIndex + 1) % galleryItems.length;
  renderGalleryItem();
});

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = new Date().getFullYear();

renderGalleryItem();
