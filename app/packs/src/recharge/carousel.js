// Carousel of the Knowledge Base process. The slides are in an HTML block of the page;
// Decidim removes <script>, <style> and <button> from those blocks since 0.31.5, so the
// controls and the behaviour are added here.

const INTERVAL = 5000;
const SWIPE_DISTANCE = 50;

const button = (className, label, text, onClick) => {
  const element = document.createElement("button");
  Object.assign(element, { type: "button", className, textContent: text });
  element.setAttribute("aria-label", label);
  element.addEventListener("click", onClick);
  return element;
};

const startCarousel = (container) => {
  const wrapper = container.querySelector(".carousel-wrapper");
  const slides = container.querySelector(".carousel-slides");
  const total = container.querySelectorAll(".carousel-slide").length;
  if (!wrapper || !slides || total < 2) {
    return;
  }

  // Leftovers of the original controls
  container.querySelectorAll(".carousel-nav, .carousel-indicators").forEach((element) => element.remove());

  const indicators = document.createElement("div");
  indicators.className = "carousel-indicators";
  let current = 0;

  const goTo = (index) => {
    current = (index + total) % total;
    slides.style.transform = `translateX(-${current * 100}%)`;
    Array.from(indicators.children).forEach((indicator, position) => indicator.classList.toggle("active", position === current));
  };

  for (let index = 0; index < total; index += 1) {
    indicators.append(button("indicator", `Slide ${index + 1}`, "", () => goTo(index)));
  }
  container.append(
    button("carousel-nav prev", "Previous slide", "‹", () => goTo(current - 1)),
    button("carousel-nav next", "Next slide", "›", () => goTo(current + 1)),
    indicators
  );
  goTo(0);
  setInterval(() => goTo(current + 1), INTERVAL);

  let startX = 0;
  wrapper.addEventListener("touchstart", (event) => {
    startX = event.changedTouches[0].clientX;
  });
  wrapper.addEventListener("touchend", (event) => {
    const distance = startX - event.changedTouches[0].clientX;
    if (Math.abs(distance) > SWIPE_DISTANCE) {
      goTo(current + Math.sign(distance));
    }
  });
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".carousel-container").forEach(startCarousel);
});
