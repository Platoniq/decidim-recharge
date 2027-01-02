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

const externalIcon = () => {
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  Object.entries({ class: "external-icon", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true" }).forEach(([name, value]) => icon.setAttribute(name, value));
  path.setAttribute("d", "M10 6V8H5V19H16V14H18V20C18 20.5523 17.5523 21 17 21H4C3.44772 21 3 20.5523 3 20V7C3 6.44772 3.44772 6 4 6H10ZM21 3V11H19V6.413L11.2071 14.2071L9.79289 12.7929L17.585 5H13V3H21Z");
  icon.append(path);
  return icon;
};

const startCarousel = (container) => {
  const wrapper = container.querySelector(".carousel-wrapper");
  const slides = container.querySelector(".carousel-slides");
  const total = container.querySelectorAll(".carousel-slide").length;
  if (!wrapper || !slides || total < 2) {
    return;
  }

  container.querySelectorAll('.carousel-slide a.button[target="_blank"]').forEach((link) => {
    if (!link.querySelector(".external-icon")) {
      link.append(externalIcon());
    }
  });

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
