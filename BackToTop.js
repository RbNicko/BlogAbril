const backToTopButton = document.createElement("button");
backToTopButton.className = "back-to-top";
backToTopButton.type = "button";
backToTopButton.setAttribute("aria-label", "Volver arriba");
backToTopButton.setAttribute("aria-hidden", "true");
backToTopButton.tabIndex = -1;

const backToTopIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
backToTopIcon.setAttribute("viewBox", "0 0 24 24");
backToTopIcon.setAttribute("aria-hidden", "true");

const backToTopPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
backToTopPath.setAttribute("d", "M12 19V5m-7 7 7-7 7 7");
backToTopIcon.appendChild(backToTopPath);
backToTopButton.appendChild(backToTopIcon);
document.body.appendChild(backToTopButton);

function updateBackToTopVisibility() {
  const maximumScroll = document.documentElement.scrollHeight - window.innerHeight;
  const scrollProgress = maximumScroll > 0 ? window.scrollY / maximumScroll : 0;
  const isVisible = scrollProgress >= 0.25;

  backToTopButton.classList.toggle("is-visible", isVisible);
  backToTopButton.setAttribute("aria-hidden", String(!isVisible));
  backToTopButton.tabIndex = isVisible ? 0 : -1;
}

backToTopButton.addEventListener("click", () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, 0);
    return;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
window.addEventListener("resize", updateBackToTopVisibility);
window.addEventListener("load", updateBackToTopVisibility);
updateBackToTopVisibility();
