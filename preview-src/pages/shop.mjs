import { products, categories } from "../data.mjs";
import { layout, icon, productCard, breadcrumb, esc, num } from "../ui.mjs";

const filters = `
  <aside class="nk-filters" aria-label="فلترة النتائج">
    <details class="nk-filter" open>
      <summary class="nk-filter__head">القسم ${icon("chevron", 16)}</summary>
      <div class="nk-filter__body">
        ${categories
          .map(
            (c) => `<label class="nk-check"><input type="checkbox" data-filter-cat value="${esc(c.name)}"><span>${esc(c.name)}</span></label>`
          )
          .join("")}
      </div>
    </details>

    <details class="nk-filter" open>
      <summary class="nk-filter__head">السعر ${icon("chevron", 16)}</summary>
      <div class="nk-filter__body">
        <div class="nk-filter__price">
          <input class="nk-input" type="number" inputmode="numeric" placeholder="من" aria-label="السعر من">
          <span class="nk-muted">—</span>
          <input class="nk-input" type="number" inputmode="numeric" placeholder="لـ" aria-label="السعر إلى">
        </div>
        <button class="nk-btn nk-btn--soft nk-btn--sm nk-btn--block" type="button">تطبيق السعر</button>
      </div>
    </details>

    <details class="nk-filter" open>
      <summary class="nk-filter__head">التقييم ${icon("chevron", 16)}</summary>
      <div class="nk-filter__body">
        <label class="nk-check"><input type="checkbox"><span>٤ نجوم وأعلى</span></label>
        <label class="nk-check"><input type="checkbox"><span>٣ نجوم وأعلى</span></label>
      </div>
    </details>

    <details class="nk-filter" open>
      <summary class="nk-filter__head">التوفر ${icon("chevron", 16)}</summary>
      <div class="nk-filter__body">
        <label class="nk-check"><input type="checkbox" checked><span>المتوفر فقط</span></label>
        <label class="nk-check"><input type="checkbox"><span>عليه خصم</span></label>
      </div>
    </details>
  </aside>`;

export const html = layout({
  title: "المطبخ — متجر هادي سليم",
  description: "صفحة تصنيف بفلترة وترتيب وشبكة منتجات، من معاينة تصميم ثيم دار نخيل.",
  active: "shop.html",
  body: `
  <div class="nk-container">
    ${breadcrumb([{ label: "الرئيسية", href: "index.html" }, { label: "المتجر", href: "shop.html" }, { label: "المطبخ" }])}

    <div class="nk-shop">
      <div class="nk-shop__mobile-bar">
        <button class="nk-btn nk-btn--ghost nk-btn--sm" type="button" style="flex:1">${icon("filter", 16)} فلترة</button>
        <button class="nk-btn nk-btn--ghost nk-btn--sm" type="button" style="flex:1">${icon("chevron", 16)} ترتيب</button>
      </div>

      ${filters}

      <div>
        <div class="nk-shop__head">
          <div>
            <h1 class="nk-shop__title">المطبخ</h1>
            <p class="nk-shop__count">${num(products.length)} منتج · أسعار من ${num(175)} لـ ${num(1100)} ج.م</p>
          </div>
          <div class="nk-toolbar">
            <span class="nk-toolbar__label">ترتيب</span>
            <select class="nk-select" data-sort aria-label="ترتيب المنتجات">
              <option value="suggested">الأكثر صلة</option>
              <option value="price-asc">السعر: من الأقل للأعلى</option>
              <option value="price-desc">السعر: من الأعلى للأقل</option>
              <option value="rating">الأعلى تقييمًا</option>
            </select>
          </div>
        </div>

        <div class="nk-shop__active">
          <span class="nk-chip">المتوفر فقط <button type="button" aria-label="إزالة الفلتر">${icon("x", 12)}</button></span>
          <span class="nk-chip">شحن مجاني <button type="button" aria-label="إزالة الفلتر">${icon("x", 12)}</button></span>
        </div>

        <div class="nk-grid" data-grid>
          ${products.map(productCard).join("")}
        </div>

        <nav class="nk-pagination" aria-label="تصفح الصفحات">
          <span aria-current="page">١</span>
          <a href="shop.html">٢</a>
          <a href="shop.html">٣</a>
          <a href="shop.html" aria-label="الصفحة التالية">${icon("arrow", 16)}</a>
        </nav>
      </div>
    </div>
  </div>`,
});
