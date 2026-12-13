/* Tour UG site script
   The old template script called many plugins this site never loaded
   (meanmenu, niceScroll, slick, fancybox, validate...), so it stopped with
   an error before doing anything. This keeps only what the pages use. */
(function ($) {
  "use strict";

  // If a photo is missing, show a soft green panel of the same size
  // instead of the browser's broken-image icon.
  function markMissing(img) {
    var panel = document.createElement("div");
    panel.className = "img_placeholder";
    panel.setAttribute("role", "img");
    panel.setAttribute("aria-label", img.getAttribute("alt") || "Photo coming soon");
    panel.innerHTML = '<i class="fa fa-picture-o" aria-hidden="true"></i>';
    img.replaceWith(panel);
  }
  document.querySelectorAll("img").forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) { markMissing(img); }
    else { img.addEventListener("error", function () { markMissing(img); }); }
  });

  // Close the phone menu after a link is tapped.
  $(".navbar-nav .nav-link").on("click", function () {
    $(".navbar-collapse").collapse("hide");
  });

  // Testimonials slide every 6 seconds.
  $("#carouselExampleIndicators").carousel({ interval: 6000 });
})(jQuery);
