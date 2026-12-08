import { store, categories, products } from "../data.mjs";
import { layout, icon, productCard, sectionHead, money, esc, contactSection } from "../ui.mjs";

const hero = `
  <section class="nk-hero">
    <div class="nk-container nk-hero__inner">
      <div class="nk-hero__copy">
        <span class="nk-eyebrow">مجموعة الشتاء · وصل حديثًا</span>
        <h1 class="nk-hero__title">قطع منزلية <em>بتتعمل بإيد</em> وتفضل معاك سنين</h1>
        <p class="nk-hero__subtitle">فخار وأقمشة وشمعه من ورش صغيرة، مختارة واحدة واحدة. توصيل لكل المحافظات في ٢-٤ أيام.</p>
        <div class="nk-hero__cta">
          <a class="nk-btn nk-btn--primary nk-btn--lg" href="shop.html">اتفرج على المجموعة ${icon("arrow", 18)}</a>
          <a class="nk-btn nk-btn--ghost nk-btn--lg" href="shop.html">الأكثر طلبًا</a>
        </div>
        <ul class="nk-hero__proof">
          <li class="nk-hero__proof-item"><strong>٤.٩</strong> من ٥ · ٤٨٠ تقييم</li>
          <li class="nk-hero__proof-item">${icon("truck", 16)} شحن مجاني فوق ${money(store.freeShippingFrom)}</li>
        </ul>
      </div>

      <div class="nk-hero__media">
        <img src="images/scenes/hero.jpg" alt="فازة سيراميك وشمعة على طاولة بخشب فاتح" width="1100" height="1250" fetchpriority="high" decoding="async">
        <span class="nk-hero__chip">${icon("leaf", 14)} صناعة مصرية</span>
        <a class="nk-hero__card" href="product.html">
          <img src="images/products/vase.jpg" alt="" width="56" height="56" loading="lazy" decoding="async">
          <span>
            <span class="nk-hero__card-name">فازة سيراميك مصنوعة يدويًا</span>
            <span class="nk-hero__card-price">${money(390)}</span>
          </span>
        </a>
      </div>
    </div>

    <div class="nk-container">
      <ul class="nk-trust">
        <li class="nk-trust__item">
          <span class="nk-trust__icon">${icon("truck", 19)}</span>
          <span><span class="nk-trust__title">توصيل ٢-٤ أيام</span><span class="nk-trust__note">لكل المحافظات</span></span>
        </li>
        <li class="nk-trust__item">
          <span class="nk-trust__icon">${icon("refresh", 19)}</span>
          <span><span class="nk-trust__title">استرجاع ١٤ يوم</span><span class="nk-trust__note">بدون أسئلة</span></span>
        </li>
        <li class="nk-trust__item">
          <span class="nk-trust__icon">${icon("shield", 19)}</span>
          <span><span class="nk-trust__title">دفع عند الاستلام</span><span class="nk-trust__note">أو أونلاين</span></span>
        </li>
        <li class="nk-trust__item">
          <span class="nk-trust__icon">${icon("chat", 19)}</span>
          <span><span class="nk-trust__title">دعم على واتساب</span><span class="nk-trust__note">من ١٠ لـ ٨</span></span>
        </li>
      </ul>
    </div>
  </section>`;

const cats = `
  <section class="nk-cats">
    <div class="nk-container">
      ${sectionHead({ eyebrow: "تسوّق بسرعة", title: "تسوّق حسب القسم", link: { href: "shop.html", label: "كل الأقسام" } })}
      <div class="nk-cats__grid">
        ${categories
          .map(
            (c) => `<a class="nk-cat" href="${c.href}">
              <img src="${c.image}" alt="" width="400" height="533" loading="lazy" decoding="async">
              <span class="nk-cat__label">${esc(c.name)}<span class="nk-cat__count">${c.count} منتج</span></span>
            </a>`
          )
          .join("")}
      </div>
    </div>
  </section>`;

const showcase = `
  <section class="nk-showcase">
    <div class="nk-container">
      ${sectionHead({
        eyebrow: "مختارة بعناية",
        title: "الأكثر طلبًا",
        subtitle: "اللي العملاء بيرجعوا يشتريه تاني — كل قطعة متجربة قبل ما تنزل.",
        link: { href: "shop.html", label: "شوف الكل" },
      })}
      <div class="nk-grid">
        ${products.map(productCard).join("")}
      </div>
    </div>
  </section>`;

const editorial = `
  <section class="nk-container">
    <div class="nk-editorial">
      <div class="nk-editorial__media">
        <img src="images/scenes/editorial.jpg" alt="قماش كتان بلون رملي مطوي" width="1200" height="800" loading="lazy" decoding="async">
        <div class="nk-editorial__stat"><strong>١٤ ورشة</strong><span>بنشتري منها مباشرة</span></div>
      </div>
      <div>
        <span class="nk-eyebrow">حكايتنا</span>
        <h2 class="nk-editorial__title">بنختار القطعة قبل ما نفكر في سعرها</h2>
        <p class="nk-editorial__text">
          كل حاجة عندنا بتيجي من ورش صغيرة في القاهرة والفيوم ورشيد. بنشوف الخامة بإيدينا،
          وبنستخدمها شهرين قبل ما نعرضها، عشان اللي يوصلك يكون مجرب فعلًا مش صورة حلوة.
        </p>
        <ul class="nk-editorial__list">
          <li>${icon("check", 16)} خامات طبيعية، ومفيش قطع بلاستيك في التشكيلة</li>
          <li>${icon("check", 16)} سعر الورشة مكتوب على كل منتج، من غير مبالغة</li>
          <li>${icon("check", 16)} تغليف ورقي قابل لإعادة التدوير</li>
        </ul>
        <a class="nk-btn nk-btn--soft" href="shop.html">اعرف أكتر عن المتجر ${icon("arrow", 16)}</a>
      </div>
    </div>
  </section>`;

const signup = `
  <section class="nk-container">
    <div class="nk-signup">
      <div>
        <h2 class="nk-signup__title">الجديد يوصلك قبل ما ينزل</h2>
        <p class="nk-signup__text">رسالة واحدة كل أسبوعين: القطع الجديدة، والخصومات اللي مش بتنزل على السوشيال.</p>
      </div>
      <div>
        <form class="nk-signup__form" onsubmit="return false">
          <input class="nk-input" type="email" placeholder="بريدك الإلكتروني" aria-label="بريدك الإلكتروني">
          <button class="nk-btn" type="submit">اشترك</button>
        </form>
        <p class="nk-signup__note">مفيش رسايل زيادة، وتقدر تلغي في أي وقت.</p>
      </div>
    </div>
    <p class="nk-preview-note">
      ${icon("info", 15)}
      <span>دي معاينة تصميم ثابتة لنفس الـ CSS والـ HTML اللي الثيم بيستخدمه. البحث والسلة والدفع في متجر سلة الحقيقي بيعتمدوا على مكوّنات المنصة نفسها؛ هنا التنقل بين الصفحات والكميات والسلة شغالين للعرض بس.</span>
    </p>
  </section>`;

export const html = layout({
  title: "متجر هادي سليم — قطع منزلية من ورش صغيرة",
  description: "معاينة تصميم ثيم دار نخيل لمتاجر سلة: صفحة رئيسية، متجر، صفحة منتج، سلة، ودفع بالعربي RTL.",
  active: "index.html",
  body: hero + cats + showcase + editorial + contactSection() + signup,
});
