document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  document.querySelectorAll(".bridal-sec").forEach(bSection => {
    const bridalContent = bSection.querySelector(".bridal-content");
    if (!bridalContent) return;

    gsap.fromTo(bridalContent,
      { y: "100%" },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "slow(0.7,0.7,false)",
        scrollTrigger: {
          trigger: bSection,
          start: "top top",
          end: "bottom center",
          pin: true,
          scrub: 2.5,
          markers: false,
        }
      }
    );
  });

  ScrollTrigger.refresh();
});
