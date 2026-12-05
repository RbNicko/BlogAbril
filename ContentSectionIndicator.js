const currentSectionLabel = document.querySelector("[data-current-section]");
const contentSections = Array.from(
  document.querySelectorAll(".content-row[data-section-name]")
);

if (currentSectionLabel && contentSections.length > 0) {
  let scheduledFrame = 0;
  let activeLabel = currentSectionLabel.textContent;

  function updateCurrentSection() {
    scheduledFrame = 0;
    const readingLine = window.innerHeight * 0.5;
    let closestSection = null;
    let closestDistance = Infinity;

    contentSections.forEach((section) => {
      const bounds = section.getBoundingClientRect();
      const distance =
        readingLine < bounds.top
          ? bounds.top - readingLine
          : readingLine > bounds.bottom
            ? readingLine - bounds.bottom
            : 0;

      if (distance < closestDistance) {
        closestSection = section;
        closestDistance = distance;
      }
    });

    const nextLabel = closestSection.dataset.sectionName;

    if (nextLabel !== activeLabel) {
      currentSectionLabel.textContent = nextLabel;
      activeLabel = nextLabel;
    }
  }

  function scheduleSectionUpdate() {
    if (!scheduledFrame) {
      scheduledFrame = window.requestAnimationFrame(updateCurrentSection);
    }
  }

  window.addEventListener("scroll", scheduleSectionUpdate, { passive: true });
  window.addEventListener("resize", scheduleSectionUpdate);
  updateCurrentSection();
}
