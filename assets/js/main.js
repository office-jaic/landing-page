(function ($) {
  "use strict";

  $(document).on("ready", function () {
    /* ==================================================
       # Wow Init
    ================================================== */
    var wow = new WOW({
      boxClass: "wow",
      animateClass: "animated",
      offset: 0,
      mobile: true,
      live: true,
    });
    wow.init();

    /* ==================================================
       # Tooltip Init
    ================================================== */
    $('[data-toggle="tooltip"]').tooltip();

    /* ==================================================
       # Smooth Scroll
    ================================================== */
    $("body").scrollspy({ target: ".navbar-collapse", offset: 200 });
    $("a.smooth-menu").on("click", function (event) {
      var $anchor = $(this);
      var headerH = 75;
      $("html, body")
        .stop()
        .animate(
          {
            scrollTop: $($anchor.attr("href")).offset().top - headerH,
          },
          1500,
          "easeInOutExpo"
        );
      event.preventDefault();
    });

    /* ==================================================
       # Banner Animation
    ================================================== */
    function doAnimations(elems) {
      var animEndEv = "webkitAnimationEnd animationend";
      elems.each(function () {
        var $this = $(this),
          $animationType = $this.data("animation");
        $this.addClass($animationType).one(animEndEv, function () {
          $this.removeClass($animationType);
        });
      });
    }

    var $immortalCarousel = $(".animate_text"),
      $firstAnimatingElems = $immortalCarousel
        .find(".item:first")
        .find("[data-animation ^= 'animated']");
    $immortalCarousel.carousel();
    doAnimations($firstAnimatingElems);
    $immortalCarousel.on("slide.bs.carousel", function (e) {
      var $animatingElems = $(e.relatedTarget).find(
        "[data-animation ^= 'animated']"
      );
      doAnimations($animatingElems);
    });

    $(".team-items.owl-carousel:not(.portfolio-carousel)").owlCarousel({
      loop: true,
      margin: 30,
      nav: false,
      dots: true,
      autoplay: false,
      smartSpeed: 700,
      items: 3,
      slideBy: 3,
      responsive: {
        0: { items: 1, slideBy: 1 },
        768: { items: 2, slideBy: 2 },
        992: { items: 3, slideBy: 3 },
      },
    });

    $(".portfolio-carousel").owlCarousel({
      loop: false,
      margin: 30,
      nav: false,
      dots: false,
      autoplay: false,
      smartSpeed: 700,
      items: 2,
      slideBy: 1,
      responsive: {
        0: { items: 1, slideBy: 1 },
        768: { items: 2, slideBy: 1 },
        992: { items: 2, slideBy: 1 },
      },
    });

    /* ==================================================
       # Magnific popup init
    ================================================== */
    $(".popup-link").magnificPopup({ type: "image" });
    $(".popup-gallery").magnificPopup({
      type: "image",
      gallery: { enabled: true },
    });
    $(".popup-youtube, .popup-vimeo, .popup-gmaps").magnificPopup({
      type: "iframe",
      mainClass: "mfp-fade",
      removalDelay: 160,
      preloader: false,
      fixedContentPos: false,
    });

    $(".magnific-mix-gallery").each(function () {
      var $container = $(this);
      var $imageLinks = $container.find(".item");
      var items = [];

      $imageLinks.each(function () {
        var $item = $(this);
        var type = $item.hasClass("magnific-iframe") ? "iframe" : "image";
        var magItem = {
          src: $item.attr("href"),
          type: type,
          title: $item.data("title"),
        };
        items.push(magItem);
      });

      $imageLinks.magnificPopup({
        mainClass: "mfp-fade",
        items: items,
        gallery: {
          enabled: true,
          tPrev: $(this).data("prev-text"),
          tNext: $(this).data("next-text"),
        },
        type: "image",
        callbacks: {
          beforeOpen: function () {
            var index = $imageLinks.index(this.st.el);
            if (index !== -1) this.goTo(index);
          },
        },
      });
    });

    /* ==================================================
       # Overview Carousel
    ================================================== */
    $(".overview-carousel").owlCarousel({
      loop: true,
      nav: false,
      margin: 30,
      dots: true,
      autoplay: false,
      items: 1,
      responsive: {
        1200: { stagePadding: 250 },
      },
    });

    /* ==================================================
       Preloader Init
    ================================================== */
    $(window).on("load", function () {
      $(".se-pre-con").fadeOut("slow");
    });
  });
})(jQuery);
