const carousel = document.querySelector(".content-carrousel");
const slides = carousel.querySelectorAll(".carousel-slide");
const pagination = document.querySelector(".carousel-pagination");
let activeIndex = 0;

function goToSlide(index) {
  carousel.scrollTo({
    left: index * carousel.clientWidth,
    behavior: "smooth"
  });
}

function updateActiveIndicator() {
  activeIndex = Math.min(
    Math.round(carousel.scrollLeft / carousel.clientWidth),
    slides.length - 1
  );

  pagination.querySelectorAll("button").forEach((indicator, index) => {
    indicator.setAttribute("aria-pressed", String(index === activeIndex));
  });
}

slides.forEach((_, index) => {
  const indicator = document.createElement("button");
  indicator.type = "button";
  indicator.setAttribute("aria-label", `Ir a la diapositiva ${index + 1}`);
  indicator.setAttribute("aria-pressed", String(index === activeIndex));
  indicator.addEventListener("click", () => goToSlide(index));
  pagination.append(indicator);
});

carousel.addEventListener("scroll", updateActiveIndicator);

if (slides.length > 1) {
  window.setInterval(() => {
    goToSlide((activeIndex + 1) % slides.length);
  }, 5000);
}

const menuToggles = document.querySelectorAll(".menu-toggle");

function closeMenus() {
  menuToggles.forEach((toggle) => {
    toggle.setAttribute("aria-expanded", "false");
    document.getElementById(toggle.getAttribute("aria-controls")).hidden = true;
  });
}

menuToggles.forEach((toggle) => {
  const menu = document.getElementById(toggle.getAttribute("aria-controls"));

  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    closeMenus();
    toggle.setAttribute("aria-expanded", String(!isExpanded));
    menu.hidden = isExpanded;
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".header-menus")) {
    closeMenus();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenus();
  }
});

const themeToggle = document.querySelector(".theme-toggle");

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
  );
  closeMenus();
});

const featureCards = Array.from(
  document.querySelectorAll(".pre-carousel-container .feature-card")
).filter((card) => card.textContent.trim() || card.querySelector("img, a, button"));
const featureCarouselControls = document.querySelector(".feature-carousel-controls");
const featureCarouselPrevious = document.querySelector(
  ".feature-carousel-arrow--previous"
);
const featureCarouselNext = document.querySelector(".feature-carousel-arrow--next");
const mobileFeatureCarousel = window.matchMedia("(max-width: 600px)");
let activeFeatureCard = 0;

function updateFeatureCarousel() {
  const isMobile = mobileFeatureCarousel.matches;

  featureCards.forEach((card, index) => {
    card.hidden = isMobile && index !== activeFeatureCard;
  });
  featureCarouselControls.hidden = !isMobile || featureCards.length < 2;
}

function changeFeatureCard(direction) {
  activeFeatureCard =
    (activeFeatureCard + direction + featureCards.length) % featureCards.length;
  updateFeatureCarousel();
}

featureCarouselPrevious.addEventListener("click", () => changeFeatureCard(-1));
featureCarouselNext.addEventListener("click", () => changeFeatureCard(1));
mobileFeatureCarousel.addEventListener("change", updateFeatureCarousel);
updateFeatureCarousel();