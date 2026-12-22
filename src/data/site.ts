export type LocalizedText = {
  en: string;
  ar: string;
};

export interface StatItem {
  id: string;
  numericValue: number;
  suffix: string;
  label: LocalizedText;
}

export interface WhyItem {
  id: string;
  icon:
    | "shield-check"
    | "sliders-horizontal"
    | "zap"
    | "badge-percent"
    | "headset"
    | "layers";
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProcessItem {
  step: string;
  icon: "message-square-text" | "file-check-2" | "factory" | "truck";
  title: LocalizedText;
  description: LocalizedText;
}

export interface TestimonialItem {
  id: string;
  quote: LocalizedText;
  role: LocalizedText;
  sector: LocalizedText;
  location: LocalizedText;
}

export interface PartnerSectorLogo {
  id: string;
  label: LocalizedText;
  code: string;
}

/**
 * SINGLE SOURCE OF TRUTH FOR ALL QASWA CONTACT & BRAND DETAILS.
 * Edit phone, WhatsApp, email, or address here and the entire website updates automatically.
 */
const phones = [
  { display: "+966 50 813 9982", international: "+966508139982" },
  { display: "+966 53 256 0004", international: "+966532560004" },
] as const;
const primaryPhone = phones[0].international;
const email = "info@qaswaest.com";

export const siteConfig = {
  name: {
    en: "Qaswa",
    ar: "قسوة",
  },
  legalName: {
    en: "Qaswa Portable Cabins & Shipping Containers",
    ar: "قسوة للمباني الجاهزة وحاويات الشحن",
  },
  tagline: {
    en: "Built to last. Designed for comfort.",
    ar: "مصممة لتدوم. مصممة للراحة.",
  },
  intro: {
    en: "We sell, buy and manufacture portable cabins and supply shipping containers, both new and used, for housing camps, offices, sites and a wide range of operational needs in Saudi Arabia.",
    ar: "نبيع ونشتري ونصنّع المباني الجاهزة (الكرفانات) ونورّد حاويات الشحن الجديدة والمستعملة لمخيمات السكن والمكاتب والمواقع ومختلف الاحتياجات التشغيلية في المملكة العربية السعودية.",
  },
  // REPLACE WITH REAL CLIENT DATA (Founding year placeholder)
  establishedLabel: {
    en: "Since 20XX",
    ar: "منذ 20XX",
  },
  contact: {
    phones,
    phoneTelHref: "tel:" + primaryPhone,
    whatsappHref: "https://wa.me/" + primaryPhone.slice(1),
    email,
    emailHref: "mailto:" + email,
    city: {
      en: "Rabigh City, Saudi Arabia",
      ar: "مدينة رابغ، المملكة العربية السعودية",
    },
    address: {
      en: "Al Amir Mutab bin Abdulaziz, Al Rabwah, 3818, Kingdom of Saudi Arabia",
      ar: "شارع الأمير متعب بن عبدالعزيز، حي الربوة، 3818، المملكة العربية السعودية",
    },
  },
  socials: {
    // REPLACE WITH REAL CLIENT DATA (Social profile URLs)
    linkedin: "#contact",
    instagram: "#contact",
    x: "#contact",
  },
  badges: [
    {
      id: "new-used",
      icon: "layers" as const,
      label: { en: "New & Used", ar: "جديد ومستعمل" },
    },
    {
      id: "custom-built",
      icon: "ruler" as const,
      label: { en: "Custom Built", ar: "حسب الطلب" },
    },
    {
      id: "sale-purchase",
      icon: "repeat" as const,
      label: { en: "Sale & Purchase", ar: "بيع وشراء" },
    },
    {
      id: "after-sales",
      icon: "headset" as const,
      label: { en: "After Sales Support", ar: "دعم ما بعد البيع" },
    },
  ],
} as const;

// REPLACE WITH REAL CLIENT DATA — Placeholder KPI stats shown in Hero floating card
export const heroStats: StatItem[] = [
  {
    id: "units",
    numericValue: 500,
    suffix: "+",
    label: {
      en: "Units Delivered",
      ar: "وحدة تم تسليمها",
    },
  },
  {
    id: "experience",
    numericValue: 10,
    suffix: "+",
    label: {
      en: "Years Experience",
      ar: "سنوات من الخبرة",
    },
  },
  {
    id: "custom",
    numericValue: 100,
    suffix: "%",
    label: {
      en: "Custom Built",
      ar: "تصنيع حسب الطلب",
    },
  },
];

export const whyChooseUs: WhyItem[] = [
  {
    id: "quality-assured",
    icon: "shield-check",
    title: {
      en: "Quality Assured",
      ar: "جودة مضمونة",
    },
    description: {
      en: "High-quality structural materials, insulated panels and skilled workmanship built for Saudi site conditions.",
      ar: "مواد إنشائية عالية الجودة وعزل متين وأيدٍ فنية ماهرة تناسب ظروف المواقع في المملكة.",
    },
  },
  {
    id: "custom-solutions",
    icon: "sliders-horizontal",
    title: {
      en: "Custom Solutions",
      ar: "حلول مفصّلة حسب الطلب",
    },
    description: {
      en: "Layouts, dimensions, electrical fittings and interior finishes tailored to meet your exact operational needs.",
      ar: "مخططات ومقاسات وتمديدات وتشطيبات داخلية مصممة خصيصاً لتلبية متطلبات مشروعك بدقة.",
    },
  },
  {
    id: "fast-turnaround",
    icon: "zap",
    title: {
      en: "Fast Turnaround",
      ar: "سرعة الإنجاز والتسليم",
    },
    description: {
      en: "Quick manufacturing cycles and ready stock options for timely mobilization and site deployment.",
      ar: "تصنيع سريع وخيارات جاهزة من المخزون لضمان سرعة التجهيز والتشغيل في موقعك.",
    },
  },
  {
    id: "cost-efficiency",
    icon: "badge-percent",
    title: {
      en: "Cost Efficiency",
      ar: "كفاءة في التكلفة",
    },
    description: {
      en: "Competitive pricing across new fabrication and inspected used units with strong long-term value.",
      ar: "أسعار تنافسية في التصنيع الجديد والوحدات المستعملة المفحوصة مع قيمة تشغيلية طويلة الأمد.",
    },
  },
  {
    id: "after-sales-support",
    icon: "headset",
    title: {
      en: "After Sales Support",
      ar: "دعم ما بعد البيع",
    },
    description: {
      en: "Reliable responsiveness and practical technical assistance that continues even after delivery.",
      ar: "تجاوب موثوق ودعم فني مستمر حتى بعد إتمام التوريد والتسليم في الموقع.",
    },
  },
  {
    id: "new-and-used-stock",
    icon: "layers",
    title: {
      en: "New & Used Stock",
      ar: "مخزون جديد ومستعمل",
    },
    description: {
      en: "Flexible buying, selling and supply options suitable for every project timeline, scale and budget.",
      ar: "خيارات مرنة للبيع والشراء والتوريد تناسب كافة الميزانيات والجداول الزمنية للمشاريع.",
    },
  },
];

export const processSteps: ProcessItem[] = [
  {
    step: "01",
    icon: "message-square-text",
    title: {
      en: "Tell Us Your Need",
      ar: "شاركنا احتياجك",
    },
    description: {
      en: "Share your unit type, dimensions, quantity, new or used preference, and site location via phone, WhatsApp or email.",
      ar: "حدّد نوع الوحدة والمقاسات والكمية المطلوبة (جديد أو مستعمل) وموقع المشروع عبر الهاتف أو واتساب أو البريد الإلكتروني.",
    },
  },
  {
    step: "02",
    icon: "file-check-2",
    title: {
      en: "Get a Clear Quote",
      ar: "احصل على عرض سعر واضح",
    },
    description: {
      en: "Receive transparent specifications, layout options, availability details and competitive pricing tailored to your scope.",
      ar: "نقدّم لك مواصفات واضحة وخيارات التخطيط وتفاصيل التوفر مع تسعير تنافسي يناسب نطاق عملك.",
    },
  },
  {
    step: "03",
    icon: "factory",
    title: {
      en: "Manufacture or Select Stock",
      ar: "التصنيع أو اختيار المخزون",
    },
    description: {
      en: "We custom-fabricate your cabins to specification or prepare inspected ready-made cabins and shipping containers from stock.",
      ar: "نقوم بتصنيع الكرفانات حسب المواصفات المعتمدة أو تجهيز الوحدات الجاهزة وحاويات الشحن المفحوصة من المخزون.",
    },
  },
  {
    step: "04",
    icon: "truck",
    title: {
      en: "Delivery & Ongoing Support",
      ar: "التسليم والدعم المستمر",
    },
    description: {
      en: "Coordinated dispatch to your site with responsive after-sales support whenever your operations expand.",
      ar: "تنسيق التوصيل إلى موقعك مع دعم موثوق لما بعد البيع ومواكبة أي توسعات مستقبلية لمشروعك.",
    },
  },
];

// REPLACE WITH REAL CLIENT DATA — Placeholder testimonials (no invented company names)
export const testimonials: TestimonialItem[] = [
  {
    id: "testimonial-1",
    quote: {
      en: "Placeholder review: Fast response on ready-made office cabins and worker accommodation units. Clean interior finish and smooth coordination for our site mobilization.",
      ar: "نموذج تقييم قابل للتعديل: سرعة في التجاوب لتأمين كرفانات المكاتب وسكن العاملين، وتشطيب داخلي نظيف وتنسيق سلس لتجهيز موقع العمل.",
    },
    role: {
      en: "Site Operations Manager (Placeholder)",
      ar: "مدير عمليات موقع (بيانات تجريبية)",
    },
    sector: {
      en: "Contracting & Civil Works",
      ar: "قطاع المقاولات والأعمال المدنية",
    },
    location: {
      en: "Western Region, KSA",
      ar: "المنطقة الغربية، السعودية",
    },
  },
  {
    id: "testimonial-2",
    quote: {
      en: "Placeholder review: Having both new custom cabins and inspected used containers from one supplier helped us control camp budget without delaying schedule.",
      ar: "نموذج تقييم قابل للتعديل: توفر الكرفانات المصنّعة حسب الطلب والحاويات المستعملة المفحوصة لدى مورد واحد ساعدنا على ضبط الميزانية دون تأخير الجدول الزمني.",
    },
    role: {
      en: "Procurement Lead (Placeholder)",
      ar: "مسؤول مشتريات المشاريع (بيانات تجريبية)",
    },
    sector: {
      en: "Industrial & Camp Operations",
      ar: "العمليات الصناعية ومخيمات السكن",
    },
    location: {
      en: "Rabigh, KSA",
      ar: "رابغ، السعودية",
    },
  },
  {
    id: "testimonial-3",
    quote: {
      en: "Placeholder review: Our mobile food cart shop was fabricated to our exact serving window layout and electrical load requirements, ready for immediate operation.",
      ar: "نموذج تقييم قابل للتعديل: تم تصنيع عربة الطعام المتنقلة وفق مقاسات نافذة الخدمة والأحمال الكهربائية المطلوبة بدقة، وجاهزة للتشغيل الفوري.",
    },
    role: {
      en: "Small Business Owner (Placeholder)",
      ar: "رائد أعمال (بيانات تجريبية)",
    },
    sector: {
      en: "F&B & Commercial Kiosks",
      ar: "قطاع المقاهي والمشاريع التجارية",
    },
    location: {
      en: "Saudi Arabia",
      ar: "المملكة العربية السعودية",
    },
  },
];

// REPLACE WITH REAL CLIENT DATA — Placeholder client logo slots (honest sector placeholders, no fake brand claims)
export const partnerLogoPlaceholders: PartnerSectorLogo[] = [
  {
    id: "partner-01",
    code: "CLIENT 01",
    label: { en: "Construction Partner", ar: "شريك مقاولات" },
  },
  {
    id: "partner-02",
    code: "CLIENT 02",
    label: { en: "Industrial Operations", ar: "عمليات صناعية" },
  },
  {
    id: "partner-03",
    code: "CLIENT 03",
    label: { en: "Camp Management", ar: "إدارة مخيمات" },
  },
  {
    id: "partner-04",
    code: "CLIENT 04",
    label: { en: "Logistics & Storage", ar: "خدمات لوجستية" },
  },
  {
    id: "partner-05",
    code: "CLIENT 05",
    label: { en: "Commercial Retail", ar: "مشاريع تجارية" },
  },
];
