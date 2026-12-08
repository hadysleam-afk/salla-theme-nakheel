import { product, products } from "../data.mjs";
import { layout, icon, stars, money, badge, productCard, breadcrumb, sectionHead, esc, num } from "../ui.mjs";

const p = product("cups");
const related = products.filter((item) => item.id !== p.id).slice(0, 4);
const discount = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;

export const html = layout({
  title: `${p.name} — متجر هادي سليم`,
  description: `${p.short} — صفحة منتج من معاينة تصميم ثيم دار نخيل.`,
  active: "product.html",
  bodyClass: "nk-has-buybar",
  body: `
  <div class="nk-container">
    ${breadcrumb([
      { label: "الرئيسية", href: "index.html" },
      { label: "المطبخ", href: "shop.html" },
      { label: "فناجين وشاي", href: "shop.html" },
      { label: p.name },
    ])}

    <div class="nk-product">
      <div class="nk-gallery">
        <figure class="nk-gallery__main">
          <img src="${p.gallery[0]}" alt="${esc(p.name)}" width="800" height="800" fetchpriority="high" decoding="async" data-gallery-main>
          <span class="nk-card__badges">${badge(p.badge)}${p.was ? `<span class="nk-badge nk-badge--gold">وفّر ${money(p.was - p.price)}</span>` : ""}</span>
          <button class="nk-gallery__zoom" type="button">${icon("zoom", 15)} قرّب الصورة</button>
        </figure>
        <div class="nk-gallery__thumbs">
          ${p.gallery
            .map(
              (src, i) => `<button class="nk-gallery__thumb" type="button" data-gallery-thumb="${src}" aria-current="${i === 0}">
                <img src="${src}" alt="صورة ${i + 1} من ${p.name}" width="200" height="200" loading="lazy" decoding="async">
              </button>`
            )
            .join("")}
        </div>
      </div>

      <div class="nk-buy">
        <div class="nk-buy__top">
          <span class="nk-badge">${esc(p.category)}</span>
          <span class="nk-buy__stock"><span class="nk-dot"></span> متوفر · ${num(p.stock)} قطعة</span>
        </div>

        <h1 class="nk-buy__title">${esc(p.name)}</h1>

        <div class="nk-buy__meta">
          ${stars(p.rating, p.reviews)}
          <span>كود المنتج: NK-1042</span>
          <span>بيتباع: ٤٨ مرة الشهر ده</span>
        </div>

        <div class="nk-buy__price">
          <span class="nk-price nk-price--accent"><span class="nk-price__now">${money(p.price)}</span>${p.was ? `<span class="nk-price__was">${money(p.was)}</span>` : ""}</span>
          ${discount ? `<span class="nk-badge nk-badge--danger">خصم ${discount}٪</span>` : ""}
          <span class="nk-faint">السعر شامل الضريبة</span>
        </div>

        <p class="nk-buy__desc">${esc(p.short)}</p>

        <div class="nk-variants">
          <div>
            <span class="nk-variant__label">${esc(p.variants.label)}: <span class="nk-muted" data-variant-label>${esc(p.variants.options[0])}</span></span>
            <div class="nk-swatches">
              ${p.variants.options
                .map(
                  (opt, i) =>
                    `<button class="nk-swatch" type="button" aria-pressed="${i === 0}" data-variant="${esc(opt)}">${
                      p.id === "cups" ? `<span class="nk-swatch__dot" style="background:${["#e3d3bd", "#5d6f52", "#f3f0e9"][i]}"></span>` : ""
                    }${esc(opt)}</button>`
                )
                .join("")}
            </div>
          </div>

          <div>
            <span class="nk-variant__label">الكمية</span>
            <div class="nk-qty" data-qty>
              <button type="button" data-qty-minus aria-label="تقليل الكمية">${icon("minus", 16)}</button>
              <input type="number" value="1" min="1" max="${p.stock}" aria-label="الكمية" data-qty-input>
              <button type="button" data-qty-plus aria-label="زيادة الكمية">${icon("plus", 16)}</button>
            </div>
          </div>
        </div>

        <div class="nk-buy__actions">
          <button class="nk-btn nk-btn--primary nk-btn--lg" type="button" data-add="${p.id}">${icon("cart", 18)} أضف للسلة</button>
          <button class="nk-icon-btn" type="button" aria-label="أضف للمفضلة" data-wish>${icon("heart", 20)}</button>
        </div>

        <div class="nk-perks">
          <p class="nk-perk">${icon("truck", 17)} <span><strong>يوصل ${"٢-٤ أيام"}</strong> — شحن مجاني فوق ${money(500)}</span></p>
          <p class="nk-perk">${icon("shield", 17)} <span><strong>دفع عند الاستلام</strong> متاح لكل المحافظات</span></p>
          <p class="nk-perk">${icon("refresh", 17)} <span><strong>استرجاع ١٤ يوم</strong> لو مش عاجبك، من غير أسئلة</span></p>
        </div>

        <div class="nk-acc">
          <details class="nk-acc__item" open>
            <summary class="nk-acc__head">المواصفات ${icon("chevron", 16)}</summary>
            <div class="nk-acc__body">
              <ul>
                ${p.specs.map(([k, v]) => `<li><span>${esc(k)}</span><span>${esc(v)}</span></li>`).join("")}
              </ul>
            </div>
          </details>
          <details class="nk-acc__item">
            <summary class="nk-acc__head">الشحن والتوصيل ${icon("chevron", 16)}</summary>
            <div class="nk-acc__body">
              <p>الشحن ٢-٤ أيام عمل لكل المحافظات، والقاهرة والجيزة غالبًا في يوم واحد. الشحن مجاني للطلبات فوق ${money(500)}.</p>
            </div>
          </details>
          <details class="nk-acc__item">
            <summary class="nk-acc__head">الاستبدال والاسترجاع ${icon("chevron", 16)}</summary>
            <div class="nk-acc__body">
              <p>١٤ يوم من يوم الاستلام للاسترجاع أو الاستبدال، بشرط إن القطعة ما اتستخدمتش وفي علبتها. بنتحمل مصاريف الشحن لو القطعة وصلت فيها عيب.</p>
            </div>
          </details>
        </div>
      </div>
    </div>

    <section class="nk-related">
      ${sectionHead({ eyebrow: "يكمّل الشكل", title: "بيتشاف مع بعض", link: { href: "shop.html", label: "شوف الكل" } })}
      <div class="nk-grid">${related.map(productCard).join("")}</div>
    </section>
  </div>

  <div class="nk-buybar" data-buybar>
    <div class="nk-buybar__info">
      <span class="nk-buybar__name">${esc(p.name)}</span>
      <span class="nk-buybar__price">${money(p.price)}</span>
    </div>
    <button class="nk-btn nk-btn--primary" type="button" data-add="${p.id}">أضف للسلة</button>
  </div>`,
});
