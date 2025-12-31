document.addEventListener("DOMContentLoaded", function () {
  $(document).ready(function () {
    $(".owl-banner-main").owlCarousel({
      items: 1,
      loop: true,
      autoplay: true,
      autoplayTimeout: 3500,
      autoplayHoverPause: true,
      dots: true,
      nav: false,
      smartSpeed: 800,
    });
  });

  $(document).ready(function () {
    $(".carousel-block").each(function () {
      var $block = $(this);
      var $main = $block.find(".owl-main");
      var $thumbs = $block.find(".owl-thumbs");

      $main.owlCarousel({
        items: 1,
        nav: false,
        dots: true,
        loop: false,
        autoplay: false,
      });

      $thumbs.owlCarousel({
        items: 3,
        margin: 10,
        nav: false,
        dots: false,
        autoplay: false,
      });

      $thumbs.find(".owl-item").click(function () {
        var index = $(this).index();
        $main.trigger("to.owl.carousel", [index, 300]);
        $thumbs.find(".item").removeClass("active");
        $(this).find(".item").addClass("active");
      });

      $main.on("changed.owl.carousel", function (e) {
        var index = e.item.index;
        $thumbs.find(".item").removeClass("active");
        $thumbs.find(".owl-item").eq(index).find(".item").addClass("active");
      });

      $thumbs.find(".owl-item").eq(0).find(".item").addClass("active");
    });
  });

  $(".owl-tre-mob").owlCarousel({
    loop: true,
    margin: 20,
    autoplay: true,
    smartSpeed: 1000,
    nav: false,
    dots: false,
    responsive: {
      0: {
        items: 2,
      },
      400: {
        items: 2,
      },
      560: {
        items: 2,
      },
      991: {
        items: 2,
      },
    },
  });
  $(".owl-banner-slides").owlCarousel({
    loop: true,
    margin: 5,
    autoplay: true,
    smartSpeed: 1000,
    nav: false,
    dots: false,
    responsive: {
      0: {
        items: 2,
      },
      400: {
        items: 2,
      },
      560: {
        items: 2,
      },
      991: {
        items: 4,
      },
    },
  });

  $(".owl-details-slide").owlCarousel({
    loop: true,
    margin: 5,
    dots: false,
    autoplay: false,
    touchDrag: true,
    mouseDrag: true,
    smartSpeed: 1800,
    animateOut: "fadeOut",
    nav: false,
    responsive: {
      0: {
        items: 1,
      },
    },
  });

  $(".owl-others-slide").owlCarousel({
    loop: true,
    margin: 20,
    autoplay: true,
    smartSpeed: 1000,
    nav: false,
    dots: false,
    responsive: {
      0: {
        items: 2,
      },
      400: {
        items: 2,
      },
      560: {
        items: 3,
      },
      991: {
        items: 4,
      },
    },
  });

  $(".family-carousel").owlCarousel({
    loop: true,
    margin: 30,
    autoplay: true,
    smartSpeed: 1000,
    nav: true,
    dots: false,
    responsive: {
      0: {
        items: 2,
      },
      400: {
        items: 2,
      },
      560: {
        items: 3,
      },
      991: {
        items: 4,
      },
    },
  });
  $(".owl-hero-imggl").owlCarousel({
    loop: true,
    margin: 0,
    autoplay: true,
    smartSpeed: 2500,
    animateOut: "fadeOut",
    nav: false,
    dots: false,
    mouseDrag: false,
    touchDrag: false,
    responsive: {
      0: {
        items: 1,
      },
      400: {
        items: 1,
      },
      560: {
        items: 1,
      },
      991: {
        items: 1,
      },
    },
  });

  $(".prslider-owl").owlCarousel({
    loop: true,
    margin: 30,
    autoplay: true,
    smartSpeed: 1000,
    nav: false,
    dots: false,
    responsive: {
      0: {
        items: 2,
      },
      400: {
        items: 3,
      },
      560: {
        items: 3,
      },
      991: {
        items: 4,
      },
    },
  });
  $(".testimonial-slider").owlCarousel({
    loop: true,
    margin: 0,
    responsiveClass: true,
    autoplay: true,
    smartSpeed: 900,
    dots: false,
    nav: false,
    center: true,
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 1,
      },
      1000: {
        items: 3,
      },
    },
  });

  var mySwiper = new Swiper(".swiper-container", {
    loop: true,
    speed: 1000,
    autoplay: {
      delay: 3000,
    },
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    coverflowEffect: {
      rotate: 0,
      stretch: 80,
      depth: 200,
      modifier: 1,
      slideShadows: false,
    },

    // Navigation arrows
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
});
