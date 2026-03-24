import "./style.css";
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".header-menu__open");
  const close = document.querySelector(".header-menu__close");
  const navMenu = document.querySelector(".header-nav");
  const body = document.querySelector("body");
  const buttons = document.querySelectorAll("[data-slider-button]");

  if (!hamburger || !close || !navMenu || !body || buttons.length === 0) return;

  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  close.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });

  buttons.forEach((button) => {
    button.addEventListener("click", handleSliderClick);
    button.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleSliderClick(e);
      }
    });
  });

  function handleSliderClick(event) {
    const button = event.currentTarget;
    // 1. Get Direction
    const offset = button.dataset.sliderButton === "next" ? 1 : -1;
    const carousel = button.closest("[data-carousel]");

    if (!carousel) return;
    // 2. Get both slide containers
    const mediaContainer = carousel.querySelector("[data-media-slides]");
    const textContainer = carousel.querySelector("[data-text-slides]");

    // 3. Find current active items
    const activeMedia = mediaContainer?.querySelector("[data-active]");
    const activeText = textContainer?.querySelector("[data-active]");

    if (!mediaContainer || !textContainer || !activeMedia || !activeText)
      return;

    // Calculate new index based on media slides (they should have the same count)
    let newIndex = [...mediaContainer.children].indexOf(activeMedia) + offset;

    // Looping logic
    if (newIndex < 0) newIndex = mediaContainer.children.length - 1;
    if (newIndex >= mediaContainer.children.length) newIndex = 0;

    // Remove active state from current
    activeMedia.removeAttribute("data-active");
    activeText.removeAttribute("data-active");

    // Add active state to new index
    mediaContainer.children[newIndex].dataset.active = true;
    textContainer.children[newIndex].dataset.active = true;
  }
});
