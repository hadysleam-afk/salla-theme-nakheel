# STUDY-GUIDE — دار نخيل (ثيم متجر سلة)

مرجع مذاكرة للمشروع سطر سطر: كل ملف بيعمل إيه، إزاي الثيم بيتحمّل في سلة، والـ tokens والخط والـ JS، وإزاي تضيف قسم جديد. مفيش حشو، كل جزء مرتبط بملف تقدر تفتحه.

---

## ١. المشروع في سطرين

ثيم واجهة لمتاجر سلة (Twilight) بالعربي RTL. الثيم بيملك **الشكل** بس: الـ HTML والـ CSS والخط والتكوين. أي حاجة فيها منطق تجاري (السلة، الضريبة، الشحن، الفلترة، الدفع، تسجيل الدخول) مكوّنات جاهزة من سلة نفسها، والثيم بيلبسها ستايله.

---

## ٢. شجرة الملفات — كل ملف ووظيفته

**الجذر**

- `twilight.json` — بطاقة الثيم عند سلة: الاسم بالعربي والإنجليزي، المميزات، إعدادات التاجر، والمكوّنات المخصصة للرئيسية.
- `package.json` — أوامر التشغيل (`build`, `check`, `preview`) والاعتماديات (esbuild فقط).
- `README.md` — نظرة سريعة، الصفحات، الفرق بين المعاينة والثيم.
- `render.yaml` — إعداد نشر المعاينة على Render (Static Site).
- `docs/شرح-سينيور.md` — شرح القرارات الهندسية بالتفصيل.
- `docs/STUDY-GUIDE.md` — الملف اللي بتقرأه دلوقتي.

**القوالب `src/views/`**

- `layouts/master.twig` — الهيكل الأساسي لكل صفحة: `<head>`، الخط، حقن ألوان التاجر، الهيدر، درج الموبايل، الفوتر، والـ hooks.
- `layouts/customer.twig` — قالب صفحات حساب العميل (قائمة جانبية + محتوى).
- `pages/index.twig` — الرئيسية. مكوّن واحد: `{% component home %}`.
- `pages/product/index.twig` — صفحة التصنيف/البحث/كل المنتجات.
- `pages/cart.twig` — السلة.
- `pages/thank-you.twig` — صفحة الشكر بعد الطلب.
- `pages/page-single.twig` — أي صفحة ثابتة (عن المتجر، سياسة الاستبدال…).
- `pages/customer/*.twig` — الطلبات، طلب واحد، المفضلة، المحفظة، البروفايل، الإشعارات.
- `components/header/header.twig` — الشريط العلوي، اللوجو، البحث، المفضلة، السلة، حسابي، قائمة التنقل.
- `components/footer/footer.twig` — الفوتر: هوية المتجر، روابط، **بلوك التواصل**، شارات الدفع، الرقم الضريبي، سطر التوقيع.
- `components/home/hero.twig` — البانر الرئيسي (عنوان + سطر + صورة + زرين).
- `components/home/categories-strip.twig` — شريط الأقسام، بيقرأ منيو المتجر نفسه.
- `components/home/product-showcase.twig` — شبكة منتجات مختارة.
- `components/home/contact.twig` — بلوك التواصل في الرئيسية (عنوان + سطر + وقت رد + زر إيميل + لينكات).

**الستايل `src/assets/styles/`**

- `fonts.css` — تعريفات `@font-face` للخط المستضاف.
- `parts/01-base.css` — **الـ design tokens** + reset + التايبوجرافي + primitives.
- `parts/02-components.css` — الأزرار، الحقول، الكروت، الشارات، الـ skeleton، حالات focus/disabled.
- `parts/03-chrome.css` — شريط الإعلان، الهيدر، التنقل، درج الموبايل، الفوتر.
- `parts/04-home.css` — أقسام الرئيسية (البانر، الأقسام، المنتجات، الحكاية، **بلوك التواصل**).
- `parts/05-shop.css` — صفحة المتجر وصفحة المنتج (فلاتر، شبكة، معرض صور، شريط الشراء اللاصق).
- `parts/06-pages.css` — السلة، الدفع، الشكر، صفحات الحساب.
- `parts/07-preview.css` — ستايلات تخص المعاينة بس (شريط "معاينة تصميم" والملاحظات).

**الأصول**

- `src/assets/js/app.js` — الـ JS الوحيد اللي الثيم بيملكه (تفاصيله في قسم ٦).
- `src/assets/fonts/*.woff2` — IBM Plex Sans Arabic، ٤ أوزان × نسختين (عربي/لاتيني).
- `src/assets/fonts/OFL.txt` — ترخيص الخط.
- `src/assets/images/products/*` — صور منتجات المعاينة.
- `src/assets/images/scenes/*` — صور مشاهد (بانر + إديتوريال).
- `src/assets/favicon.svg` — أيقونة الموقع.

**السكربتات**

- `scripts/build.mjs` — بيجمع الـ CSS، يبني الـ JS بـ esbuild، ينسخ الصور والخطوط، ويولّد المعاينة.
- `scripts/check-theme.mjs` — ١٠ فحوص على الثيم (تفاصيلها في قسم ٩).
- `scripts/serve-preview.mjs` — سيرفر ستاتيك للمعاينة على `localhost:4321`.

**مولّد المعاينة `preview-src/`** (مش جزء من الثيم اللي بيروح لسلة)

- `data.mjs` — بيانات المتجر الوهمي: الاسم، المنتجات، الأسعار، روابط التواصل.
- `ui.mjs` — الـ UI kit: نفس ماركب الهيدر والفوتر والكارت، مكتوب JS عشان يتولّد ستاتيك.
- `preview.js` — منطق العرض في المعاينة (كميات، إجمالي، تبويبات، درج).
- `pages/*.mjs` — صفحة لكل ملف: الرئيسية، المتجر، المنتج، السلة، الدفع، الشكر.
- `build.mjs` — بيحوّل `preview-src` لـ `preview/*.html`.

**المخرجات (مش بتتعدل بإيدك)**

- `public/` — أصول الثيم اللي سلة بتاخدها (`app.css`, `app.js`, الصور، الخطوط).
- `preview/` — ٦ صفحات HTML ستاتيك للمعاينة.

---

## ٣. إزاي الثيم بيتحمّل في سلة

**١. `twilight.json` هو البوابة.** سلة بتقرأ منه: اسم الثيم، المميزات، الإعدادات (`settings`)، والمكوّنات (`components`). كل إعداد له `type` و`format` و`value`، وبيظهر للتاجر في لوحة المتجر → التصميم.

**٢. القوالب.** أي طلب لصفحة، سلة بتختار قالب twig من `src/views/pages/`، وده بيمتد من `layouts/master.twig`. الرندر بيحصل على سيرفرات سلة، فمفيش build للـ twig عندك.

**٣. المكوّنات.** `pages/index.twig` فيه سطر واحد: `{% component home %}`. سلة بترندر المكوّنات اللي التاجر رتّبها، وكل مكوّن مربوط بـ `path` في `twilight.json` زي `home.contact` → `src/views/components/home/contact.twig`. كل حقل في المكوّن بيوصل للقالب باسم `component.<field>`.

**٤. الأصول.** `{{ 'app.css' | asset }}` و`{{ 'app.js' | asset }}` بيدّوا سلة مسار الأصل داخل الثيم، وسلة بتخدمه من شبكتها. الصور والخطوط بنفس الطريقة (`fonts/...` من `fonts.css`).

**٥. مكوّنات المنصة.** التاجات اللي بتبدأ بـ `salla-` هي Web Components جاهزة: `salla-cart-summary-card`، `salla-products-list`، `salla-search`، `salla-trust-badges`، `salla-social`، `salla-menu`… دي بتتكلم مع API المتجر، والثيم بيعملها ستايل بس.

**٦. البيانات المتاحة في أي قالب.** `store` (اسم، لوجو، تواصل، إعدادات)، `theme` (مع `theme.settings.get('key', default)`)، `user`، `page`، `cart`، و`trans()` للترجمة.

---

## ٤. الـ design tokens — لون واحد بيغيّر كل حاجة

كل لون ومسافة وحجم خط معرّف مرة واحدة في `src/assets/styles/parts/01-base.css` جوه `:root`:

```css
:root {
  --nk-brand: #14523f;
  --nk-brand-dark: #0d3a2c;
  --nk-brand-soft: #e8f0ec;
  --nk-on-brand: #ffffff;
  --nk-sand: #f7f1e8;
  --nk-ink: #16211d;
  --nk-fs-md: 1.05rem;
  --nk-s5: 24px;
  --nk-r-lg: 24px;
}
```

كل مكوّن بيستهلك الـ tokens دي (`color: var(--nk-brand)`)، فمفيش لون مكتوب بالإيد جوه أي مكوّن.

**نقطة مهمة:** ألوان التاجر بتيجي من `theme.color` في سلة، و`layouts/master.twig` بيحقنها فوق الـ tokens:

```twig
--nk-brand: {{ theme.color.primary }};
--nk-brand-dark: {{ theme.color.darker(0.18) }};
--nk-brand-soft: {{ theme.color.lighter(0.82) }};
--nk-on-brand: {{ theme.color.reverse_text }};
```

يعني التاجر يغيّر لون متجره من لوحة سلة، والـ CSS كله يمشي وراه من غير ما تلمس مكوّن واحد. جرّبها: غيّر `--nk-brand` في الـ DevTools وشوف الأزرار والفوتر والبلوكات بتتغير مع بعض.

**الـ CSS بيتبني بالترتيب:** `scripts/build.mjs` بيقرأ `fonts.css` ثم ملفات `parts/` بالترتيب الأبجدي (01 → 07) ويلزقهم في `public/app.css`. يعني `02` بيقدر يعتمد على tokens `01`، و`03` بياخد على مكوّنات `02`. الترتيب ده هو الـ cascade، فلو ضفت ملف جديد سمّيه برقم يكمل السلسلة.

---

## ٥. الخط العربي المستضاف

- الخط: **IBM Plex Sans Arabic**، ترخيص SIL Open Font License 1.1 (`src/assets/fonts/OFL.txt`).
- ٤ أوزان: 400 / 500 / 600 / 700.
- كل وزن متقسّم لملفين: نسخة للحروف العربية (`plex-arabic-arabic-*.woff2`) ونسخة للاتيني (`plex-arabic-latin-*.woff2`)، وكل ملف له `unicode-range` في `fonts.css` — يعني المتصفح بينزّل اللي محتاجه بس.
- `font-display: swap` عشان النص يظهر فورًا بخط النظام ثم يتبدّل.
- مفيش أي طلب لـ Google Fonts وقت التحميل: الملفات جوه الثيم نفسه، فالصفحة مش بتستنى دومين خارجي.
- في `master.twig` في سطر اختياري `{% if theme.font %}` بيحمّل خط المتجر لو التاجر مختار خط من سلة؛ الافتراضي عندنا هو خط الثيم.

---

## ٦. الـ JS: إيه اللي بيعمله `app.js`

`src/assets/js/app.js` صغير بالقصد، وبيملك حاجتين بس:

1. **درج الموبايل:** فتح/قفل، `aria-expanded` و`aria-hidden`، قفل بـ Escape، قفل بالضغط على الخلفية أو أي لينك، ومنع تمرير الصفحة وهو مفتوح.
2. **الهيدر اللاصق:** كلاس `is-scrolled` بعد ٨ بكسل، وكلاس `is-hidden` على الموبايل لما تنزل لتحت وتظهر لما تطلع، مع `requestAnimationFrame` عشان السكرول يفضل ناعم.

اللي **مش** موجود فيه وده صح: السلة، البحث، الفلترة، الترتيب، تسجيل الدخول، الدفع. كل دي مكوّنات سلة، ولو كتبت لها منطق في الثيم هتكرر السيرفر وتغلط في حسابات الضريبة والشحن.

---

## ٧. إزاي تضيف قسم جديد في الثيم (خطوة بخطوة)

مثال: قسم "آراء العملاء" في الرئيسية.

**١. اعمل القالب**

`src/views/components/home/testimonials.twig`:

```twig
<section class="nk-testimonials" component-id="{{ componentId }}" data-testid="store-home-testimonials">
  <div class="nk-container">
    {% if component.title %}
      <header class="nk-section-head">
        <h2 class="nk-section-head__title">{{ component.title }}</h2>
      </header>
    {% endif %}

    {% for item in component.items %}
      <blockquote class="nk-testimonials__item">{{ item.text }}</blockquote>
    {% endfor %}
  </div>
</section>
```

**٢. سجّله في `twilight.json`** جوه مصفوفة `components`:

```json
{
  "key": "uuid-فريد",
  "title": { "ar": "آراء العملاء", "en": "Testimonials" },
  "icon": "sicon-chat",
  "path": "home.testimonials",
  "is_default": true,
  "fields": [
    { "type": "string", "id": "title", "label": "العنوان", "format": "text", "value": "الناس بتقول إيه" }
  ]
}
```

`path` لازم يطابق مكان الملف: `home.testimonials` → `src/views/components/home/testimonials.twig`.

**٣. اكتب الستايل بالـ tokens** في `04-home.css`:

```css
.nk-testimonials { margin-block-start: var(--nk-s8); }
.nk-testimonials__item {
  padding: var(--nk-s5);
  border-radius: var(--nk-r-lg);
  background: var(--nk-surface);
  border: 1px solid var(--nk-line);
}
```

**٤. لو محتاج صور أو خطوط** حطها في `src/assets/` — الـ build بينسخها لوحدها.

**٥. شغّل الفحص:**

```
npm run build && npm run check
```

الفاحص هيتأكد إن `path` ليه ملف، والتاجات متوازنة، وكل `| asset` بيتولد فعلًا. لو نسيت تسجّل المكوّن أو غلطت في المسار، الفحص هو اللي هيقولك.

**٦. شوفها:** افتح لوحة سلة → التصميم → الرئيسية → أضف المكوّن، وظبط حقوله.

**٧. نفس القسم في المعاينة؟** ضيفه في `preview-src/pages/home.mjs` + `ui.mjs`، عشان المعاينة تفضل تعكس الثيم.

---

## ٨. إيه اللي في المعاينة ومش في الثيم (مقصود)

المعاينة بتستخدم **نفس الـ CSS ونفس شكل الـ HTML**، بس فيه حاجات بيملكها سلة:

- **الفلترة والترتيب والبحث:** في المتجر `<salla-products-list>` و`salla-search`، والمعاينة بتعرض شكلهم بس.
- **السلة والكميات والإجمالي:** في المتجر بتتحسب على السيرفر (`salla-cart-summary-card` + `salla.form`)، والمعاينة بتحسبها بـ JavaScript عشان تقدر تجرّب.
- **الدفع:** صفحة سلة نفسها. المعاينة بتعرض تخطيط الحقول وطرق الدفع كتصميم.
- **الحساب والطلبات:** قوالب `pages/customer/*` بترندر بيانات العميل الحقيقية في المتجر؛ المعاينة مش بتعرضها.
- **روابط السوشيال والتواصل:** في الثيم بتيجي من إعدادات المتجر/المكوّن؛ في المعاينة من `preview-src/data.mjs`.

---

## ٩. أوامر التشغيل والفحص

```
npm install          # مرة واحدة
npm run build        # public/ + preview/
npm run check        # ١٠ فحوص
npm run preview      # معاينة على http://localhost:4321
```

**الفحوص العشرة في `scripts/check-theme.mjs`:**

1. `twilight.json` بيتقرأ كـ JSON سليم.
2. الثيم له اسم عربي وإنجليزي.
3. المميزات معلنة.
4. كل إعداد له `type` و`format`، ومفيش `id` مكرر.
5. كل مكوّن `path` له ملف twig موجود.
6. كل `extends` و`include` و`component` في القوالب بيوصل لملف.
7. التاجات متوازنة في كل قالب.
8. كل `| asset` بيشاور على أصل موجود.
9. مفيش روابط `http://` غير آمنة.
10. مفيش `TODO` سايب في الكود.

---

## ١٠. حاجات تخلي بالك منها

- **مفيش منطق تجاري في الثيم.** أي حساب (سعر، خصم، ضريبة، شحن) مكانه سلة، ولو حطيته في JS هتختلف النتيجة عن السيرفر.
- **الصور في المعاينة من Pexels** (ترخيص مجاني، مفيش نسبة مطلوبة) وموجودة للعرض بس؛ المتجر بيستخدم صور منتجاته.
- **الرقم الضريبي والهاتف في المعاينة** متسابين فاضيين بالقصد (بيظهروا "—") — مفيش بيانات تواصل وهمية.
- **الفوتر بيتظبط من إعدادات الثيم:** `footer_credit`, `footer_note`, `contact_*`, `social_github`, `social_youtube`.
- **قبل أي نشر:** `npm run build && npm run check`، وبعدها افتح المعاينة على ١٤٤٠ و٣٩٠ واتأكد مفيش سكرول أفقي ولا صور مكسورة.
