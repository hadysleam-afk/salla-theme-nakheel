import { cartSeed, product, store } from "../data.mjs";
import { layout, icon, money, breadcrumb, esc, num } from "../ui.mjs";

const subtotal = cartSeed.reduce((sum, line) => sum + product(line.id).price * line.qty, 0);
const shipping = subtotal >= store.freeShippingFrom ? 0 : store.shippingFlat;

const miniLines = cartSeed
  .map((line) => {
    const p = product(line.id);
    return `<div class="nk-mini-line">
      <img src="${p.image}" alt="" width="52" height="52" loading="lazy" decoding="async">
      <span>
        <span class="nk-mini-line__name">${esc(p.name)}</span>
        <span class="nk-mini-line__qty">الكمية: ${num(line.qty)}</span>
      </span>
      <span class="nk-mini-line__price">${money(p.price * line.qty)}</span>
    </div>`;
  })
  .join("");

export const html = layout({
  title: "إتمام الطلب — متجر هادي سليم",
  description: "صفحة الدفع بخطوات وطرق شحن ودفع وملخص طلب — من معاينة تصميم ثيم دار نخيل.",
  active: "checkout.html",
  body: `
  <div class="nk-container">
    ${breadcrumb([{ label: "الرئيسية", href: "index.html" }, { label: "السلة", href: "cart.html" }, { label: "إتمام الطلب" }])}

    <ol class="nk-steps">
      <li class="nk-step is-done"><span class="nk-step__num">${icon("check", 13)}</span> السلة</li>
      <span class="nk-steps__sep"></span>
      <li class="nk-step is-active"><span class="nk-step__num">٢</span> البيانات والدفع</li>
      <span class="nk-steps__sep"></span>
      <li class="nk-step"><span class="nk-step__num">٣</span> تأكيد الطلب</li>
    </ol>

    <div class="nk-checkout">
      <form class="nk-panel" action="thanks.html" onsubmit="return false" data-checkout-form>
        <h2 class="nk-panel__title">بيانات التوصيل</h2>
        <div class="nk-form-grid">
          <label class="nk-field"><span class="nk-label">الاسم بالكامل</span><input class="nk-input" name="name" autocomplete="name" value="هادي سليم"></label>
          <label class="nk-field"><span class="nk-label">رقم الموبايل</span><input class="nk-input" name="phone" inputmode="tel" autocomplete="tel" placeholder="01X XXXX XXXX"></label>
          <label class="nk-field nk-field--full"><span class="nk-label">البريد الإلكتروني</span><input class="nk-input" name="email" type="email" autocomplete="email" placeholder="لإرسال الفاتورة"></label>
          <label class="nk-field"><span class="nk-label">المحافظة</span>
            <select class="nk-select" name="city">
              <option>القاهرة</option><option>الجيزة</option><option>الشرقية</option><option>الإسكندرية</option><option>الدقهلية</option>
            </select>
          </label>
          <label class="nk-field"><span class="nk-label">المدينة / الحي</span><input class="nk-input" name="area" value="مدينة نصر"></label>
          <label class="nk-field nk-field--full"><span class="nk-label">العنوان بالتفصيل</span><input class="nk-input" name="address" autocomplete="street-address" placeholder="الشارع، رقم العمارة، الدور، علامة مميزة"></label>
          <label class="nk-field nk-field--full"><span class="nk-label">ملاحظات للمندوب (اختياري)</span><textarea class="nk-textarea" name="notes" placeholder="مثال: الاتصال قبل الوصول"></textarea></label>
        </div>

        <h2 class="nk-panel__title" style="margin-block-start:8px">طريقة الشحن</h2>
        <label class="nk-choice">
          <input type="radio" name="shipping" checked>
          <span class="nk-choice__body"><span class="nk-choice__title">توصيل عادي</span><span class="nk-choice__note">٢-٤ أيام عمل</span></span>
          <span class="nk-choice__price">${shipping ? money(shipping) : "مجاني"}</span>
        </label>
        <label class="nk-choice">
          <input type="radio" name="shipping">
          <span class="nk-choice__body"><span class="nk-choice__title">توصيل سريع</span><span class="nk-choice__note">يوم عمل واحد للقاهرة والجيزة</span></span>
          <span class="nk-choice__price">${money(60)}</span>
        </label>

        <h2 class="nk-panel__title" style="margin-block-start:8px">طريقة الدفع</h2>
        <label class="nk-choice">
          <input type="radio" name="payment" checked>
          <span class="nk-choice__body"><span class="nk-choice__title">الدفع عند الاستلام</span><span class="nk-choice__note">تدفع للمندوب كاش أو بالكارت</span></span>
          <span class="nk-choice__price">${icon("box", 20)}</span>
        </label>
        <label class="nk-choice">
          <input type="radio" name="payment">
          <span class="nk-choice__body"><span class="nk-choice__title">بطاقة بنكية</span><span class="nk-choice__note">فيزا · ماستركارد · مدى — دفع آمن</span></span>
          <span class="nk-choice__price">${icon("card", 20)}</span>
        </label>

        <button class="nk-btn nk-btn--primary nk-btn--lg nk-btn--block" type="submit">تأكيد الطلب · ${money(subtotal + shipping)}</button>
        <p class="nk-hint" style="text-align:center">${icon("lock", 13)} بياناتك مش بتتخزن عندنا، والدفع بيتم على بوابة سلة.</p>
      </form>

      <aside class="nk-cart__aside">
        <div class="nk-summary">
          <h2 class="nk-summary__title">ملخص الطلب</h2>
          <div style="display:grid;gap:12px">${miniLines}</div>
          <div class="nk-summary__row" style="border-block-start:1px solid var(--nk-line);padding-block-start:12px"><span>الإجمالي الفرعي</span><span>${money(subtotal)}</span></div>
          <div class="nk-summary__row nk-summary__row--free"><span>الشحن</span><span>${shipping ? money(shipping) : "مجاني"}</span></div>
          <div class="nk-summary__row"><span>ضريبة القيمة المضافة</span><span>مشمولة</span></div>
          <div class="nk-summary__total"><span>الإجمالي</span><span>${money(subtotal + shipping)}</span></div>
          <a class="nk-link-arrow" href="cart.html" style="justify-content:center">${icon("arrow", 14)} تعديل السلة</a>
        </div>
      </aside>
    </div>
  </div>`,
});
