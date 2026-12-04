const comicCoverButton = document.querySelector(".comic-cover-link");
const documentViewer = document.querySelector(".document-viewer");
const comicPageButton = document.querySelector(".document-viewer__sheet");
const comicPages = Array.from(document.querySelectorAll(".document-viewer__page"));
const comicPanelStacks = Array.from(
  document.querySelectorAll(".document-viewer__panel-stack")
);
const comicPanelsByPage = comicPanelStacks.map((stack) =>
  Array.from(stack.querySelectorAll(".document-viewer__comic-panel"))
);
const comicPanels = comicPanelsByPage.flat();
const comicPanelSequence = comicPanelsByPage.flatMap((panels, pageIndex) =>
  panels.map((panel) => ({ panel, pageIndex }))
);
const comicPageNames = comicPanelStacks.map(
  (_, pageIndex) => `la página ${pageIndex + 1}`
);
const panelEntryAnimations = {
  left: {
    className: "is-entering-from-left",
    animationName: "comic-panel-slide-from-left"
  },
  right: {
    className: "is-entering-from-right",
    animationName: "comic-panel-slide-from-right"
  },
  top: {
    className: "is-entering-from-top",
    animationName: "comic-panel-slide-from-top"
  },
  bottom: {
    className: "is-entering-from-bottom",
    animationName: "comic-panel-slide-from-bottom"
  },
  zoom: {
    className: "is-entering-zoom",
    animationName: "comic-panel-zoom-in"
  },
  pop: {
    className: "is-entering-pop",
    animationName: "comic-panel-pop-in"
  }
};
const comicSteps = [
  "Portada de la historieta. Haz clic para ver los personajes.",
  "Página de personajes. Haz clic para dejar la hoja en blanco.",
  "Hoja en blanco. Haz clic para mostrar la primera viñeta.",
  "Primera viñeta de la página 1. Haz clic para mostrar la segunda viñeta.",
  "Segunda viñeta de la página 1. Haz clic para empezar la página 2.",
  "Primera pieza de la página 2. Haz clic para añadir la siguiente.",
  "Segunda pieza de la página 2. Haz clic para añadir la siguiente.",
  "Tercera pieza de la página 2. Haz clic para añadir la última.",
  "Página 2 completa. Haz clic para empezar la página 3.",
  ...comicPanelSequence.slice(comicPanelsByPage[0].length + comicPanelsByPage[1].length).map((panelStep) => {
    const pageIndex = panelStep.pageIndex;
    const panelIndex = comicPanelsByPage[pageIndex].indexOf(panelStep.panel);
    const panelCount = comicPanelsByPage[pageIndex].length;
    const isLastPanel = pageIndex === comicPanelsByPage.length - 1
      && panelIndex === panelCount - 1;

    if (isLastPanel) {
      return "Página 6 completa.";
    }

    if (panelIndex === panelCount - 1) {
      return `Página ${pageIndex + 1} completa. Haz clic para empezar ${comicPageNames[pageIndex + 1]}.`;
    }

    return `Pieza ${panelIndex + 1} de ${comicPageNames[pageIndex]}. Haz clic para añadir la siguiente.`;
  })
];
const pageFadeDuration = 360;
const panelAnimationDuration = 900;
let currentComicStep = 0;
let isTransitioning = false;
let transitionTimer = 0;
let panelAnimationTimer = 0;
let panelAnimationCleanup = null;
let activeComicStackIndex = -1;

function setComicStep(step) {
  currentComicStep = step;
  comicPages.forEach((page, pageIndex) => {
    page.classList.toggle("is-active", pageIndex === currentComicStep);
  });
  comicPageButton.setAttribute("aria-label", comicSteps[currentComicStep]);
}

function resetComicViewer() {
  window.clearTimeout(transitionTimer);
  window.clearTimeout(panelAnimationTimer);
  if (panelAnimationCleanup) {
    panelAnimationCleanup();
    panelAnimationCleanup = null;
  }
  isTransitioning = false;
  activeComicStackIndex = -1;
  comicPanelStacks.forEach((stack) => stack.classList.remove("is-active"));
  comicPanels.forEach((panel) => {
    panel.classList.remove("is-visible", ...Object.values(panelEntryAnimations).map((animation) => animation.className));
  });
  setComicStep(0);
}

function finishComicPanelAnimation(panel, enteringClass) {
  if (panelAnimationCleanup) {
    panelAnimationCleanup();
    panelAnimationCleanup = null;
  }
  panel.classList.remove(enteringClass);
  panel.classList.add("is-visible");
  window.clearTimeout(panelAnimationTimer);
  panelAnimationTimer = 0;
  isTransitioning = false;
}

function lockDuringTransition(duration) {
  window.clearTimeout(transitionTimer);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    isTransitioning = false;
    transitionTimer = 0;
    return;
  }

  isTransitioning = true;
  transitionTimer = window.setTimeout(() => {
    isTransitioning = false;
    transitionTimer = 0;
  }, duration);
}

function showComicPanel(panel) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    panel.classList.add("is-visible");
    return;
  }

  const animation = panelEntryAnimations[panel.dataset.enterAnimation];
  if (!animation) {
    throw new Error(`Unknown comic panel animation: ${panel.dataset.enterAnimation}`);
  }

  const enteringClass = animation.className;
  const animationName = animation.animationName;
  const handleAnimationEnd = (event) => {
    if (event.animationName === animationName) {
      finishComicPanelAnimation(panel, enteringClass);
    }
  };

  window.clearTimeout(transitionTimer);
  transitionTimer = 0;
  isTransitioning = true;
  panelAnimationCleanup = () => {
    panel.removeEventListener("animationend", handleAnimationEnd);
  };
  panel.addEventListener("animationend", handleAnimationEnd);
  panel.classList.add(enteringClass);
  window.clearTimeout(panelAnimationTimer);
  panelAnimationTimer = window.setTimeout(() => {
    finishComicPanelAnimation(panel, enteringClass);
  }, panelAnimationDuration + 120);
}

function advanceComic() {
  if (isTransitioning) {
    return;
  }

  if (currentComicStep === 0) {
    setComicStep(1);
    lockDuringTransition(pageFadeDuration);
    return;
  }

  if (currentComicStep === 1) {
    setComicStep(2);
    lockDuringTransition(pageFadeDuration);
    return;
  }

  const nextPanelStep = comicPanelSequence[currentComicStep - 2];
  if (!nextPanelStep) {
    return;
  }

  if (activeComicStackIndex !== nextPanelStep.pageIndex) {
    if (activeComicStackIndex !== -1) {
      comicPanelStacks[activeComicStackIndex].classList.remove("is-active");
    }
    activeComicStackIndex = nextPanelStep.pageIndex;
    comicPanelStacks[activeComicStackIndex].classList.add("is-active");
  }

  setComicStep(currentComicStep + 1);
  showComicPanel(nextPanelStep.panel);
}

comicCoverButton.addEventListener("click", () => {
  if (!documentViewer.open) {
    resetComicViewer();
    documentViewer.showModal();
  }
});

comicPageButton.addEventListener("click", advanceComic);

documentViewer.addEventListener("click", (event) => {
  if (event.target === documentViewer) {
    documentViewer.close();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && documentViewer.open) {
    event.preventDefault();
    documentViewer.close();
  }
});
