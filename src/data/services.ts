import type { LocalizedText } from "./site";

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  badge: LocalizedText;
  title: LocalizedText;
  arabicProfileSubtitle: string;
  description: LocalizedText;
  highlights: {
    en: string[];
    ar: string[];
  };
  imagePath: string;
  imageAlt: LocalizedText;
}

export const services: ServiceItem[] = [
  {
    id: "portable-cabin-sales-purchase",
    slug: "portable-cabin-sales-purchase",
    number: "01",
    badge: {
      en: "Sale & Purchase · New & Used",
      ar: "بيع وشراء · جديد ومستعمل",
    },
    title: {
      en: "Portable Cabin Sales & Purchase",
      ar: "بيع وشراء المباني الجاهزة",
    },
    arabicProfileSubtitle: "بيع وشراء المباني الجاهزة",
    description: {
      en: "Ready-made portable cabins, new and used, bought and sold to suit your project and budget.",
      ar: "كرفانات ومبانٍ جاهزة، جديدة ومستعملة، نبيعها ونشتريها بما يناسب متطلبات مشروعك وميزانيتك.",
    },
    highlights: {
      en: [
        "Immediate ready-made cabin availability",
        "Fair valuation & purchase of surplus used cabins",
        "Inspected units ready for rapid site deployment",
      ],
      ar: [
        "توفر وحدات ومبانٍ جاهزة للتسليم السريع",
        "شراء وتقييم الكرفانات المستعملة الفائضة عن المشاريع",
        "وحدات مفحوصة وجاهزة للتشغيل الفوري في المواقع",
      ],
    },
    // TODO: Add real client photo at /public/images/services/portable-cabin-sales.webp (1200x900, 4:3)
    imagePath: "/images/services/portable-cabin-sales.webp",
    imageAlt: {
      en: "Ready-made new and used portable cabins available for sale and purchase in Saudi Arabia",
      ar: "مبانٍ جاهزة وكرفانات جديدة ومستعملة للبيع والشراء في المملكة العربية السعودية",
    },
  },
  {
    id: "shipping-containers",
    slug: "shipping-containers",
    number: "02",
    badge: {
      en: "20ft & 40ft Options · New & Used",
      ar: "خيارات متعددة · جديد ومستعمل",
    },
    title: {
      en: "Shipping Containers",
      ar: "حاويات الشحن",
    },
    arabicProfileSubtitle: "حاويات الشحن",
    description: {
      en: "New and used shipping containers for storage, site use and conversion.",
      ar: "توريد حاويات شحن جديدة ومستعملة للتخزين الآمن واستخدامات المواقع ومشاريع التحويل والتجهيز.",
    },
    highlights: {
      en: [
        "Heavy-duty steel weather-resistant enclosures",
        "New single-trip and economical used cargo containers",
        "Ideal base structure for secure storage or custom conversion",
      ],
      ar: [
        "هياكل فولاذية متينة مقاومة للعوامل الجوية",
        "حاويات جديدة ومستعملة اقتصادية بحالة ممتازة",
        "مثالية للتخزين الآمن في المواقع أو التحويل المعماري",
      ],
    },
    // TODO: Add real client photo at /public/images/services/shipping-containers.webp (1200x900, 4:3)
    imagePath: "/images/services/shipping-containers.webp",
    imageAlt: {
      en: "New and used steel shipping containers for site storage and conversion in Saudi Arabia",
      ar: "حاويات شحن فولاذية جديدة ومستعملة للتخزين واستخدامات المواقع في السعودية",
    },
  },
  {
    id: "portable-cabin-fabrication",
    slug: "portable-cabin-fabrication",
    number: "03",
    badge: {
      en: "Custom Built · Made to Order",
      ar: "حسب الطلب · تصنيع مخصص",
    },
    title: {
      en: "Portable Cabin Fabrication",
      ar: "تصنيع الكرفانات",
    },
    arabicProfileSubtitle: "تصنيع الكرفانات",
    description: {
      en: "Custom design and manufacturing of portable cabins and rooms built to your requirements.",
      ar: "تصميم وتصنيع مخصص للكرفانات والغرف المتنقلة وفق مقاساتك ومواصفاتك الفنية والتشغيلية.",
    },
    highlights: {
      en: [
        "Tailored floor plans, partitions, doors & windows",
        "Thermal insulation, AC prep, electrical & plumbing integration",
        "Single units, multi-room complexes & double-storey assemblies",
      ],
      ar: [
        "مخططات داخلية وتقسيمات وأبواب ونوافذ حسب الطلب",
        "عزل حراري وتجهيزات تكييف وكهرباء وسباكة متكاملة",
        "وحدات مفردة ومجمعات متعددة الغرف ووحدات من طابقين",
      ],
    },
    // TODO: Add real client photo at /public/images/services/portable-cabin-fabrication.webp (1200x900, 4:3)
    imagePath: "/images/services/portable-cabin-fabrication.webp",
    imageAlt: {
      en: "Custom portable cabin fabrication and manufacturing workshop output in Saudi Arabia",
      ar: "تصميم وتصنيع الكرفانات والغرف الجاهزة حسب الطلب في المملكة العربية السعودية",
    },
  },
];
