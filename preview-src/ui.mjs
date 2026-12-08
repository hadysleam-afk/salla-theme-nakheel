/**
 * Preview UI kit — the markup the preview pages are assembled from.
 *
 * Every block here mirrors the theme's own Twig component of the same name
 * (header.twig, footer.twig, product card, section head), so what the preview
 * shows is the design the theme renders, not a second design that happens to
 * look similar.
 */
import { store, nav } from "./data.mjs";

/* --------------------------------------------------------------- helpers */

const AR = new Intl.NumberFormat("ar-EG", { maximumFractionDigits: 0 });

export const money = (value) => `${AR.format(Math.round(value))} ج.م`;
export const num = (value) => AR.format(value);
export const pct = (value, total) => Math.round((value / total) * 100);

export const esc = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* --------------------------------------------------------------- icons */

const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5" stroke-linecap="round"/>',
  user: '<circle cx="12" cy="8.5" r="3.6"/><path d="M4.5 20c1.3-3.6 4-5.4 7.5-5.4s6.2 1.8 7.5 5.4" stroke-linecap="round"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 8.2a4.1 4.1 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20Z" stroke-linejoin="round"/>',
  cart: '<path d="M6 6h15l-1.6 9H7.4L6 6Z" stroke-linejoin="round"/><path d="M6 6 5.2 3H2.5" stroke-linecap="round"/><circle cx="9" cy="19" r="1.6"/><circle cx="17.5" cy="19" r="1.6"/>',
  chevron: '<path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/>',
  arrow: '<path d="M14 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"/>',
  check: '<path d="M4 12.5 9.5 18 20 6.5" stroke-linecap="round" stroke-linejoin="round"/>',
  truck: '<path d="M2 7h11v9H2z" stroke-linejoin="round"/><path d="M13 10h4l3 3v3h-7z" stroke-linejoin="round"/><circle cx="6" cy="18" r="1.7"/><circle cx="17" cy="18" r="1.7"/>',
  refresh: '<path d="M4 9a8 8 0 1 1 2.3 5.6" stroke-linecap="round"/><path d="M4 4v5h5" stroke-linecap="round" stroke-linejoin="round"/>',
  shield: '<path d="M12 3l7 2.6v5.9c0 4.3-2.9 7.6-7 9.5-4.1-1.9-7-5.2-7-9.5V5.6z" stroke-linejoin="round"/><path d="M9 12.2 11.2 14.5 15.5 10" stroke-linecap="round" stroke-linejoin="round"/>',
  chat: '<path d="M20.5 12a8.5 8.5 0 0 1-12.4 7.6L3.5 21l1.4-4.6A8.5 8.5 0 1 1 20.5 12Z" stroke-linejoin="round"/><path d="M8.8 11.6h6.4M8.8 14.6h4" stroke-linecap="round"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4" stroke-linecap="round"/>',
  zoom: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4M11 8.6v4.8M8.6 11h4.8" stroke-linecap="round"/>',
  plus: '<path d="M12 5v14M5 12h14" stroke-linecap="round"/>',
  minus: '<path d="M5 12h14" stroke-linecap="round"/>',
  x: '<path d="M6 6l12 12M18 6 6 18" stroke-linecap="round"/>',
  lock: '<rect x="4.5" y="10" width="15" height="10" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke-linecap="round"/>',
  card: '<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19" stroke-linecap="round"/>',
  box: '<path d="m12 3 8 4.2v9.6L12 21l-8-4.2V7.2z" stroke-linejoin="round"/><path d="m4.4 7.4 7.6 4 7.6-4M12 21v-9.6" stroke-linejoin="round"/>',
  leaf: '<path d="M20 4c-8 0-14 3.6-14 10a6 6 0 0 0 6 6c6.4 0 8-7 8-16Z" stroke-linejoin="round"/><path d="M6.5 17.5C9 13 12.5 10.5 17 9" stroke-linecap="round"/>',
  sparkle: '<path d="M12 3.5 13.7 9l5.3 1.7-5.3 1.8L12 18l-1.7-5.5L5 10.7 10.3 9z" stroke-linejoin="round"/>',
  phone: '<path d="M6.5 3.5h3l1.4 3.6-2 1.4a10 10 0 0 0 5.6 5.6l1.4-2 3.6 1.4v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" stroke-linejoin="round"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7 8 6 8-6" stroke-linecap="round" stroke-linejoin="round"/>',
  pin: '<path d="M12 21s6.5-5.4 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 15.6 12 21 12 21Z" stroke-linejoin="round"/><circle cx="12" cy="10.5" r="2.4"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.2M12 7.8v.4" stroke-linecap="round"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M16.8 7.4h.01" stroke-linecap="round"/>',
  whatsapp: '<path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.8Z" stroke-linejoin="round"/><path d="M9 9.4c0 3 2.2 5.2 5.2 5.2l.9-1.3-1.8-1-.8.8a4.6 4.6 0 0 1-2-2l.8-.8-1-1.8z" stroke-linejoin="round"/>',
  facebook: '<path d="M14.5 8.5h2V5.5h-2a4 4 0 0 0-4 4v2h-2v3h2v6h3v-6h2.2l.6-3h-2.8v-2a1 1 0 0 1 1-1Z" stroke-linejoin="round"/>',
  github: '<path d="M9.2 20v-2.4c-2.9.5-3.6-1.3-3.6-1.3-.4-1-.9-1.3-.9-1.3-.8-.5 0-.5 0-.5.9.1 1.4 1 1.4 1 .8 1.4 2.2 1 2.8.8 0-.6.3-1 .6-1.3-2.2-.3-4.5-1.1-4.5-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.4.1-2.8 0 0 .9-.3 2.9 1.1a9.6 9.6 0 0 1 5.2 0c2-1.4 2.9-1.1 2.9-1.1.5 1.4.2 2.5.1 2.8.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.5 5 .3.3.6.9.6 1.9V20" stroke-linejoin="round"/><path d="M9.2 20c-2.6.7-3.2-1.2-3.2-1.2" stroke-linecap="round"/>',
  youtube: '<rect x="2.6" y="6" width="18.8" height="12" rx="3.6" stroke-linejoin="round"/><path d="m10.6 9.6 4.6 2.4-4.6 2.4z" stroke-linejoin="round"/>',
  clock: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.6V12l3.1 1.9" stroke-linecap="round"/>',
};

export const icon = (name, size = 18, extra = "") =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true" ${extra}>${ICONS[name] ?? ""}</svg>`;

/* --------------------------------------------------------------- atoms */

export const stars = (rating, reviews) => {
  const p = Math.round((rating / 5) * 100);
  return `<span class="nk-rating"><span class="nk-stars" data-pct="${p}" role="img" aria-label="التقييم ${num(rating)} من ٥"></span><span class="nk-num">${num(rating)}</span> <span class="nk-faint">(${num(reviews)})</span></span>`;
};

export const price = (p, cls = "") => {
  const was = p.was ? `<span class="nk-price__was">${money(p.was)}</span>` : "";
  return `<span class="nk-price ${cls}"><span class="nk-price__now">${money(p.price)}</span>${was}</span>`;
};

export const badge = (b) =>
  b ? `<span class="nk-badge ${b.kind ? `nk-badge--${b.kind}` : ""}">${esc(b.text)}</span>` : "";

export const sectionHead = ({ eyebrow, title, subtitle, link }) => `
  <header class="nk-section-head">
    <div>
      ${eyebrow ? `<span class="nk-eyebrow">${esc(eyebrow)}</span>` : ""}
      <h2 class="nk-section-head__title">${title}</h2>
      ${subtitle ? `<p class="nk-section-head__subtitle">${esc(subtitle)}</p>` : ""}
    </div>
    ${link ? `<a class="nk-link-arrow" href="${link.href}">${esc(link.label)}${icon("arrow", 16)}</a>` : ""}
  </header>`;

export const breadcrumb = (items) => `
  <nav class="nk-breadcrumb" aria-label="مسار التنقل">
    <ol>
      ${items
        .map((item, i) =>
          i === items.length - 1
            ? `<li><span aria-current="page">${esc(item.label)}</span></li>`
            : `<li><a href="${item.href}">${esc(item.label)}</a></li>`
        )
        .join("")}
    </ol>
  </nav>`;

export const productCard = (p, index = 0) => `
  <article class="nk-card" data-product="${p.id}" data-cat="${esc(p.category)}" data-price="${p.price}" data-rating="${p.rating}" data-order="${index}">
    <a class="nk-card__media" href="product.html" aria-label="${esc(p.name)}">
      <img src="${p.image}" alt="${esc(p.name)}" width="800" height="800" loading="lazy" decoding="async">
      <span class="nk-card__badges">${badge(p.badge)}</span>
    </a>
    <button class="nk-card__wish" type="button" aria-pressed="false" aria-label="أضف للمفضلة">${icon("heart", 18)}</button>
    <div class="nk-card__body">
      <span class="nk-card__cat">${esc(p.category)}</span>
      <a class="nk-card__name" href="product.html">${esc(p.name)}</a>
      <div class="nk-card__meta">
        ${stars(p.rating, p.reviews)}
        ${price(p)}
      </div>
      <button class="nk-btn nk-btn--ghost nk-btn--sm nk-card__add" type="button" data-add="${p.id}">
        ${icon("cart", 16)} أضف للسلة
      </button>
    </div>
  </article>`;

/* --------------------------------------------------------------- chrome */

const previewPages = [
  ["index.html", "الرئيسية"],
  ["shop.html", "المتجر"],
  ["product.html", "صفحة منتج"],
  ["cart.html", "السلة"],
  ["checkout.html", "الدفع"],
  ["thanks.html", "تأكيد الطلب"],
];

const previewBar = (active) => `
  <div class="nk-preview-bar">
    <div class="nk-container nk-preview-bar__inner">
      <span class="nk-preview-bar__label"><span class="nk-dot-live"></span> معاينة تصميم</span>
      <nav class="nk-preview-bar__nav" aria-label="صفحات المعاينة">
        ${previewPages
          .map(([href, label]) => `<a href="${href}" ${href === active ? 'aria-current="page"' : ""}>${label}</a>`)
          .join("")}
      </nav>
      <span class="nk-preview-bar__theme">ثيم ${esc(store.themeName)} · متجر سلة</span>
    </div>
  </div>`;

const topbar = `
  <div class="nk-topbar">
    <div class="nk-container nk-topbar__inner">
      <div class="nk-topbar__group">
        <span class="nk-topbar__text">${icon("truck", 15)} شحن مجاني للطلبات فوق ${money(store.freeShippingFrom)}</span>
      </div>
      <div class="nk-topbar__group nk-topbar__group--secondary">
        <a class="nk-topbar__link" href="shop.html">تتبع طلبك</a>
        <a class="nk-topbar__link" href="shop.html">عربي · EGP</a>
      </div>
    </div>
  </div>`;

const header = (active) => `
  <header class="nk-header" data-nk-header>
    <div class="nk-container nk-header__inner">
      <button class="nk-header__burger" type="button" data-nk-menu-toggle aria-label="القائمة" aria-expanded="false">
        <span class="nk-burger"></span>
      </button>

      <a href="index.html" class="nk-header__logo">
        <span class="nk-header__mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 21V9"/><path d="M12 9c0-3 2-5 5-5 0 3-2 5-5 5Z"/><path d="M12 12c0-2.6-1.8-4.5-4.5-4.5 0 2.7 1.8 4.5 4.5 4.5Z"/><path d="M8 21h8"/>
          </svg>
        </span>
        <span class="nk-header__logo-text">${esc(store.name)}</span>
      </a>

      <div class="nk-search" role="search">
        <span class="nk-search__icon">${icon("search", 18)}</span>
        <input class="nk-search__input" type="search" placeholder="ابحث عن منتج، قسم، أو ماركة" aria-label="ابحث في المتجر">
        <button class="nk-search__submit" type="button">بحث</button>
      </div>

      <div class="nk-header__actions">
        <a class="nk-header__action nk-header__action--account" href="cart.html">
          ${icon("user", 22)}<span class="nk-header__action-label">حسابي</span>
        </a>
        <button class="nk-header__action" type="button" aria-label="المفضلة">
          ${icon("heart", 22)}<span class="nk-header__action-label">المفضلة</span>
        </button>
        <a class="nk-header__action" href="cart.html" aria-label="السلة">
          ${icon("cart", 22)}<span class="nk-header__action-label">السلة</span>
          <span class="nk-cart-count" data-cart-count>4</span>
        </a>
      </div>
    </div>

    <div class="nk-navbar">
      <div class="nk-container">
        <nav class="nk-navbar__list" aria-label="أقسام المتجر">
          ${nav
            .map(
              (item) =>
                `<a href="${item.href}" class="${item.sale ? "is-sale" : ""}" ${active === item.label ? 'aria-current="page"' : ""}>${esc(item.label)}</a>`
            )
            .join("")}
        </nav>
      </div>
    </div>
  </header>

  <div class="nk-drawer" data-nk-drawer aria-hidden="true">
    <div class="nk-drawer__panel">
      <div class="nk-drawer__head">
        <span class="nk-drawer__title">${esc(store.name)}</span>
        <button class="nk-icon-btn" type="button" data-nk-menu-close aria-label="إغلاق">${icon("x", 18)}</button>
      </div>
      ${nav.map((item) => `<a class="nk-drawer__link" href="${item.href}">${esc(item.label)}${icon("arrow", 16)}</a>`).join("")}
      <div class="nk-drawer__foot">
        <a href="cart.html">حسابي · طلباتي</a>
        <a href="cart.html">المفضلة</a>
        ${store.whatsapp ? `<a href="${store.whatsapp}">دعم على واتساب</a>` : ""}
      </div>
    </div>
    <div class="nk-drawer__scrim" data-nk-menu-close></div>
  </div>`;

const footer = () => `
  <footer class="nk-footer">
    <div class="nk-container nk-footer__grid">
      <div>
        <p class="nk-footer__name">
          <span class="nk-header__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 21V9"/><path d="M12 9c0-3 2-5 5-5 0 3-2 5-5 5Z"/><path d="M12 12c0-2.6-1.8-4.5-4.5-4.5 0 2.7 1.8 4.5 4.5 4.5Z"/><path d="M8 21h8"/>
            </svg>
          </span>
          ${esc(store.name)}
        </p>
        <p class="nk-footer__desc">${esc(store.tagline)}</p>
        <div class="nk-footer__social">
          ${store.socials.map((s) => `<a href="${s.href}" aria-label="${esc(s.label)}" target="_blank" rel="noopener noreferrer">${icon(s.icon, 18)}</a>`).join("")}
        </div>
      </div>

      <div>
        <h2 class="nk-footer__title">روابط سريعة</h2>
        <ul class="nk-footer__list">
          <li><a href="shop.html">كل المنتجات</a></li>
          <li><a href="shop.html">عن المتجر</a></li>
          <li><a href="shop.html">سياسة الاستبدال</a></li>
          <li><a href="shop.html">الشحن والتوصيل</a></li>
          <li><a href="shop.html">الأسئلة الشائعة</a></li>
        </ul>
      </div>

      <div class="nk-footer__contact">
        <span class="nk-footer__eyebrow">تواصل معنا</span>
        <p class="nk-footer__lead">${esc(store.contactLead)}</p>
        <a class="nk-footer__cta" href="mailto:${store.email}">${icon("mail", 17)} تواصل معنا</a>
        <a class="nk-footer__mail" href="mailto:${store.email}">${store.email}</a>
        <p class="nk-footer__reply">${icon("clock", 15)} ${esc(store.replyTime)}</p>
        <p class="nk-footer__place">${icon("pin", 15)} القاهرة · شحن لكل المحافظات</p>
      </div>

      <div>
        <h2 class="nk-footer__title">الدفع والتوصيل</h2>
        <div class="nk-paylist">
          <span class="nk-pay">مدى</span>
          <span class="nk-pay">فيزا</span>
          <span class="nk-pay">ماستركارد</span>
          <span class="nk-pay">الدفع عند الاستلام</span>
        </div>
        ${store.taxNumber ? `<p class="nk-footer__tax">الرقم الضريبي: ${store.taxNumber}</p>` : ""}
        <p class="nk-footer__tax">جميع الأسعار تشمل ضريبة القيمة المضافة</p>
      </div>
    </div>

    <div class="nk-footer__bar">
      <div class="nk-container nk-footer__bar-inner">
        <span>${esc(store.name)} © ٢٠٢٦</span>
        <span class="nk-footer__credit">${icon("sparkle", 13)} <strong>${esc(store.credit)}</strong></span>
      </div>
    </div>
  </footer>`;

/* --------------------------------------------------------------- contact */

export const contactSection = () => `
  <section class="nk-container nk-contact" aria-labelledby="nk-contact-title">
    <div class="nk-contact__card">
      <div class="nk-contact__intro">
        <span class="nk-eyebrow nk-eyebrow--onDark">تواصل معنا</span>
        <h2 class="nk-contact__title" id="nk-contact-title">عندك سؤال قبل ما تطلب؟</h2>
        <p class="nk-contact__text">${esc(store.contactLead)}</p>
        <p class="nk-contact__reply">${icon("clock", 16)} ${esc(store.replyTime)}</p>
      </div>
      <div class="nk-contact__side">
        <a class="nk-btn nk-btn--light nk-btn--lg nk-contact__cta" href="mailto:${store.email}">${icon("mail", 18)} تواصل معنا</a>
        <a class="nk-contact__mail" href="mailto:${store.email}">${store.email}</a>
        <div class="nk-contact__socials">
          ${store.socials
            .map(
              (s) =>
                `<a href="${s.href}" aria-label="${esc(s.label)}" target="_blank" rel="noopener noreferrer">${icon(s.icon, 19)}<span>${esc(s.label)}</span></a>`
            )
            .join("")}
        </div>
      </div>
    </div>
  </section>`;

/* --------------------------------------------------------------- layout */

export const layout = ({ title, description, active, body, bodyClass = "", extraHead = "" }) => `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#14523f">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="preload" href="fonts/plex-arabic-arabic-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="fonts/plex-arabic-arabic-700.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="app.css">
  ${extraHead}
</head>
<body class="nk-body ${bodyClass}">
  <a class="nk-skip-link" href="#main">تخطَّ إلى المحتوى</a>
  ${previewBar(active)}
  ${topbar}
  ${header(active)}
  <main id="main" class="nk-main">
    ${body}
  </main>
  ${footer()}
  <div class="nk-toast" data-toast role="status" aria-live="polite">${icon("check", 18)}<span data-toast-text>تمت الإضافة للسلة</span></div>
  <script defer src="preview.js"></script>
</body>
</html>
`;
