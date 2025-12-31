 gsap.to(".scroll-img-left", {
    y: -300,
    ease: "none",
    scrollTrigger: {
      trigger: ".about-us",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    }
  });

  gsap.to(".scroll-img-right", {
    y: 300,
    ease: "none",
    scrollTrigger: {
      trigger: ".about-us",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    }
  });