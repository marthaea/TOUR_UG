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

  // ---- Enquiries through WhatsApp ----
  // The site has no server, so the buttons below open WhatsApp with the visitor's
  // message ready to send to Tour Uganda. They press Send there.
  var WHATSAPP_NUMBER = "256740014177";
  function openWhatsApp(text) {
    window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent("Hello Tour Uganda, " + text), "_blank", "noopener");
  }
  function chosen(select) {
    // The first option ("What" or "Where") is only a heading, not a choice.
    return select && select.selectedIndex > 0 ? select.options[select.selectedIndex].text : "";
  }
  function showNote(after, text) {
    var note = after.parentNode.querySelector(".wa_note");
    if (!note) {
      note = document.createElement("p");
      note.className = "wa_note";
      after.insertAdjacentElement("afterend", note);
    }
    note.textContent = text;
  }

  // Banner: "What" and "Where" become a trip request.
  var selects = document.querySelectorAll(".banner_section2 select");
  selects.forEach(function (select, i) {
    select.setAttribute("aria-label", i === 0 ? "What would you like to do?" : "Where would you like to go?");
  });
  $(".Search_bt a").text("Plan my trip").attr("href", "#").on("click", function (event) {
    event.preventDefault();
    var what = chosen(selects[0]);
    var where = chosen(selects[1]);
    if (!what && !where) {
      showNote(this.parentNode.parentNode, "Pick what you'd like to do or where you'd like to go first.");
      return;
    }
    var trip = [what, where].filter(Boolean).join(" at ");
    openWhatsApp("I'd like to plan a trip: " + trip + ". Please send me options and prices.");
    showNote(this.parentNode.parentNode, "WhatsApp opened with your trip request. Press send there to reach us.");
  });

  // Contact form.
  $(".send_text a").on("click", function (event) {
    event.preventDefault();
    var box = document.querySelector(".mail_section");
    var name = box.querySelector('[name="name"]');
    var message = box.querySelector('[name="message"]');
    if (!name.value.trim()) { name.focus(); showNote(this.parentNode.parentNode, "Please add your name."); return; }
    if (!message.value.trim()) { message.focus(); showNote(this.parentNode.parentNode, "Please write a message."); return; }
    var lines = [];
    box.querySelectorAll("input, textarea").forEach(function (field) {
      if (field.value.trim()) { lines.push(field.getAttribute("placeholder") + ": " + field.value.trim()); }
    });
    openWhatsApp("I have a message for you.\n\n" + lines.join("\n"));
    showNote(this.parentNode.parentNode, "WhatsApp opened with your message. Press send there to reach us.");
  });

  // Subscribe: asks to join the offers list on WhatsApp (an email list needs a mailing service).
  $(".subscribe_bt a").on("click", function (event) {
    event.preventDefault();
    var email = document.querySelector(".Enter_text");
    var value = email ? email.value.trim() : "";
    var text = "please send me your trip offers on WhatsApp." + (value ? "\n\nEmail: " + value : "");
    openWhatsApp(text);
  });
  $(".Enter_text").attr({ type: "email", "aria-label": "Your email (optional)", autocomplete: "email" });

  // Directory cards: "Read More" asks for a price for that trip.
  $(".directory_section2 .col-sm-6").each(function () {
    var card = this;
    var title = $(card).find(".travel_text").first().text().trim();
    var price = $(card).find(".food_taital_1 a").first().text().replace(/\s+/g, " ").trim();
    $(card).find(".read_bt a").text("Ask for a price").attr("href", "#").on("click", function (event) {
      event.preventDefault();
      openWhatsApp("I'm interested in " + title + (price ? " (" + price + ")" : "") + ". Please send me details and prices.");
    });
  });

  // Testimonials slide every 6 seconds.
  $("#carouselExampleIndicators").carousel({ interval: 6000 });
})(jQuery);
