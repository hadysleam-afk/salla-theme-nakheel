/**
 * Nakheel — the only JavaScript the theme owns.
 *
 * Everything that talks to the store API (cart, search, auth, product cards,
 * filters) is a Salla web component and stays the platform's job. This file
 * only handles what a theme is actually responsible for: the mobile drawer
 * and the condensed header state on scroll.
 */
(function () {
  "use strict";

  function initDrawer() {
    const drawer = document.querySelector("[data-nk-drawer]");
    const toggle = document.querySelector("[data-nk-menu-toggle]");
    if (!drawer || !toggle) return;

    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", function () {
      setOpen(!drawer.classList.contains("is-open"));
    });

    // scrim and the close button both carry data-nk-menu-close
    drawer.querySelectorAll("[data-nk-menu-close]").forEach(function (el) {
      el.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });

    // a tap on a menu link navigates, so close first to avoid a covered page
    drawer.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });
  }

  function initStickyHeader() {
    const header = document.querySelector("[data-nk-header]");
    if (!header) return;
    let last = window.scrollY;

    const onScroll = function () {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 8);
      // hide on scroll down, reveal on scroll up — only on small screens
      if (window.matchMedia("(max-width: 768px)").matches) {
        header.classList.toggle("is-hidden", y > last && y > 160);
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
    initDrawer();
    initStickyHeader();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
