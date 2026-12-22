import type { LocalizedText } from "./site";

export type ProductCategory =
  | "all"
  | "residential"
  | "office"
  | "utility"
  | "commercial";

export interface ProductItem {
  id: string;
  slug: string;
  category: Exclude<ProductCategory, "all">;
  name: LocalizedText;
  shortLine: LocalizedText;
  // REPLACE WITH REAL CLIENT DATA — Editable quick-spec dimensions shown on hover
  quickSpecs: {
    dimensions: LocalizedText;
    availability: LocalizedText;
    layout: LocalizedText;
  };
  imagePath: string;
  imageAlt: LocalizedText;
}

export const productCategories: {
  id: ProductCategory;
  label: LocalizedText;
}[] = [
  { id: "all", label: { en: "All", ar: "الكل" } },
  { id: "residential", label: { en: "Residential", ar: "سكني" } },
  { id: "office", label: { en: "Office", ar: "مكتبي" } },
  { id: "utility", label: { en: "Utility", ar: "خدمي" } },
  { id: "commercial", label: { en: "Commercial", ar: "تجاري" } },
];

export const products: ProductItem[] = [
  {
    id: "single-room-unit",
    slug: "single-room-unit",
    category: "residential",
    name: {
      en: "Single Room Unit",
      ar: "وحدة غرفة مفردة",
    },
    shortLine: {
      en: "Self-contained insulated cabin ideal for staff accommodation or standalone site rooms.",
      ar: "وحدة معزولة ومستقلة مثالية لسكن الأفراد أو الغرف الميدانية المنفصلة.",
    },
    // REPLACE WITH REAL CLIENT DATA
    quickSpecs: {
      dimensions: {
        en: "Custom / Standard (e.g. 6.0m × 3.0m)",
        ar: "قياسي أو مخصص (مثل 6.0م × 3.0م)",
      },
      availability: {
        en: "New & Used",
        ar: "جديد ومستعمل",
      },
      layout: {
        en: "Open room · Optional attached bath",
        ar: "غرفة مستقلة · خيار دورة مياه ملحقة",
      },
    },
    // TODO: Add real client photo at /public/images/products/single-room-unit.webp (900x675, 4:3)
    imagePath: "/images/products/single-room-unit.webp",
    imageAlt: {
      en: "Qaswa Single Room Unit portable cabin",
      ar: "كرفان وحدة غرفة مفردة من قسوة",
    },
  },
  {
    id: "multi-room-unit",
    slug: "multi-room-unit",
    category: "residential",
    name: {
      en: "Multi Room Unit",
      ar: "وحدة متعددة الغرف",
    },
    shortLine: {
      en: "Partitioned multi-room cabin engineered for housing camps and shared team quarters.",
      ar: "كرفان مقسّم إلى عدة غرف مخصص لمخيمات السكن وإقامة فرق العمل.",
    },
    // REPLACE WITH REAL CLIENT DATA
    quickSpecs: {
      dimensions: {
        en: "Custom / Standard (e.g. 12.0m × 3.6m)",
        ar: "قياسي أو مخصص (مثل 12.0م × 3.6م)",
      },
      availability: {
        en: "New & Used",
        ar: "جديد ومستعمل",
      },
      layout: {
        en: "2–4 rooms · Separate or corridor entry",
        ar: "2–4 غرف · مداخل مستقلة أو ممر داخلي",
      },
    },
    // TODO: Add real client photo at /public/images/products/multi-room-unit.webp (900x675, 4:3)
    imagePath: "/images/products/multi-room-unit.webp",
    imageAlt: {
      en: "Qaswa Multi Room Unit portable housing cabin",
      ar: "وحدة كرفان متعددة الغرف لسكن العاملين من قسوة",
    },
  },
  {
    id: "double-storey-unit",
    slug: "double-storey-unit",
    category: "residential",
    name: {
      en: "Double Storey Unit",
      ar: "وحدة من طابقين",
    },
    shortLine: {
      en: "Two-level modular cabin assembly maximizing accommodation or office capacity on tight footprints.",
      ar: "مبنى معياري من طابقين يضاعف السعة الاستيعابية للسكن أو المكاتب في المساحات المحدودة.",
    },
    // REPLACE WITH REAL CLIENT DATA
    quickSpecs: {
      dimensions: {
        en: "Modular stacked · External steel staircase",
        ar: "تركيب طابقين · درج فولاذي وممر خارجي",
      },
      availability: {
        en: "Custom Built & Stock",
        ar: "تصنيع حسب الطلب ومخزون",
      },
      layout: {
        en: "Multi-unit upper & lower deck",
        ar: "وحدات علوية وسفلية متكاملة",
      },
    },
    // TODO: Add real client photo at /public/images/products/double-storey-unit.webp (900x675, 4:3)
    imagePath: "/images/products/double-storey-unit.webp",
    imageAlt: {
      en: "Qaswa Double Storey Unit modular portable building with external stairs",
      ar: "مبنى جاهز من طابقين مع درج خارجي من قسوة",
    },
  },
  {
    id: "office-cabin",
    slug: "office-cabin",
    category: "office",
    name: {
      en: "Office Cabin",
      ar: "كرفان مكتبي",
    },
    shortLine: {
      en: "Bright, air-conditioned portable workspaces for engineers, site management and meetings.",
      ar: "مساحات عمل متنقلة مريحة ومهيأة للتكييف للمهندسين وإدارة المشاريع والاجتماعات.",
    },
    // REPLACE WITH REAL CLIENT DATA
    quickSpecs: {
      dimensions: {
        en: "Custom / Standard (e.g. 6.0m–12.0m × 3.0m)",
        ar: "قياسي أو مخصص (مثل 6.0م–12.0م × 3.0م)",
      },
      availability: {
        en: "New & Used",
        ar: "جديد ومستعمل",
      },
      layout: {
        en: "Open workstations · Manager room · Pantry option",
        ar: "مكاتب مفتوحة · غرفة مدير · خيار بوفيه",
      },
    },
    // TODO: Add real client photo at /public/images/products/office-cabin.webp (900x675, 4:3)
    imagePath: "/images/products/office-cabin.webp",
    imageAlt: {
      en: "Qaswa portable Office Cabin for construction and industrial sites",
      ar: "كرفان مكتبي جاهز للمواقع الهندسية والصناعية من قسوة",
    },
  },
  {
    id: "portable-toilet",
    slug: "portable-toilet",
    category: "utility",
    name: {
      en: "Portable Toilet",
      ar: "دورة مياه متنقلة",
    },
    shortLine: {
      en: "Hygienic, washable single or multi-stall toilet and shower cabins built for heavy site use.",
      ar: "وحدات دورات مياه ومغاسل صحية سهلة التنظيف بمقصورة مفردة أو متعددة للمواقع.",
    },
    // REPLACE WITH REAL CLIENT DATA
    quickSpecs: {
      dimensions: {
        en: "Single cubicle or multi-stall bank",
        ar: "وحدة مفردة أو مجمع مقصورات متعدد",
      },
      availability: {
        en: "New & Used",
        ar: "جديد ومستعمل",
      },
      layout: {
        en: "Plumbing-ready · Ventilation & non-slip floor",
        ar: "سباكة جاهزة · تهوية وأرضيات مقاومة للانزلاق",
      },
    },
    // TODO: Add real client photo at /public/images/products/portable-toilet.webp (900x675, 4:3)
    imagePath: "/images/products/portable-toilet.webp",
    imageAlt: {
      en: "Qaswa Portable Toilet cabin unit",
      ar: "وحدة دورة مياه متنقلة جاهزة من قسوة",
    },
  },
  {
    id: "security-guard-room",
    slug: "security-guard-room",
    category: "utility",
    name: {
      en: "Security Guard Room",
      ar: "غرفة حراسة أمنية",
    },
    shortLine: {
      en: "Compact, high-visibility guard cabins designed for gatehouses, checkpoints and perimeters.",
      ar: "غرف حراسة متينة برؤية محيطية واضحة للبوابات ونقاط التفتيش ومداخل المنشآت.",
    },
    // REPLACE WITH REAL CLIENT DATA
    quickSpecs: {
      dimensions: {
        en: "Compact footprint (e.g. 2.0m × 2.0m / 3.0m × 2.4m)",
        ar: "مقاسات مدمجة (مثل 2.0م × 2.0م / 3.0م × 2.4م)",
      },
      availability: {
        en: "New & Used",
        ar: "جديد ومستعمل",
      },
      layout: {
        en: "Multi-side windows · AC & power outlets",
        ar: "نوافذ متعددة الاتجاهات · تجهيز تكييف وكهرباء",
      },
    },
    // TODO: Add real client photo at /public/images/products/security-guard-room.webp (900x675, 4:3)
    imagePath: "/images/products/security-guard-room.webp",
    imageAlt: {
      en: "Qaswa Security Guard Room cabin with panoramic windows",
      ar: "غرفة حراسة أمنية جاهزة بنوافذ واسعة من قسوة",
    },
  },
  {
    id: "mobile-food-cart",
    slug: "mobile-food-cart",
    category: "commercial",
    name: {
      en: "Mobile Food Cart",
      ar: "عربة طعام متنقلة",
    },
    shortLine: {
      en: "Custom-fabricated serving kiosks and movable food carts for cafes, canteens and retail startups.",
      ar: "عربات وأكشاك طعام متنقلة مصممة للمقاهي والمقاصف والمشاريع التجارية الصغيرة.",
    },
    // REPLACE WITH REAL CLIENT DATA
    quickSpecs: {
      dimensions: {
        en: "Custom kiosk / towable or skid-mounted",
        ar: "كشك أو عربة بمقاسات مخصصة حسب النشاط",
      },
      availability: {
        en: "Custom Built & Ready Units",
        ar: "تصنيع حسب الطلب ووحدات جاهزة",
      },
      layout: {
        en: "Serving hatch · Counter & electrical distribution",
        ar: "نافذة تقديم · كاونتر وتمديدات كهربائية",
      },
    },
    // TODO: Add real client photo at /public/images/products/mobile-food-cart.webp (900x675, 4:3)
    imagePath: "/images/products/mobile-food-cart.webp",
    imageAlt: {
      en: "Qaswa Mobile Food Cart shop cabin for cafes and canteens",
      ar: "عربة وكشك طعام متنقل للمقاهي والمشاريع من قسوة",
    },
  },
  {
    id: "storage-room",
    slug: "storage-room",
    category: "utility",
    name: {
      en: "Storage Room",
      ar: "غرفة تخزين",
    },
    shortLine: {
      en: "Secure, weather-protected portable storage cabins and container units for tools and inventory.",
      ar: "غرف وحاويات تخزين محكمة لحماية المعدات والأدوات والمواد في مواقع المشاريع.",
    },
    // REPLACE WITH REAL CLIENT DATA
    quickSpecs: {
      dimensions: {
        en: "Cabin or 20ft / 40ft container format",
        ar: "كرفان تخزين أو حاوية 20 / 40 قدم",
      },
      availability: {
        en: "New & Used",
        ar: "جديد ومستعمل",
      },
      layout: {
        en: "Reinforced doors · Heavy floor load capacity",
        ar: "أبواب مقوّاة · أرضيات عالية التحمل",
      },
    },
    // TODO: Add real client photo at /public/images/products/storage-room.webp (900x675, 4:3)
    imagePath: "/images/products/storage-room.webp",
    imageAlt: {
      en: "Qaswa heavy-duty portable Storage Room and container unit",
      ar: "غرفة ووحدة تخزين متنقلة للمعدات والمواد من قسوة",
    },
  },
];
