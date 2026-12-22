import type { LocalizedText } from "./site";

export interface SolutionItem {
  id: string;
  slug: string;
  tabLabel: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  useCases: {
    en: string[];
    ar: string[];
  };
  imagePath: string;
  imageAlt: LocalizedText;
}

export const solutions: SolutionItem[] = [
  {
    id: "housing-camp-rooms",
    slug: "housing-camp-rooms",
    tabLabel: {
      en: "Housing Camp Rooms",
      ar: "غرف مخيمات السكن",
    },
    title: {
      en: "Housing Camp Rooms",
      ar: "غرف مخيمات السكن",
    },
    description: {
      en: "Comfortable, durable living spaces for workers and staff — built to handle Saudi climate demands across industrial zones and remote project sites.",
      ar: "مساحات سكنية مريحة ومتينة للعاملين والموظفين، مصممة لتحمّل الأجواء المناخية في المناطق الصناعية ومواقع المشاريع في المملكة.",
    },
    useCases: {
      en: [
        "Single, multi-room & double-storey accommodation blocks",
        "Thermal & acoustic insulation with split/window AC readiness",
        "Scalable camp layouts for contractors & industrial operators",
      ],
      ar: [
        "وحدات سكن مفردة ومتعددة الغرف ومبانٍ من طابقين",
        "عزل حراري وصوتي ممتاز مع تجهيز كامل لوحدات التكييف",
        "تخطيط مرن وقابل للتوسع لشركات المقاولات والمشغلين",
      ],
    },
    // TODO: Add real client photo at /public/images/products/multi-room-unit.webp (1200x900, 4:3 — housing camp at sunset with palm trees from PDF)
    imagePath: "/images/products/multi-room-unit.webp",
    imageAlt: {
      en: "Portable housing camp rooms for staff and workers in Saudi Arabia",
      ar: "غرف وكرفانات مخيمات السكن للموظفين والعاملين في السعودية",
    },
  },
  {
    id: "portable-toilets",
    slug: "portable-toilets",
    tabLabel: {
      en: "Portable Toilets",
      ar: "دورات المياه المتنقلة",
    },
    title: {
      en: "Portable Toilets",
      ar: "دورات المياه المتنقلة",
    },
    description: {
      en: "Hygienic and easy-to-maintain toilet cabins engineered for construction sites, worker camps, public events and temporary facilities.",
      ar: "كبائن دورات مياه صحية وسهلة الصيانة والتنظيف، مصممة لمواقع البناء ومخيمات العمل والفعاليات والمرافق المؤقتة.",
    },
    useCases: {
      en: [
        "Single-stall units & multi-cubicle ablution/shower blocks",
        "Moisture-resistant interior finishes and easy wash-down floors",
        "Ready plumbing connections for water supply & drainage",
      ],
      ar: [
        "وحدات مفردة أو مجمعات دورات مياه ومغاسل واستحمام",
        "تشطيبات داخلية مقاومة للرطوبة وأرضيات سهلة الغسيل",
        "توصيلات سباكة جاهزة للتغذية والصرف المباشر",
      ],
    },
    // TODO: Add real client photo at /public/images/products/portable-toilet.webp (1200x900, 4:3)
    imagePath: "/images/products/portable-toilet.webp",
    imageAlt: {
      en: "Hygienic portable toilet cabins for Saudi project sites",
      ar: "كبائن دورات مياه متنقلة صحية لمواقع العمل في السعودية",
    },
  },
  {
    id: "security-guard-rooms",
    slug: "security-guard-rooms",
    tabLabel: {
      en: "Security Guard Rooms",
      ar: "غرف الحراسة الأمنية",
    },
    title: {
      en: "Security Guard Rooms",
      ar: "غرف الحراسة الأمنية",
    },
    description: {
      en: "Strong and secure cabins for security personnel, providing clear site visibility and all-season protection at facility entrances.",
      ar: "كبائن قوية وآمنة لأفراد الأمن والحراسة توفر رؤية محيطية واضحة وحماية مريحة على مدار العام عند مداخل المنشآت والمواقع.",
    },
    useCases: {
      en: [
        "Multi-directional sliding windows for gate control",
        "Insulated walls & roof with electrical and AC fittings",
        "Easy crane or forklift relocation as site gates move",
      ],
      ar: [
        "نوافذ منزلقة متعددة الاتجاهات لمراقبة البوابات بوضوح",
        "جدران وسقف معزول مع تمديدات الكهرباء والتكييف",
        "سهولة النقل وإعادة التموضع مع تغيّر مداخل المشروع",
      ],
    },
    // TODO: Add real client photo at /public/images/products/security-guard-room.webp (1200x900, 4:3)
    imagePath: "/images/products/security-guard-room.webp",
    imageAlt: {
      en: "Prefabricated security guard room cabin at site entrance",
      ar: "غرفة حراسة أمنية جاهزة عند مدخل موقع عمل",
    },
  },
  {
    id: "mobile-food-cart-shops",
    slug: "mobile-food-cart-shops",
    tabLabel: {
      en: "Mobile Food Cart Shops",
      ar: "عربات ومحلات الطعام المتنقلة",
    },
    title: {
      en: "Mobile Food Cart Shops",
      ar: "عربات ومحلات الطعام المتنقلة",
    },
    description: {
      en: "Movable food carts for canteens, cafes and small businesses — custom-configured to launch F&B concepts quickly and attractively.",
      ar: "عربات وأكشاك طعام متنقلة للمقاصف والمقاهي والمشاريع الصغيرة، مصممة حسب الطلب لإطلاق نشاطك التجاري بسرعة ومظهر عصري.",
    },
    useCases: {
      en: [
        "Custom serving windows, awning flaps & exterior branding finish",
        "Worktop preparation counters, lighting & power distribution",
        "Ideal for specialty coffee kiosks, site canteens & roadside retail",
      ],
      ar: [
        "نوافذ خدمة ومظلات وتشطيبات خارجية تبرز هوية مشروعك",
        "أسطح تحضير داخلية وإضاءة ولوحة توزيع كهربائية",
        "مثالية لأكشاك القهوة المختصة ومقاصف المواقع والمشاريع",
      ],
    },
    // TODO: Add real client photo at /public/images/products/mobile-food-cart.webp (1200x900, 4:3)
    imagePath: "/images/products/mobile-food-cart.webp",
    imageAlt: {
      en: "Custom mobile food cart shop and cafe kiosk cabin",
      ar: "عربة طعام متنقلة وكشك مقهى مصنع حسب الطلب",
    },
  },
  {
    id: "customized-rooms",
    slug: "customized-rooms",
    tabLabel: {
      en: "Customized Rooms",
      ar: "الغرف المخصصة حسب الطلب",
    },
    title: {
      en: "Customized Rooms",
      ar: "الغرف المخصصة حسب الطلب",
    },
    description: {
      en: "Offices, clinics, prayer rooms, storage rooms and meeting rooms built to your exact floor plan and operational specification.",
      ar: "مكاتب وعيادات ميدانية ومصليات وغرف تخزين وقاعات اجتماعات تُصمّم وتُصنّع وفق مخططك ومتطلباتك التشغيلية الدقيقة.",
    },
    useCases: {
      en: [
        "Executive site offices, conference & engineering control rooms",
        "First-aid site clinics & dedicated insulated prayer rooms (masjid)",
        "Custom container conversions & specialized technical enclosures",
      ],
      ar: [
        "مكاتب إدارة المشاريع وقاعات الاجتماعات والتحكم الهندسي",
        "عيادات إسعافات أولية ومصليات جاهزة معزولة للمواقع",
        "تحويل الحاويات وتجهيز الغرف الفنية المتخصصة حسب الطلب",
      ],
    },
    // TODO: Add real client photo at /public/images/services/portable-cabin-fabrication.webp (1200x900, 4:3)
    imagePath: "/images/services/portable-cabin-fabrication.webp",
    imageAlt: {
      en: "Customized portable offices, prayer rooms, clinics and meeting cabins",
      ar: "غرف جاهزة مخصصة للمكاتب والعيادات والمصليات وقاعات الاجتماعات",
    },
  },
];
