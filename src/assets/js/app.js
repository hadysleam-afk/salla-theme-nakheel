/**
 * Nakheel — the only JavaScript the theme owns.
 *
 * Everything that talks to the store API (cart, search, auth, product cards,
 * filters) is a Salla web component and stays the platform's job. This file
 * only handles what a theme is actually responsible for: the mobile menu
 * toggle and the condensed header state on scroll.
 */
(function () {
  "use strict";

  function initMenu() {
    const toggle = document.querySelector("[data-nk-menu-toggle]");
    const menu = document.querySelector("[data-nk-menu]");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", function () {
      const open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    // Close the drawer after tapping a link so the next page isn't covered.
    menu.addEventListener("click", function (event) {
      if (event.target.closest("a") && window.matchMedia("(max-width: 768px)").matches) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function initStickyHeader() {
    const header = document.querySelector(".nk-header");
    if (!header) return;
    let last = window.scrollY;

    const onScroll = function () {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 8);
      // hide on scroll down, reveal on scroll up — only on small screens
      if (window.matchMedia("(max-width: 768px)").matches) {
        header.classList.toggle("is-hidden", y > last && y > 120);
      } else {
        header.classList.remove("is-hidden");
      }
      last = y;
    };

    let ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          onScroll();
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  function boot() {
    initMenu();
    initStickyHeader();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
