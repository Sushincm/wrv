function setupHorizontalScroll() {
  ScrollTrigger.killAll(); // Reset existing triggers if resizing

  const container = document.querySelector(".category-section-mobileversion");
  const cardWrapper = document.querySelector(".car-card-width");
  const containerWidth = container.offsetWidth;
  const lastCard = cardWrapper.querySelector(".cat-card:last-child");
  const lastCardWidth = lastCard.offsetWidth;

  const scrollAmount = cardWrapper.scrollWidth - containerWidth + (containerWidth - lastCardWidth) / 2;

  gsap.to(cardWrapper, {
    x: -scrollAmount,
    ease: "none",
    scrollTrigger: {
      trigger: container,
      start: "top top",
      end: () => `+=${scrollAmount}`,
      scrub: 1,
      pin: true,
      anticipatePin: 1,
    },
  });
}

setupHorizontalScroll();
window.addEventListener("resize", setupHorizontalScroll);
