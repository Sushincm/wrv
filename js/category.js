document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis();

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  // === MatchMedia Handles Desktop & Mobile ===
  let mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: "(min-width: 991px)",
      isMobile: "(max-width: 990px)",
    },
    (context) => {
      const { isDesktop, isMobile } = context.conditions;

      // === DESKTOP LOGIC ===
      if (isDesktop) {
        const details = gsap.utils.toArray(
          ".desktopContentSection:not(:first-child)"
        );
        const photos = gsap.utils.toArray(".desktopPhoto:not(:first-child)");
        const allPhotos = gsap.utils.toArray(".desktopPhoto");

        gsap.set(photos, { yPercent: 101 });

        ScrollTrigger.create({
          trigger: ".gallery",
          start: "top top",
          end: "bottom bottom",
          pin: ".right",
          duration: 2.5,
          ease: "power2.out",
        });

        details.forEach((detail, index) => {
          const headline = detail.querySelector(".cat-card h4");

          let animation = gsap
            .timeline()
            .to(photos[index], { yPercent: 0 })
            .set(allPhotos[index], { autoAlpha: 0 });

          ScrollTrigger.create({
            trigger: headline,
            start: "top 80%",
            end: "top 50%",
            animation: animation,
            scrub: 2.5,
            markers: false,
            duration: 2.5,
            ease: "power2.out",
          });
        });
      }

      // === MOBILE LOGIC ===
      if (isMobile) {
        const container = document.querySelector(
          ".category-section-mobileversion"
        );
        const cardWrapper = document.querySelector(".car-card-width");

        if (container && cardWrapper) {
          const containerWidth = container.offsetWidth;
          const lastCard = cardWrapper.querySelector(".cat-card:last-child");
          const lastCardWidth = lastCard?.offsetWidth || 0;

          const scrollAmount =
            cardWrapper.scrollWidth -
            containerWidth +
            (containerWidth - lastCardWidth) / 2;

          gsap.to(cardWrapper, {
            x: -scrollAmount,
            ease: "none",
            scrollTrigger: {
              id: "mobile-scroll",
              trigger: container,
              start: "top top",
              end: () => `+=${scrollAmount}`,
              scrub: 1,
              pin: true,
              anticipatePin: 1,
            },
          });
        }
      }

      // === BRIDAL SECTION ANIMATION (Runs on both desktop and mobile) ===
      // document.querySelectorAll(".bridal-sec").forEach((bSection) => {
      //   const bridalContent = bSection.querySelector(".bridal-content");
      //   if (!bridalContent) return;

      //   gsap.fromTo(
      //     bridalContent,
      //     { y: "100%" },
      //     {
      //       y: 0,
      //       opacity: 1,
      //       duration: 1,
      //       ease: "slow(0.7,0.7,false)",
      //       scrollTrigger: {
      //         trigger: bSection,
      //         start: "top top",
      //         end: "bottom center",
      //         pin: true,
      //         scrub: 2.5,
      //         markers: false,
      //       },
      //     }
      //   );
      // });

      // === Return Cleanup ===
      return () => {
        ScrollTrigger.getAll().forEach((t) => t.kill());
        console.log("ScrollTriggers cleaned up on media change");
      };
    }
  );

  // Ensure initial state is fully calculated
  ScrollTrigger.refresh();
});
