/**
 * The data behind the static design preview.
 *
 * One place for the store's name, its menu and its products, so every preview
 * page shows the same store. Prices are plain numbers here and formatted once
 * in ui.mjs, which is the same rule the theme follows: the design never holds
 * a formatted price, the platform's money formatter does.
 */

export const store = {
  name: "متجر هادي سليم",
  // the theme's own name stays "دار نخيل"; the store on the preview is his
  themeName: "دار نخيل",
  tagline: "قطع منزلية من ورش صغيرة، مختارة واحدة واحدة.",
  // no invented contact details in the preview: a blank phone renders as "—"
  // and the WhatsApp links only show when there is a real number to point at.
  phone: "",
  email: "hadysleam@gmail.com",
  whatsapp: "",
  replyTime: "بنرد خلال يوم عمل واحد",
  contactLead: "اسأل عن خامة، مقاس، أو حالة أوردر — كل رسالة بنقراها بنفسنا وبنرد عليها بالاسم.",
  socials: [
    { label: "GitHub", icon: "github", href: "https://github.com/hadysleam-afk" },
    { label: "YouTube", icon: "youtube", href: "https://www.youtube.com/@HadyBuilds" },
  ],
  taxNumber: "",
  credit: "تصميم وتطوير: هادي سليم",
  freeShippingFrom: 500,
  shippingFlat: 45,
  vatRate: 0.14,
};

export const nav = [
  { label: "الجديد", href: "shop.html" },
  { label: "المطبخ", href: "shop.html" },
  { label: "المنزل", href: "shop.html" },
  { label: "العناية", href: "shop.html" },
  { label: "الأقمشة", href: "shop.html" },
  { label: "الهدايا", href: "shop.html" },
  { label: "عروض", href: "shop.html", sale: true },
];

export const categories = [
  { name: "المطبخ", count: 24, image: "images/products/cups.jpg", href: "shop.html" },
  { name: "المنزل", count: 18, image: "images/products/vase.jpg", href: "shop.html" },
  { name: "العناية", count: 12, image: "images/products/candle.jpg", href: "shop.html" },
  { name: "الأقمشة", count: 9, image: "images/products/cloth.jpg", href: "shop.html" },
  { name: "الحمام", count: 7, image: "images/products/towels.jpg", href: "shop.html" },
  { name: "الهدايا", count: 15, image: "images/products/tray.jpg", href: "shop.html" },
];

export const products = [
  {
    id: "cups",
    name: "طقم فناجين قهوة — ٦ قطع",
    category: "المطبخ",
    price: 480,
    was: 560,
    rating: 4.5,
    reviews: 32,
    badge: { text: "خصم ١٤٪", kind: "danger" },
    image: "images/products/cups.jpg",
    gallery: ["images/products/cups.jpg", "images/products/cups-2.jpg", "images/products/tray.jpg", "images/products/cezve.jpg"],
    short: "فخار مصري مصنوع على العجلة، بحجم مريح لليد وجدار بيحفظ سخونة القهوة.",
    stock: 18,
    variants: { label: "اللون", options: ["رملي", "أخضر زيتي", "أبيض مطفي"] },
    specs: [
      ["المادة", "فخار طبيعي مطلي"],
      ["عدد القطع", "٦ فناجين + ٦ صحون"],
      ["السعة", "٨٠ مل للفنجان"],
      ["آمن في", "الميكروويف وغسالة الأطباق"],
    ],
  },
  {
    id: "candle",
    name: "شمعة صويا — عود وصندل",
    category: "العناية",
    price: 220,
    rating: 5,
    reviews: 58,
    badge: { text: "الأكثر مبيعًا", kind: "gold" },
    image: "images/products/candle.jpg",
    gallery: ["images/products/candle.jpg", "images/products/candle-2.jpg", "images/products/vase.jpg", "images/products/cloth.jpg"],
    short: "شمع صويا طبيعي بفتيلة قطنية، ٤٥ ساعة احتراق برايحة هادية مش خانقة.",
    stock: 34,
    variants: { label: "الحجم", options: ["٢٠٠ جم", "٣٥٠ جم"] },
    specs: [
      ["المادة", "شمع صويا ١٠٠٪"],
      ["مدة الاحتراق", "٤٥ ساعة"],
      ["الفتيلة", "قطن بدون رصاص"],
      ["الرائحة", "عود وصندل مع لمسة فانيليا"],
    ],
  },
  {
    id: "cloth",
    name: "مفرش قطن ١٠٠٪ — رملي",
    category: "الأقمشة",
    price: 1100,
    was: 1250,
    rating: 4,
    reviews: 14,
    badge: { text: "جديد", kind: "" },
    image: "images/products/cloth.jpg",
    gallery: ["images/products/cloth.jpg", "images/products/cloth-2.jpg", "images/products/towels.jpg", "images/products/tray.jpg"],
    short: "قطن مصري منسوج بكثافة عالية، بيبان أحسن مع كل غسلة وبيستحمل الاستخدام اليومي.",
    stock: 9,
    variants: { label: "المقاس", options: ["١٥٠×٢٢٠", "٢٠٠×٢٤٠"] },
    specs: [
      ["المادة", "قطن مصري ١٠٠٪"],
      ["الكثافة", "٢٠٠ خيط"],
      ["المقاس", "١٥٠×٢٢٠ سم"],
      ["العناية", "غسيل ٣٠° — كي متوسط"],
    ],
  },
  {
    id: "vase",
    name: "فازة سيراميك مصنوعة يدويًا",
    category: "المنزل",
    price: 390,
    rating: 5,
    reviews: 41,
    badge: { text: "قطعة واحدة", kind: "gold" },
    image: "images/products/vase.jpg",
    gallery: ["images/products/vase.jpg", "images/products/vase-2.jpg", "images/products/candle.jpg", "images/products/editorial.jpg"],
    short: "فازة بفتحة ضيقة تناسب فرع واحد أو باقة صغيرة، بلمسة مطفية بتخفي البصمات.",
    stock: 3,
    variants: { label: "اللون", options: ["أوف وايت", "تراكوتا"] },
    specs: [
      ["المادة", "سيراميك مشوي في ١٢٤٠°"],
      ["الارتفاع", "٢٨ سم"],
      ["الفتحة", "٥ سم"],
      ["ملاحظة", "كل قطعة بتختلف شوية عن التانية"],
    ],
  },
  {
    id: "towels",
    name: "منشفة قطن تركية — ٢ قطعة",
    category: "الحمام",
    price: 650,
    rating: 4.5,
    reviews: 27,
    badge: null,
    image: "images/products/towels.jpg",
    gallery: ["images/products/towels.jpg", "images/products/cloth-2.jpg", "images/products/cloth.jpg", "images/products/vase-2.jpg"],
    short: "قطن تركي طويل التيلة، خفيفة وبتنشف بسرعة وبتاخد مساحة أقل في الدولاب.",
    stock: 22,
    variants: { label: "اللون", options: ["أوف وايت", "رمادي فاتح", "أخضر"] },
    specs: [
      ["المادة", "قطن تركي ١٠٠٪"],
      ["الوزن", "٦٠٠ جم للمنشفة"],
      ["المقاس", "٧٠×١٤٠ سم"],
      ["العدد", "٢ منشفة"],
    ],
  },
  {
    id: "cezve",
    name: "بريّك قهوة تركي — نحاس",
    category: "المطبخ",
    price: 740,
    rating: 4,
    reviews: 9,
    badge: { text: "آخر ٣ قطع", kind: "danger" },
    image: "images/products/cezve.jpg",
    gallery: ["images/products/cezve.jpg", "images/products/cups-2.jpg", "images/products/cups.jpg", "images/products/tray.jpg"],
    short: "نحاس مطروق يدويًا بمقبض خشب، بيوزّع الحرارة بالتساوي على ٣ فناجين.",
    stock: 3,
    variants: { label: "الحجم", options: ["٢ فنجان", "٣ فناجين"] },
    specs: [
      ["المادة", "نحاس مطروق + مقبض خشب"],
      ["السعة", "٢٥٠ مل"],
      ["مناسب لـ", "٣ فناجين"],
      ["العناية", "غسيل يدوي وتجفيف فوري"],
    ],
  },
  {
    id: "tray",
    name: "طبق تقديم خشب زان",
    category: "المطبخ",
    price: 310,
    rating: 5,
    reviews: 19,
    badge: null,
    image: "images/products/tray.jpg",
    gallery: ["images/products/tray.jpg", "images/products/cups-2.jpg", "images/products/cezve.jpg", "images/products/candle-2.jpg"],
    short: "خشب زان صلب بحواف مريحة، يتشال بسهولة وبيمسك الشكل مهما استخدمته.",
    stock: 12,
    variants: { label: "المقاس", options: ["٣٥×٢٥", "٤٥×٣٠"] },
    specs: [
      ["المادة", "خشب زان صلب"],
      ["المقاس", "٣٥×٢٥ سم"],
      ["التشطيب", "زيت طبيعي آمن للطعام"],
      ["العناية", "مسح بقطعة مبللة — ممنوع الغمر"],
    ],
  },
  {
    id: "oil",
    name: "مرشّة زيت زجاج — ٢٥٠ مل",
    category: "المطبخ",
    price: 175,
    rating: 4,
    reviews: 6,
    badge: null,
    image: "images/products/oil.jpg",
    gallery: ["images/products/oil.jpg", "images/products/tray.jpg", "images/products/cezve.jpg", "images/products/cups.jpg"],
    short: "زجاج سميك بمضخة دقيقة، رشّة واحدة بتغطي الطاسة من غير ما تزوّد الزيت.",
    stock: 40,
    variants: { label: "اللون", options: ["شفاف", "عنبر"] },
    specs: [
      ["المادة", "زجاج بوروسيليكات"],
      ["السعة", "٢٥٠ مل"],
      ["المضخة", "ستانلس ستيل"],
      ["آمن في", "غسالة الأطباق (الزجاج فقط)"],
    ],
  },
];

/** the cart the preview starts from: three rows that exercise every state */
export const cartSeed = [
  { id: "cups", qty: 1, variant: "رملي" },
  { id: "candle", qty: 2, variant: "٢٠٠ جم" },
  { id: "cloth", qty: 1, variant: "١٥٠×٢٢٠" },
];

export const product = (id) => products.find((p) => p.id === id);
