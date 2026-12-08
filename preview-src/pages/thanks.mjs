import { cartSeed, product, store } from "../data.mjs";
import { layout, icon, money, esc, num } from "../ui.mjs";

const subtotal = cartSeed.reduce((sum, line) => sum + product(line.id).price * line.qty, 0);

const steps = [
  ["تم استلام الطلب", "النهاردة · ٢:١٤ م", true],
  ["قيد التجهيز", "خلال ٢٤ ساعة", false],
  ["مع الشحن", "متوقع ١١-١٣ ديسمبر", false],
  ["تم التسليم", "العنوان: مدينة نصر، القاهرة", false],
];

export const html = layout({
  title: "تم استلام طلبك — متجر هادي سليم",
  description: "صفحة تأكيد الطلب: رقم الطلب، حالة التوصيل، وملخص — من معاينة تصميم ثيم دار نخيل.",
  active: "thanks.html",
  body: `
  <div class="nk-container">
    <div class="nk-thanks">
      <span class="nk-thanks__icon">${icon("check", 34)}</span>
      <h1 class="nk-thanks__title">تم استلام طلبك، شكرًا يا هادي</h1>
      <p class="nk-thanks__text">وصلك إيميل بالتأكيد. بنجهز الطلب خلال ٢٤ ساعة، وهنكلمك على الموبايل قبل الشحن.</p>
      <p class="nk-thanks__order">${icon("box", 16)} رقم الطلب <strong>NK-٢٠٢٦-٠٤٨٢</strong></p>
    </div>

    <div class="nk-thanks__grid">
      <div class="nk-panel">
        <h2 class="nk-panel__title">حالة الطلب</h2>
        <ol class="nk-timeline">
          ${steps
            .map(
              ([title, note, done]) => `<li class="nk-timeline__item ${done ? "is-done" : ""}">
                <span class="nk-timeline__dot"></span>
                <span><span class="nk-timeline__title">${esc(title)}</span><span class="nk-timeline__note">${esc(note)}</span></span>
              </li>`
            )
            .join("")}
        </ol>
        <div class="nk-summary__row" style="border-block-start:1px solid var(--nk-line);padding-block-start:14px">
          <span>${icon("truck", 15)} التوصيل المتوقع</span><span>١١ — ١٣ ديسمبر</span>
        </div>
      </div>

      <aside class="nk-cart__aside">
        <div class="nk-summary">
          <h2 class="nk-summary__title">ملخص الطلب</h2>
          <div style="display:grid;gap:12px">
            ${cartSeed
              .map((line) => {
                const p = product(line.id);
                return `<div class="nk-mini-line">
                  <img src="${p.image}" alt="" width="52" height="52" loading="lazy" decoding="async">
                  <span><span class="nk-mini-line__name">${esc(p.name)}</span><span class="nk-mini-line__qty">الكمية: ${num(line.qty)}</span></span>
                  <span class="nk-mini-line__price">${money(p.price * line.qty)}</span>
                </div>`;
              })
              .join("")}
          </div>
          <div class="nk-summary__row" style="border-block-start:1px solid var(--nk-line);padding-block-start:12px"><span>الإجمالي الفرعي</span><span>${money(subtotal)}</span></div>
          <div class="nk-summary__row nk-summary__row--free"><span>الشحن</span><span>مجاني</span></div>
          <div class="nk-summary__total"><span>المدفوع</span><span>${money(subtotal)}</span></div>
          <p class="nk-summary__note">${icon("card", 14)} الدفع عند الاستلام</p>
          <a class="nk-btn nk-btn--ghost nk-btn--block" href="shop.html">تابع الطلب</a>
          <a class="nk-btn nk-btn--primary nk-btn--block" href="index.html">كمّل تسوّق ${icon("arrow", 16)}</a>
        </div>
      </aside>
    </div>

    <p class="nk-preview-note">
      ${icon("info", 15)}
      <span>في المتجر الحقيقي الصفحة دي بتتبني بمكوّنات سلة (ترويسة الشكر، طريقة الدفع، الشحنات) — والثيم بيلبسها الشكل بس.</span>
    </p>
  </div>`,
});
