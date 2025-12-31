"use strict";

const carouselSlider = new Swiper(".carousel-slider", {
  loop: true,
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  spaceBetween: 20,

  effect: "coverflow",
  coverflowEffect: {
    rotate: 0,         // no rotation
    stretch: 0,        // no horizontal stretch
    depth: 150,        // depth perspective
    modifier: 2,       // scaling multiplier
    slideShadows: false, // disable shadows
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  // Optional autoplay if you want
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
});
