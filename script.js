const slider = document.querySelector("#pattern-slider");
const previousButton = document.querySelector("#previous");
const nextButton = document.querySelector("#next");
const currentSlide = document.querySelector("#current-slide");
const cards = [...document.querySelectorAll(".card")];

function updateSliderControls() {
  const maxScroll = slider.scrollWidth - slider.clientWidth;
  const atStart = slider.scrollLeft <= 1;
  const atEnd = slider.scrollLeft >= maxScroll - 1;

  previousButton.disabled = atStart;
  nextButton.disabled = atEnd;

  const activeIndex = cards.reduce((active, card, index) => {
    return card.offsetLeft - slider.offsetLeft <= slider.scrollLeft + 2 ? index : active;
  }, 0);

  currentSlide.textContent = String(activeIndex + 1).padStart(2, "0");
}

function moveSlider(direction) {
  const firstCard = cards[0];
  const cardGap = Number.parseFloat(getComputedStyle(firstCard.parentElement).gap) || 0;
  const distance = firstCard.getBoundingClientRect().width + cardGap;

  slider.scrollBy({ left: direction * distance, behavior: "smooth" });
}

previousButton.addEventListener("click", () => moveSlider(-1));
nextButton.addEventListener("click", () => moveSlider(1));
slider.addEventListener("scroll", () => requestAnimationFrame(updateSliderControls), { passive: true });
window.addEventListener("resize", updateSliderControls);

updateSliderControls();
