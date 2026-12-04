const infographicGallery = document.querySelector(".infographic-gallery");
const infographicItems = [
  {
    src: "Content/Apartado%203%20Nuestro%20blog(%20el%20contenido)/Infografias/IMG-20261128-WA0124.jpg",
    alt: "Infografía sobre gestión del tiempo"
  },
  {
    src: "Content/Apartado%203%20Nuestro%20blog(%20el%20contenido)/Infografias/IMG-20261128-WA0125.jpg",
    alt: "Infografía sobre bienestar y desarrollo en el trabajo"
  },
  {
    src: "Content/Apartado%203%20Nuestro%20blog(%20el%20contenido)/Infografias/IMG-20261128-WA0126.jpg",
    alt: "Infografía sobre salud mental en las empresas"
  }
];
const infographicCards = infographicGallery.querySelectorAll(".gallery-card");
const activeCard = infographicGallery.querySelector('.gallery-card[data-offset="0"]');
const leftZone = infographicGallery.querySelector(".gallery-zone--left");
const rightZone = infographicGallery.querySelector(".gallery-zone--right");
const animationDuration = 720;
const settlingDuration = 720;
let activeInfographicIndex = 0;
let stepDistance = 0;
let activeDirection = 0;
let desiredDirection = 0;
let animationMode = "";
let animationProgress = 0;
let animationStartedAt = 0;
let animationFrame = 0;
let settleTimer;
let pointerOverActiveCard = false;
let imageFocusActive = false;

function updateFocusOverlay() {
  imageFocusActive = pointerOverActiveCard || activeCard.matches(":focus-visible");
  document.body.classList.toggle(
    "is-image-focused",
    imageFocusActive
  );
  activeCard.style.zIndex = imageFocusActive ? "11" : "";
}

function renderInfographics() {
  infographicCards.forEach((card) => {
    const offset = Number(card.dataset.offset);
    const itemIndex = (activeInfographicIndex + offset + infographicItems.length) % infographicItems.length;
    const item = infographicItems[itemIndex];
    const image = card.querySelector("img");

    image.src = item.src;
    image.alt = item.alt;
    card.setAttribute(
      "aria-label",
      offset === 0 ? `Infografía actual: ${item.alt}` : `Mostrar ${item.alt}`
    );
  });
}

function applyMotion(direction, progress) {
  const shift = -direction * progress * stepDistance;

  infographicCards.forEach((card) => {
    const offset = Number(card.dataset.offset);
    const relativePosition = offset - direction * progress;
    const distanceFromCenter = Math.min(Math.abs(relativePosition), 1);

    card.style.setProperty("--motion-shift", `${shift}px`);
    card.style.setProperty("--motion-scale", String(1 - distanceFromCenter * 0.12));
    card.style.setProperty("--motion-opacity", String(1 - distanceFromCenter * 0.45));
    card.style.setProperty("--motion-saturation", String(1 - distanceFromCenter * 0.25));
    card.style.zIndex = String(
      imageFocusActive && card === activeCard
        ? 11
        : 3 - Math.round(distanceFromCenter * 2)
    );
  });
}

function measureStepDistance() {
  const activeCard = infographicGallery.querySelector('[data-offset="0"]').getBoundingClientRect();
  const nextCard = infographicGallery.querySelector('[data-offset="1"]').getBoundingClientRect();
  return nextCard.left + nextCard.width / 2 - (activeCard.left + activeCard.width / 2);
}

function advanceInfographic(direction) {
  activeInfographicIndex = (activeInfographicIndex + direction + infographicItems.length) % infographicItems.length;
  renderInfographics();
  applyMotion(0, 0);
}

function startAnimation(direction, mode) {
  window.clearTimeout(settleTimer);
  infographicGallery.classList.remove("is-settling");
  activeDirection = direction;
  animationMode = mode;
  animationProgress = 0;
  animationStartedAt = performance.now();
  animationFrame = window.requestAnimationFrame(animate);
}

function animate(timestamp) {
  const elapsed = timestamp - animationStartedAt;
  const progress = Math.min(elapsed / animationDuration, 1);
  const easedProgress = progress < 0.5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2;

  animationProgress = easedProgress;
  applyMotion(activeDirection, animationProgress);

  if (progress < 1) {
    animationFrame = window.requestAnimationFrame(animate);
    return;
  }

  const completedDirection = activeDirection;
  advanceInfographic(completedDirection);
  animationProgress = 0;

  if (animationMode === "keyboard") {
    activeDirection = 0;
    animationMode = "";
    animationFrame = 0;
    return;
  }

  if (desiredDirection !== 0) {
    activeDirection = desiredDirection;
    animationStartedAt = timestamp;
    animationFrame = window.requestAnimationFrame(animate);
    return;
  }

  activeDirection = 0;
  animationMode = "";
  animationFrame = 0;
}

function finishSettling() {
  infographicGallery.classList.remove("is-settling");
  settleTimer = 0;

  if (desiredDirection !== 0) {
    startAnimation(desiredDirection, "continuous");
  }
}

function settleToRest() {
  infographicGallery.classList.add("is-settling");
  animationProgress = 0;
  applyMotion(0, 0);
  window.clearTimeout(settleTimer);
  settleTimer = window.setTimeout(finishSettling, settlingDuration);
}

function setDesiredDirection(direction) {
  if (direction === desiredDirection) {
    return;
  }

  desiredDirection = direction;

  if (animationMode === "keyboard") {
    return;
  }

  if (animationFrame !== 0) {
    window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  }

  if (activeDirection !== 0) {
    activeDirection = 0;
    animationMode = "";

    if (animationProgress > 0) {
      settleToRest();
      return;
    }
  }

  if (infographicGallery.classList.contains("is-settling")) {
    return;
  }

  if (direction !== 0) {
    startAnimation(direction, "continuous");
  }
}

function animateWithKeyboard(direction) {
  if (activeDirection !== 0 || infographicGallery.classList.contains("is-settling")) {
    return;
  }

  desiredDirection = 0;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    advanceInfographic(direction);
    return;
  }

  startAnimation(direction, "keyboard");
}

function getZoneDirection(pointerX) {
  const leftBounds = leftZone.getBoundingClientRect();
  const rightBounds = rightZone.getBoundingClientRect();

  if (pointerX < leftBounds.right) {
    return -1;
  }

  if (pointerX > rightBounds.left) {
    return 1;
  }

  return 0;
}

infographicCards.forEach((card) => {
  if (Number(card.dataset.offset) !== 0) {
    card.addEventListener("click", (event) => {
      if (event.detail === 0) {
        animateWithKeyboard(Number(card.dataset.offset));
      }
    });
  }
});

activeCard.addEventListener("pointerenter", () => {
  pointerOverActiveCard = true;
  updateFocusOverlay();
});

activeCard.addEventListener("pointerleave", () => {
  pointerOverActiveCard = false;
  updateFocusOverlay();
});

activeCard.addEventListener("focusin", updateFocusOverlay);
activeCard.addEventListener("focusout", () => {
  window.requestAnimationFrame(updateFocusOverlay);
});

infographicGallery.addEventListener("pointermove", (event) => {
  if (animationMode !== "keyboard") {
    setDesiredDirection(getZoneDirection(event.clientX));
  }
});

infographicGallery.addEventListener("pointerleave", () => {
  if (animationMode !== "keyboard") {
    setDesiredDirection(0);
  }
});

window.addEventListener("resize", () => {
  window.cancelAnimationFrame(animationFrame);
  window.clearTimeout(settleTimer);
  activeDirection = 0;
  desiredDirection = 0;
  animationMode = "";
  animationProgress = 0;
  animationFrame = 0;
  infographicGallery.classList.remove("is-settling");
  applyMotion(0, 0);
  stepDistance = measureStepDistance();
});

renderInfographics();
stepDistance = measureStepDistance();
applyMotion(0, 0);
