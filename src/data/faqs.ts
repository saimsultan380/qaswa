import type { LocalizedText } from "./site";

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const faqs: FaqItem[] = [
  {
    id: "faq-delivery",
    question: {
      en: "How is delivery arranged to project sites in Saudi Arabia?",
      ar: "كيف يتم ترتيب توصيل الكرفانات والحاويات إلى مواقع المشاريع في المملكة؟",
    },
    answer: {
      en: "Based in Rabigh City, we coordinate transport and offloading logistics based on your site location, unit dimensions and order quantity. Share your city or site coordinates when requesting a quote so we can include accurate delivery scheduling.",
      ar: "انطلاقاً من مقرنا في مدينة رابغ، ننسق ترتيبات النقل والتنزيل وفق موقع مشروعك ومقاسات الوحدات والكمية المطلوبة. شاركنا اسم المدينة أو موقع المشروع عند طلب عرض السعر لتحديد جدول التوريد بدقة.",
    },
  },
  {
    id: "faq-customization",
    question: {
      en: "Can I customize the layout, rooms, doors and interior finishes?",
      ar: "هل يمكن تخصيص المخطط الداخلي وتوزيع الغرف والأبواب والتشطيبات؟",
    },
    answer: {
      en: "Yes. Through our Portable Cabin Fabrication service, we manufacture cabins and rooms to your exact requirements — including room partitions, window and door placement, thermal insulation, electrical points, lighting, plumbing and AC preparation.",
      ar: "نعم بالتأكيد. من خلال خدمة تصنيع الكرفانات، نقوم بتفصيل وتصنيع الوحدات حسب متطلباتك الدقيقة، شاملة التقسيمات الداخلية ومواقع الأبواب والنوافذ والعزل الحراري ونقاط الكهرباء والإضاءة والسباكة وتجهيزات التكييف.",
    },
  },
  {
    id: "faq-new-vs-used",
    question: {
      en: "Should I choose new or used portable cabins and shipping containers?",
      ar: "ما الفرق بين اختيار الوحدات الجديدة أو المستعملة، وأيهما أنسب لمشروعي؟",
    },
    answer: {
      en: "New units are ideal when you need bespoke layouts, specific branding or long-term permanent facilities. Used cabins and shipping containers are an economical, fast-turnaround choice for temporary site offices, storage or budget-conscious camp expansions — and we also buy surplus used cabins.",
      ar: "الوحدات الجديدة مثالية عندما تحتاج إلى تصميم مخصص بالكامل أو استخدام طويل الأمد بمواصفات محددة. أما الكرفانات والحاويات المستعملة فهي خيار اقتصادي وسريع التوفر للمكاتب المؤقتة والتخزين وتوسعة المخيمات ضمن ميزانية مرنة، كما نشتري أيضاً الكرفانات المستعملة الفائضة.",
    },
  },
  {
    id: "faq-sizes",
    question: {
      en: "What cabin and shipping container sizes are available?",
      ar: "ما هي المقاسات المتوفرة للكرفانات وحاويات الشحن؟",
    },
    answer: {
      en: "We supply standard shipping containers (such as 20ft and 40ft units) alongside portable cabins ranging from compact security guard rooms and single toilet units to large single-room, multi-room and double-storey modular buildings fabricated to custom dimensions.",
      ar: "نوفّر حاويات الشحن بالمقاسات القياسية المتعارف عليها (مثل 20 قدماً و40 قدماً)، بالإضافة إلى الكرفانات التي تبدأ من غرف الحراسة المدمجة ودورات المياه المفردة وصولاً إلى الغرف الواسعة والوحدات متعددة الغرف والمباني من طابقين بمقاسات مخصصة.",
    },
  },
  {
    id: "faq-installation",
    question: {
      en: "What site preparation is needed before unit delivery and placement?",
      ar: "ما التجهيزات المطلوبة في الموقع قبل استلام وتركيب الوحدات؟",
    },
    answer: {
      en: "Most single portable cabins and shipping containers require only a level, compacted surface or simple concrete blocks/pads with clear truck and crane access. Multi-unit or double-storey assemblies may require specific foundation pads and on-site connection, which we clarify during quoting.",
      ar: "معظم الكرفانات المفردة وحاويات الشحن لا تتطلب سوى أرضية مستوية وممهّدة أو قواعد خرسانية بسيطة مع مسار مناسب لدخول الشاحنة والرافعة. أما المجمعات المتصلة أو الوحدات ذات الطابقين فنوضّح متطلبات قواعدها وتجميعها أثناء إعداد عرض السعر.",
    },
  },
  {
    id: "faq-quote-process",
    question: {
      en: "How does the quote and ordering process work?",
      ar: "كيف تتم خطوات طلب عرض السعر وتأكيد الطلب؟",
    },
    answer: {
      en: "Simply contact us via WhatsApp, phone or email with the unit type, new or used preference, quantity and delivery location. We review stock or fabrication requirements, send a clear itemized quotation, and agree on production milestones and payment terms before dispatch.",
      ar: "تواصل معنا مباشرة عبر واتساب أو الهاتف أو البريد الإلكتروني مع تحديد نوع الوحدة (جديد أو مستعمل) والكمية وموقع التسليم. نراجع التوفر أو متطلبات التصنيع ونرسل لك عرض سعر واضح بالتفاصيل والمواعيد وآلية الدفع المتفق عليها قبل التنفيذ والتوريد.",
    },
  },
];
