import { cartSeed, product, store } from "../data.mjs";
import { layout, icon, money, breadcrumb, esc, num } from "../ui.mjs";

const rows = cartSeed
  .map((line) => {
    const p = product(line.id);
    return `<div class="nk-cart__row" data-cart-row data-id="${p.id}" data-price="${p.price}">
      <a class="nk-cart__thumb" href="product.html">
        <img src="${p.image}" alt="${esc(p.name)}" width="92" height="92" loading="lazy" decoding="async">
      </a>
      <div class="nk-cart__info">
        <a class="nk-cart__name" href="product.html">${esc(p.name)}</a>
        <span class="nk-cart__variant">${esc(p.variants.label)}: ${esc(line.variant)}</span>
        <span class="nk-cart__unit">${money(p.price)} للقطعة</span>
      </div>
      <div class="nk-qty nk-qty--sm" data-qty>
        <button type="button" data-qty-minus aria-label="تقليل الكمية">${icon("minus", 14)}</button>
        <input type="number" value="${line.qty}" min="1" max="99" aria-label="كمية ${esc(p.name)}" data-qty-input>
        <button type="button" data-qty-plus aria-label="زيادة الكمية">${icon("plus", 14)}</button>
      </div>
      <span class="nk-cart__total" data-line-total>${money(p.price * line.qty)}</span>
      <button class="nk-cart__remove" type="button" data-remove aria-label="حذف ${esc(p.name)}">${icon("x", 15)}</button>
    </div>`;
  })
  .join("");

const subtotal = cartSeed.reduce((sum, line) => sum + product(line.id).price * line.qty, 0);
const items = cartSeed.reduce((sum, line) => sum + line.qty, 0);

export const html = layout({
  title: "سلة التسوق — متجر هادي سليم",
  description: "صفحة السلة: كميات، ملخص الطلب، ومؤشر الشحن المجاني — من معاينة تصميم ثيم دار نخيل.",
  active: "cart.html",
  body: `
  <div class="nk-container">
    ${breadcrumb([{ label: "الرئيسية", href: "index.html" }, { label: "سلة التسوق" }])}
    <h1 class="nk-page-title">سلة التسوق <span class="nk-faint" data-cart-title-count>(${num(items)} قطع)</span></h1>

    <div class="nk-cart">
      <div>
        <div class="nk-cart__panel">
          <div class="nk-ship-meter" data-ship-meter>
            <p class="nk-ship-meter__text">${icon("truck", 16)} <span data-ship-text>فاضل ${money(store.freeShippingFrom - subtotal)} وتوصيلك يبقى مجاني</span></p>
            <div class="nk-ship-meter__bar"><div class="nk-ship-meter__fill" data-ship-fill style="width:${Math.min(100, Math.round((subtotal / store.freeShippingFrom) * 100))}%"></div></div>
          </div>

          <div class="nk-cart__panel-head">
            <span data-cart-items>${num(items)} قطع في سلتك</span>
            <button class="nk-btn nk-btn--ghost nk-btn--sm" type="button" data-empty-demo>شوف حالة السلة الفاضية</button>
          </div>

          <div data-cart-rows>${rows}</div>

          <div class="nk-empty" data-cart-empty hidden style="margin:16px">
            <span class="nk-empty__icon">${icon("cart", 26)}</span>
            <p class="nk-empty__title">سلتك فاضية</p>
            <p>لسه مضفتش حاجة. ابدأ من الأكثر طلبًا، أو اتفرج على القسم اللي بتحبه.</p>
            <a class="nk-btn nk-btn--primary" href="shop.html">كمّل تسوّق ${icon("arrow", 16)}</a>
          </div>
        </div>

        <div class="nk-preview-note">
          ${icon("info", 15)}
          <span>الكميات والحذف والإجمالي بيتحسبوا هنا للعرض بس. في متجر سلة الحقيقي، السلة والضريبة والعروض والكوبونات بتتحسب على السيرفر بمكوّنات المنصة، والثيم بيلبسها الشكل.</span>
        </div>
      </div>

      <aside class="nk-cart__aside" data-cart-aside>
        <div class="nk-summary">
          <h2 class="nk-summary__title">ملخص الطلب</h2>

          <div class="nk-summary__row"><span>الإجمالي الفرعي</span><span data-subtotal>${money(subtotal)}</span></div>
          <div class="nk-summary__row nk-summary__row--free" data-ship-row><span>الشحن</span><span data-shipping>مجاني</span></div>
          <div class="nk-summary__row"><span>ضريبة القيمة المضافة</span><span>مشمولة في السعر</span></div>

          <div class="nk-coupon">
            <input class="nk-input" type="text" placeholder="كود الخصم" aria-label="كود الخصم">
            <button class="nk-btn nk-btn--ghost" type="button">تطبيق</button>
          </div>

          <div class="nk-summary__total"><span>الإجمالي</span><span data-total>${money(subtotal)}</span></div>

          <a class="nk-btn nk-btn--primary nk-btn--block nk-btn--lg" href="checkout.html">إتمام الطلب ${icon("arrow", 18)}</a>
          <p class="nk-summary__note">${icon("lock", 14)} دفع آمن · تقدر ترجع في ١٤ يوم</p>
          <a class="nk-link-arrow" href="shop.html" style="justify-content:center">${icon("arrow", 14)} كمّل تسوّق</a>
        </div>
      </aside>
    </div>
  </div>`,
});
