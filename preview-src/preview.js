/**
 * Preview interactions.
 *
 * This file exists only so the static preview behaves like a store you can
 * click through: quantity steppers, cart totals, gallery, filters, the sticky
 * buy bar. None of it ships in the theme — in a real Salla store the cart,
 * the totals and the filters are the platform's components, and the theme
 * deliberately owns none of that logic.
 */
(function () {
  "use strict";

  const AR = new Intl.NumberFormat("ar-EG", { maximumFractionDigits: 0 });
  const money = (value) => `${AR.format(Math.round(value))} ج.م`;
  const FREE_SHIPPING = 500;
  const SHIPPING_FLAT = 45;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ------------------------------------------------------------- drawer */

  function initDrawer() {
    const drawer = $("[data-nk-drawer]");
    const toggle = $("[data-nk-menu-toggle]");
    if (!drawer || !toggle) return;

    const setOpen = (open) => {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    };

    toggle.addEventListener("click", () => setOpen(!drawer.classList.contains("is-open")));
    $$("[data-nk-menu-close]").forEach((el) => el.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  /* ------------------------------------------------------------- header */

  function initHeader() {
    const header = $("[data-nk-header]");
    if (!header) return;
    let last = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 8);
      const narrow = window.matchMedia("(max-width: 768px)").matches;
      header.classList.toggle("is-hidden", narrow && y > last && y > 160);
      last = y;
    };

    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          onScroll();
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------- toast */

  let toastTimer;
  function toast(message) {
    const el = $("[data-toast]");
    if (!el) return;
    const text = $("[data-toast-text]", el);
    if (text) text.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2400);
  }

  /* ------------------------------------------------------------- cart count */

  function bumpCount(by) {
    const el = $("[data-cart-count]");
    if (!el) return;
    const next = Math.max(0, Number(el.textContent.replace(/[^\d]/g, "")) + by);
    el.textContent = next.toLocaleString("ar-EG");
  }

  function initAddToCart() {
    $$("[data-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest("[data-product]");
        const name = card ? $(".nk-card__name", card).textContent.trim() : "المنتج";
        bumpCount(1);
        toast(`تمت إضافة "${name}" للسلة`);
        btn.setAttribute("aria-busy", "true");
        setTimeout(() => btn.removeAttribute("aria-busy"), 650);
      });
    });
  }

  /* ------------------------------------------------------------- cart page */

  function recalcCart() {
    const rows = $$("[data-cart-row]");
    let subtotal = 0;
    let count = 0;

    rows.forEach((row) => {
      const price = Number(row.dataset.price);
      const input = $("[data-qty-input]", row);
      const qty = Math.max(1, Number(input.value) || 1);
      subtotal += price * qty;
      count += qty;
      const lineTotal = $("[data-line-total]", row);
      if (lineTotal) lineTotal.textContent = money(price * qty);
      const minus = $("[data-qty-minus]", row);
      if (minus) minus.disabled = qty <= 1;
    });

    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING_FLAT;
    const subtotalEl = $("[data-subtotal]");
    const shippingEl = $("[data-shipping]");
    const totalEl = $("[data-total]");
    if (subtotalEl) subtotalEl.textContent = money(subtotal);
    if (shippingEl) shippingEl.textContent = shipping ? money(shipping) : "مجاني";
    if (totalEl) totalEl.textContent = money(subtotal + shipping);

    const fill = $("[data-ship-fill]");
    const text = $("[data-ship-text]");
    if (fill) fill.style.width = `${Math.min(100, Math.round((subtotal / FREE_SHIPPING) * 100))}%`;
    if (text) {
      text.textContent =
        subtotal >= FREE_SHIPPING
          ? "مبروك — الشحن على حسابنا"
          : `فاضل ${money(FREE_SHIPPING - subtotal)} وتوصيلك يبقى مجاني`;
    }

    const countEl = $("[data-cart-count]");
    if (countEl) countEl.textContent = count.toLocaleString("ar-EG");

    // the two counters on the cart page must always agree: both are the sum of quantities
    const itemsEl = $("[data-cart-items]");
    if (itemsEl) itemsEl.textContent = `${count.toLocaleString("ar-EG")} قطع في سلتك`;
    const titleCountEl = $("[data-cart-title-count]");
    if (titleCountEl) titleCountEl.textContent = `(${count.toLocaleString("ar-EG")} قطع)`;

    const rowsWrap = $("[data-cart-rows]");
    const empty = $("[data-cart-empty]");
    const aside = $("[data-cart-aside]");
    const meter = $("[data-ship-meter]");
    if (rows.length === 0) {
      if (rowsWrap) rowsWrap.hidden = true;
      if (empty) empty.hidden = false;
      if (aside) aside.hidden = true;
      if (meter) meter.hidden = true;
    }
  }

  function initCart() {
    if (!$("[data-cart-rows]")) return;

    $$("[data-qty]").forEach((box) => {
      const input = $("[data-qty-input]", box);
      const minus = $("[data-qty-minus]", box);
      const plus = $("[data-qty-plus]", box);
      if (!input) return;

      const step = (delta) => {
        const next = Math.max(1, Math.min(Number(input.max) || 99, Number(input.value) + delta));
        input.value = next;
        recalcCart();
      };
      if (minus) minus.addEventListener("click", () => step(-1));
      if (plus) plus.addEventListener("click", () => step(1));
      input.addEventListener("change", recalcCart);
    });

    $$("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const row = btn.closest("[data-cart-row]");
        if (!row) return;
        row.remove();
        recalcCart();
        toast("تم حذف القطعة من السلة");
      });
    });

    const emptyDemo = $("[data-empty-demo]");
    if (emptyDemo) {
      emptyDemo.addEventListener("click", () => {
        $$("[data-cart-row]").forEach((row) => row.remove());
        recalcCart();
      });
    }

    recalcCart();
  }

  /* ------------------------------------------------------------- gallery + variants */

  function initGallery() {
    const main = $("[data-gallery-main]");
    if (!main) return;
    $$("[data-gallery-thumb]").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        main.style.opacity = "0";
        const src = thumb.dataset.galleryThumb;
        setTimeout(() => {
          main.src = src;
          main.style.opacity = "1";
        }, 140);
        $$("[data-gallery-thumb]").forEach((t) => t.setAttribute("aria-current", String(t === thumb)));
      });
    });

    $$("[data-variant]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("[data-variant]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        const label = $("[data-variant-label]");
        if (label) label.textContent = btn.dataset.variant;
      });
    });

    $$("[data-wish], .nk-card__wish").forEach((btn) => {
      btn.addEventListener("click", () => {
        const on = btn.getAttribute("aria-pressed") === "true";
        btn.setAttribute("aria-pressed", String(!on));
        toast(on ? "اتشالت من المفضلة" : "اتضافت للمفضلة");
      });
    });
  }

  /* ------------------------------------------------------------- sticky buy bar */

  function initBuyBar() {
    const bar = $("[data-buybar]");
    const trigger = $(".nk-buy__actions [data-add]");
    if (!bar || !trigger || !("IntersectionObserver" in window)) return;

    new IntersectionObserver(
      ([entry]) => bar.classList.toggle("is-visible", !entry.isIntersecting && window.scrollY > 300),
      { threshold: 0 }
    ).observe(trigger);
  }

  /* ------------------------------------------------------------- listing */

  function initListing() {
    const grid = $("[data-grid]");
    if (!grid) return;
    const cards = () => $$("[data-product]", grid);

    const sortSelect = $("[data-sort]");
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        const mode = sortSelect.value;
        const sorted = cards().sort((a, b) => {
          if (mode === "price-asc") return Number(a.dataset.price) - Number(b.dataset.price);
          if (mode === "price-desc") return Number(b.dataset.price) - Number(a.dataset.price);
          if (mode === "rating") return Number(b.dataset.rating) - Number(a.dataset.rating);
          return a.dataset.order - b.dataset.order;
        });
        sorted.forEach((card) => grid.appendChild(card));
      });
    }

    const boxes = $$("[data-filter-cat]");
    if (boxes.length) {
      const apply = () => {
        const chosen = boxes.filter((b) => b.checked).map((b) => b.value);
        cards().forEach((card) => {
          const show = chosen.length === 0 || chosen.includes(card.dataset.cat);
          card.style.display = show ? "" : "none";
        });
      };
      boxes.forEach((box) => box.addEventListener("change", apply));
      apply();
    }
  }

  /* ------------------------------------------------------------- boot */

  function boot() {
    initDrawer();
    initHeader();
    initAddToCart();
    initCart();
    initGallery();
    initBuyBar();
    initListing();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
