export type Language = 'en' | 'ar';

export interface MetricItem {
  id: string;
  numericValue: number;
  suffix: string;
  label: string;
}

export interface RolePhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface ExperienceRole {
  id: string;
  sector: string;
  cityLabel: string;
  role: string;
  shortTitle: string;
  organization: string;
  period: string;
  keySpec: string;
  summary: string;
  scopeHighlights: string[];
  bullets: string[];
  statusNote?: string;
  coverImage?: string;
  coverAlt?: string;
  gallery?: RolePhoto[];
}

export interface LanguageProficiency {
  name: string;
  level: string;
}

export interface CandidateDetailItem {
  label: string;
  value: string;
  accent?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
  ltrItems?: boolean;
}

export interface CvContent {
  meta: {
    pageTitle: string;
    brandName: string;
    brandRole: string;
    langLabel: string;
  };
  hero: {
    subtitle: string;
    downloadCvCta: string;
    portrait: string;
    portraitAlt: string;
    summary: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappHref: string;
    whatsappLabel: string;
    linkedinUrl: string;
    linkedinLabel: string;
    email: string;
    locationBrief: string;
    mobilityBrief: string;
  };
  metrics: MetricItem[];
  experience: {
    sectionTitle: string;
    sectionSubtitle: string;
    periodRange: string;
    viewScopeLabel: string;
    closeModalLabel: string;
    specLabel: string;
    scopeHeading: string;
    responsibilitiesHeading: string;
    galleryHeading: string;
    photosLabel: string;
    prevPhotoLabel: string;
    nextPhotoLabel: string;
    roles: ExperienceRole[];
  };
  sidebar: {
    skillsTitle: string;
    skillGroups: SkillGroup[];
    technicalSkillsTitle: string;
    technicalSkills: string[];
    softwareTitle: string;
    softwareTools: string[];
    educationTitle: string;
    degree: string;
    university: string;
    gradYears: string;
    personalTitle: string;
    personalDetails: CandidateDetailItem[];
    languagesTitle: string;
    languages: LanguageProficiency[];
  };
  contact: {
    sectionTitle: string;
    readyLine: string;
    phoneLabel: string;
    emailLabel: string;
    locationValue: string;
    downloadCvLabel: string;
  };
  footer: {
    copy: string;
    location: string;
  };
}

export const PORTRAIT_IMAGE_PATH = './assets/aistudio/Professional_LinkedIn_Portrait_6eeb8b54.webp';

export const CV_PDF_PATHS: Record<Language, { href: string; filename: string }> = {
  en: {
    href: './cv/Ahmed_Ammar_CV_EN.pdf',
    filename: 'Ahmed_Ammar_CV_EN.pdf',
  },
  ar: {
    href: './cv/Ahmed_Ammar_CV_AR.pdf',
    filename: 'Ahmed_Ammar_CV_AR.pdf',
  },
};

const AL_HANEEM_PHOTOS = {
  outdoorPool: './assets/aistudio/WhatsApp_Image_2026-12-24_at_5.52.00_PM_4e3db5b3.webp',
  poolRebarMep: './assets/aistudio/WhatsApp_Image_2026-12-24_at_5.52.00_PM__2__e527dd25.webp',
  indoorPool: './assets/aistudio/WhatsApp_Image_2026-12-24_at_5.52.02_PM_be3df961.webp',
  dualPoolDeck: './assets/aistudio/WhatsApp_Image_2026-12-24_at_5.52.02_PM__1__6fd0519f.webp',
  buildingMasonry: './assets/aistudio/WhatsApp_Image_2026-12-24_at_5.52.00_PM__1__b59eb64c.webp',
} as const;

const BASRA_PHOTOS = {
  aerialExcavation: './assets/aistudio/basra_aerial_excavation.webp',
} as const;

const MUHAJ_PHOTOS = {
  frontElevation: './assets/aistudio/WhatsApp_Image_2026-12-24_at_5.31.46_PM_27fbfb44.webp',
  adminWoodFacade: './assets/aistudio/WhatsApp_Image_2026-12-24_at_5.31.50_PM__1__2d68c3f4.webp',
  residentialBlock: './assets/aistudio/WhatsApp_Image_2026-12-24_at_5.31.49_PM__2__896ce1d2.webp',
  serviceSlateFacade: './assets/aistudio/WhatsApp_Image_2026-12-24_at_5.31.48_PM__1__606d7c10.webp',
  spiralStairRear: './assets/aistudio/WhatsApp_Image_2026-12-24_at_5.31.50_PM__2__b3d63a97.webp',
  claddingExecution: './assets/aistudio/WhatsApp_Image_2026-12-24_at_5.31.51_PM__4__70bdc36a.webp',
} as const;

export const CV_DATA: Record<Language, CvContent> = {
  en: {
    meta: {
      pageTitle: 'Ahmed Ammar — Civil Engineer CV',
      brandName: 'Ahmed Ammar',
      brandRole: 'Civil Engineer',
      langLabel: 'Switch language',
    },
    hero: {
      subtitle:
        '2+ years supervising residential, commercial, industrial, and military sites across Baghdad, Hillah, Basra, and Al Tajy. Proven execution across 18 raft foundations, 154 structural columns, full BOQ takeoffs, concrete QC, and finishing handover.',
      downloadCvCta: 'Download CV',
      portrait: PORTRAIT_IMAGE_PATH,
      portraitAlt: 'Portrait of Ahmed Ammar, Civil Engineer',
      summary:
        'Civil Engineer with 2+ years of site experience across residential, commercial, industrial, and military projects in Baghdad, Hillah, Basra, and Al Tajy. Experienced in raft foundations, structural reinforcement supervision, concrete quality control, complete BOQ quantity estimation, and full finishing works.',
      phoneDisplay: '+964 770 589 2772',
      phoneHref: 'tel:+9647705892772',
      whatsappHref: 'https://wa.me/9647705892772',
      whatsappLabel: 'WhatsApp',
      linkedinUrl: 'https://www.linkedin.com/in/ahmed-ammar-000686388/',
      linkedinLabel: 'LinkedIn',
      email: '3hmed3mm3r2002@gmail.com',
      locationBrief: 'Adhamiya, Baghdad, Iraq',
      mobilityBrief: "Own Car & Valid Driver's License",
    },
    metrics: [
      { id: 'years', numericValue: 2, suffix: '+', label: 'Years Site Experience' },
      { id: 'rafts', numericValue: 18, suffix: '', label: 'Raft Foundations Supervised' },
      { id: 'columns', numericValue: 154, suffix: '', label: 'Structural Columns Supervised' },
      { id: 'cities', numericValue: 4, suffix: '', label: 'Cities (Baghdad, Hillah, Basra, Al Tajy)' },
    ],
    experience: {
      sectionTitle: 'Work Experience',
      sectionSubtitle: 'Click any role card to inspect full site responsibilities and deliverables.',
      periodRange: '2023 – 2026',
      viewScopeLabel: 'Full technical scope',
      closeModalLabel: 'Close role details',
      specLabel: 'Key Technical Spec',
      scopeHeading: 'Deliverables & Scope',
      responsibilitiesHeading: 'Verified Site Responsibilities',
      galleryHeading: 'Site Photography',
      photosLabel: 'Photos',
      prevPhotoLabel: 'Previous site photo',
      nextPhotoLabel: 'Next site photo',
      roles: [
        {
          id: 'r1',
          sector: 'RESIDENTIAL & COMMERCIAL',
          cityLabel: 'Baghdad',
          role: 'Site Engineer',
          shortTitle: 'Al-Haneem Architecture & Construction',
          organization: 'Al-Haneem Architecture and Construction',
          period: '05/2026 – 11/2026',
          keySpec: 'Recreational Farms & Pools · Residential Villas · Commercial Building',
          summary:
            'Directed on-site execution of recreational farm developments with swimming pools in Abu Ghraib, alongside residential villas and a commercial building.',
          scopeHighlights: ['Recreational Farms & Pools', 'Residential Villas', 'Commercial Building'],
          bullets: [
            'Directed on-site execution of recreational farm developments, including swimming pool construction, in the Abu Ghraib area of Baghdad.',
            'Supervised structural and finishing site execution across residential villa construction.',
            'Supervised construction execution on a multi-purpose commercial building.',
          ],
          coverImage: AL_HANEEM_PHOTOS.outdoorPool,
          coverAlt: 'Completed recreational farm swimming pool with architectural shade sails in Baghdad',
          gallery: [
            {
              src: AL_HANEEM_PHOTOS.outdoorPool,
              alt: 'Recreational farm swimming pool with blue mosaic tiling, shade sails, and deck drainage',
              caption: 'Recreational Farm Pool — Mosaic Tiling, Shade Sails & Deck Drainage',
            },
            {
              src: AL_HANEEM_PHOTOS.poolRebarMep,
              alt: 'Swimming pool structural rebar reinforcement mesh, embedded MEP piping, and optical level',
              caption: 'Pool Structural Execution — Rebar Reinforcement, MEP Piping & Leveling',
            },
            {
              src: AL_HANEEM_PHOTOS.indoorPool,
              alt: 'Indoor heated swimming pool with moisture-resistant wall and ceiling lining',
              caption: 'Indoor Pool Facility — Moisture-Resistant Wall Lining & Mosaic Finishing',
            },
            {
              src: AL_HANEEM_PHOTOS.dualPoolDeck,
              alt: 'Circular plunge pool and main rectangular swimming pool deck tiling',
              caption: 'Dual Pool & Circular Plunge Deck — Mosaic & Exterior Deck Finishing',
            },
            {
              src: AL_HANEEM_PHOTOS.buildingMasonry,
              alt: 'Two-story brick masonry and reinforced concrete slab structural execution with shoring',
              caption: 'Multi-Story Building Execution — Brick Masonry, RC Slab & Shoring',
            },
          ],
        },
        {
          id: 'r2',
          sector: 'INDUSTRIAL INFRASTRUCTURE',
          cityLabel: 'Basra',
          role: 'Site Engineer',
          shortTitle: 'Industrial Wastewater Treatment Plant',
          organization: 'Industrial Wastewater Treatment Plant',
          period: '01/2026 – 03/2026',
          keySpec: '6 Tank Rafts · 36 m Avg. Ø · 6 m Below NGL · 95% Compaction',
          summary:
            'Supervised deep excavation and verified 95% code-compliant sub-base compaction across six large-diameter industrial wastewater tank raft foundations.',
          scopeHighlights: ['6 Tank Rafts (36 m Ø)', '6 m Depth Below NGL', '95% Sub-base Compaction'],
          bullets: [
            'Supervised deep excavation of 6 circular raft foundations for wastewater tanks, each averaging 36 m in diameter and 6 m depth below NGL.',
            'Verified sub-base compaction for every raft foundation to confirm compliance with the 95% code requirement.',
          ],
          statusNote: 'Project suspended due to regional security situation',
          coverImage: BASRA_PHOTOS.aerialExcavation,
          coverAlt: 'Industrial Wastewater Treatment Plant deep excavation site in Basra',
          gallery: [
            {
              src: BASRA_PHOTOS.aerialExcavation,
              alt: 'Industrial Wastewater Treatment Plant deep excavation site in Basra',
            },
          ],
        },
        {
          id: 'r3',
          sector: 'MILITARY HEADQUARTERS',
          cityLabel: 'Al Tajy',
          role: 'Site Engineer',
          shortTitle: 'Command Headquarters, Al Tajy Camp',
          organization: "i'imar Al Khayrat Co. — Command Headquarters Project, Al Tajy Camp",
          period: '07/2025 – 12/2025',
          keySpec: '12 Raft Foundations · 154 Columns Rebar · AutoCAD Shop Drawings',
          summary:
            'Supervised excavation, reinforcement, and casting of 12 raft foundations, 154 structural columns, AutoCAD masonry shop drawings, and site infrastructure.',
          scopeHighlights: ['12 Raft Foundations', '154 Columns Rebar', 'AutoCAD Shop Drawings'],
          bullets: [
            'Supervised excavation, steel reinforcement inspection, and concrete casting across 12 raft foundations.',
            'Supervised structural rebar execution for 154 columns in alignment with approved drawings.',
            'Produced AutoCAD shop drawings for brickwork below and above the concrete layout.',
            'Oversaw site infrastructure execution across the project compound.',
          ],
          statusNote: 'Project suspended due to client funding',
        },
        {
          id: 'r4',
          sector: 'RESIDENTIAL & SERVICE COMPLEX',
          cityLabel: 'Hillah',
          role: 'Site Engineer',
          shortTitle: '6 Residential & Service Buildings — Muhaj Factory',
          organization:
            'Construction Tower Company — 6 Residential & Service Buildings, Muhaj Steel Rebar Factory (Hillah)',
          period: '08/2024 – 06/2025',
          keySpec: '6 Buildings · Full Pre-Construction BOQ · Concrete QC & Handover',
          summary:
            'Owned full-cycle site supervision, complete BOQ quantity takeoffs for all 6 buildings, concrete QC testing, and complete finishing works through handover.',
          scopeHighlights: ['6 Residential & Service Buildings', 'Full Building BOQ', 'Concrete QC & Finishing'],
          bullets: [
            'Managed and supervised all site work items to ensure strict adherence to structural plans, technical specifications, and code.',
            'Estimated quantities for every work item prior to mobilization, producing a complete BOQ for each building.',
            'Performed concrete quality control testing including temperature, slump, and cube compressive strength verification.',
            'Directed all finishing works to project completion: tiling, screeding, plastering, porcelain installation, flooring, and roof waterproofing.',
          ],
          coverImage: MUHAJ_PHOTOS.frontElevation,
          coverAlt: 'Completed modern residential and service building at Muhaj Factory in Hillah',
          gallery: [
            {
              src: MUHAJ_PHOTOS.frontElevation,
              alt: 'Completed 2-story residential and service building front elevation in Hillah',
              caption: 'Residential & Service Building — Completed Front Elevation & Stone Cladding',
            },
            {
              src: MUHAJ_PHOTOS.adminWoodFacade,
              alt: '3-story administrative building with wood-grain porcelain cladding and glazing',
              caption: '3-Story Administrative Building — Wood-Grain Cladding & Aluminum Glazing',
            },
            {
              src: MUHAJ_PHOTOS.residentialBlock,
              alt: 'Multi-story residential block completed exterior facade at Muhaj Factory',
              caption: 'Multi-Story Residential Block — Exterior Finishing & Glazed Stair Cores',
            },
            {
              src: MUHAJ_PHOTOS.serviceSlateFacade,
              alt: 'Executive service building with dark slate and warm stone exterior finishes',
              caption: 'Executive Service Building — Dark Slate & Porcelain Stone Facade',
            },
            {
              src: MUHAJ_PHOTOS.spiralStairRear,
              alt: 'Rear elevation featuring external steel spiral emergency staircase and facade cladding',
              caption: 'Rear Elevation — External Steel Spiral Emergency Staircase & Finishes',
            },
            {
              src: MUHAJ_PHOTOS.claddingExecution,
              alt: 'Active exterior porcelain cladding and finishing supervision on site in Hillah',
              caption: 'Active Site Supervision — Exterior Porcelain Cladding & Finishing Stage',
            },
          ],
        },
        {
          id: 'r5',
          sector: 'RESIDENTIAL COMPLEX · INTERNSHIP',
          cityLabel: 'Baghdad',
          role: 'Site Engineer — Internship',
          shortTitle: 'Al-Rehab Residential Complex',
          organization: 'Construction Tower Company — Al-Rehab Residential Complex',
          period: '08/2023 – 02/2024',
          keySpec: 'Surveying & Earthwork · Dewatering & Formwork · Concrete QC',
          summary:
            'Supported senior site engineers across surveying, earthwork, dewatering, formwork inspection, and concrete quality control testing.',
          scopeHighlights: ['Surveying & Earthwork', 'Dewatering & Formwork', 'Concrete Quality Control'],
          bullets: [
            'Gained hands-on site supervision experience alongside senior civil engineers on a multi-building residential complex.',
            'Assisted with site surveying, earthwork execution, dewatering operations, and formwork inspection.',
            'Performed concrete quality control testing including temperature, slump, and cube strength sampling.',
          ],
        },
      ],
    },
    sidebar: {
      skillsTitle: 'Core Skills & Tools',
      skillGroups: [
        {
          id: 'site-execution',
          title: 'Site Execution',
          items: [
            'Site Supervision',
            'Raft Foundations',
            'Surveying & Earthwork',
            'Finishing & Waterproofing',
          ],
        },
        {
          id: 'quality-control',
          title: 'Quality Control',
          items: [
            'Concrete Slump Test',
            'Concrete Temperature',
            'Compressive Test Cubes',
          ],
        },
        {
          id: 'quantities-drawings',
          title: 'Quantities & Drawings',
          items: [
            'BOQ & Quantity Takeoff',
            'AutoCAD Shop Drawings',
            'AI-Assisted BOQ & Reporting',
          ],
        },
        {
          id: 'software-automation',
          title: 'Software & Automation',
          items: [
            'AutoCAD',
            'MS Project',
            'Microsoft Excel',
            'AI Workflow Automation',
          ],
        },
      ],
      technicalSkillsTitle: 'Site & Structural Capabilities',
      technicalSkills: [
        'Site Supervision',
        'Raft Foundations',
        'BOQ & Quantity Takeoff',
        'Concrete QC (Slump, Temp & Cubes)',
        'AutoCAD Shop Drawings',
        'Finishing & Waterproofing',
        'Surveying & Earthwork',
        'AI-Assisted BOQ & Site Reporting',
      ],
      softwareTitle: 'Software & Automation',
      softwareTools: ['AutoCAD', 'MS Project', 'Microsoft Excel', 'AI Workflow Automation'],
      educationTitle: 'Education',
      degree: 'Bachelor in Civil Engineering',
      university: 'University of Baghdad — Baghdad, Iraq',
      gradYears: '2020 – 2024',
      personalTitle: 'Availability & Logistics',
      personalDetails: [
        { label: 'Availability', value: 'Immediate — Baghdad & Remote / Camp Sites', accent: true },
        { label: 'Site Mobility', value: "Own Car & Valid Driver's License", accent: true },
        { label: 'Home Address', value: 'Adhamiya, Baghdad, Iraq' },
        { label: 'Age', value: '24 (Born 4/1/2002)' },
      ],
      languagesTitle: 'Languages',
      languages: [
        { name: 'Arabic', level: 'Native' },
        { name: 'English', level: 'Fluent' },
      ],
    },
    contact: {
      sectionTitle: 'Ready to Mobilize',
      readyLine:
        'Available immediately for Site Civil Engineer roles in Baghdad and across Iraq—including industrial, residential, commercial, and camp-based projects.',
      phoneLabel: 'Direct Phone',
      emailLabel: 'Email',
      locationValue: 'Adhamiya, Baghdad, Iraq',
      downloadCvLabel: 'Download PDF CV',
    },
    footer: {
      copy: 'Ahmed Ammar — Civil Engineer',
      location: 'Adhamiya, Baghdad, Iraq',
    },
  },
  ar: {
    meta: {
      pageTitle: 'أحمد عمار — مهندس مدني',
      brandName: 'أحمد عمار',
      brandRole: 'مهندس مدني',
      langLabel: 'تبديل اللغة',
    },
    hero: {
      subtitle:
        'خبرة موقعية تزيد عن سنتين في الإشراف على المشاريع السكنية والتجارية والصناعية والعسكرية في بغداد والحلة والبصرة والتاجي. خبرة عملية موثّقة في 18 أساساً حصيرياً، و154 عموداً إنشائياً، وإعداد جداول الكميات (BOQ)، وضبط جودة الخرسانة وأعمال الإنهاءات.',
      downloadCvCta: 'تحميل السيرة الذاتية',
      portrait: PORTRAIT_IMAGE_PATH,
      portraitAlt: 'صورة شخصية للمهندس المدني أحمد عمار',
      summary:
        'مهندس مدني بخبرة موقعية تزيد عن سنتين في المشاريع السكنية والتجارية والصناعية والعسكرية في بغداد والحلة والبصرة والتاجي. متمكن في تنفيذ الأسس الحصيرية، والإشراف على التسليح، وضبط جودة الخرسانة، وتخمين الكميات (BOQ)، وأعمال الإنهاءات.',
      phoneDisplay: '+964 770 589 2772',
      phoneHref: 'tel:+9647705892772',
      whatsappHref: 'https://wa.me/9647705892772',
      whatsappLabel: 'واتساب',
      linkedinUrl: 'https://www.linkedin.com/in/ahmed-ammar-000686388/',
      linkedinLabel: 'لينكدإن',
      email: '3hmed3mm3r2002@gmail.com',
      locationBrief: 'الأعظمية، بغداد، العراق',
      mobilityBrief: 'سيارة خاصة ورخصة قيادة سارية',
    },
    metrics: [
      { id: 'years', numericValue: 2, suffix: '+', label: 'سنوات خبرة ميدانية' },
      { id: 'rafts', numericValue: 18, suffix: '', label: 'أساساً حصيرياً تحت الإشراف' },
      { id: 'columns', numericValue: 154, suffix: '', label: 'عموداً إنشائياً تحت الإشراف' },
      { id: 'cities', numericValue: 4, suffix: '', label: 'مدن (بغداد، الحلة، البصرة، التاجي)' },
    ],
    experience: {
      sectionTitle: 'الخبرات العملية',
      sectionSubtitle: 'اضغط على أي بطاقة لاستعراض كامل المهام والمسؤوليات الفنية.',
      periodRange: '2023 – 2026',
      viewScopeLabel: 'التفاصيل الفنية الكاملة',
      closeModalLabel: 'إغلاق تفاصيل الخبرة',
      specLabel: 'المواصفات الفنية الرئيسية',
      scopeHeading: 'نطاق العمل والمخرجات',
      responsibilitiesHeading: 'المهام والمسؤوليات الميدانية',
      galleryHeading: 'صور من موقع العمل',
      photosLabel: 'صور',
      prevPhotoLabel: 'الصورة السابقة',
      nextPhotoLabel: 'الصورة التالية',
      roles: [
        {
          id: 'r1',
          sector: 'مشاريع سكنية وتجارية',
          cityLabel: 'بغداد',
          role: 'مهندس موقع',
          shortTitle: 'شركة الحنيم للعمارة والمقاولات',
          organization: 'شركة الحنيم للعمارة والمقاولات',
          period: '05/2026 – 11/2026',
          keySpec: 'مزارع ترفيهية ومسابح · فلل سكنية · مبنى تجاري',
          summary:
            'قيادة التنفيذ الموقعي لمشاريع مزارع ترفيهية مع مسابح في أبو غريب، إلى جانب الإشراف على تنفيذ فلل سكنية ومبنى تجاري.',
          scopeHighlights: ['مزارع ترفيهية ومسابح', 'فلل سكنية', 'مبنى تجاري'],
          bullets: [
            'قيادة التنفيذ الموقعي لمشاريع مزارع ترفيهية متكاملة، بما يشمل إنشاء المسابح، في منطقة أبو غريب ببغداد.',
            'الإشراف على التنفيذ الإنشائي وأعمال الإنهاءات لمشاريع الفلل السكنية.',
            'الإشراف على أعمال تنفيذ مبنى تجاري متعدد الاستخدامات.',
          ],
          coverImage: AL_HANEEM_PHOTOS.outdoorPool,
          coverAlt: 'مسبح مزرعة ترفيهية مكتمل مع مظلات معمارية في بغداد',
          gallery: [
            {
              src: AL_HANEEM_PHOTOS.outdoorPool,
              alt: 'مسبح مزرعة ترفيهية بتطبيق الموزاييك الأزرق والمظلات وقنوات تصريف السطح',
              caption: 'مسبح مزرعة ترفيهية — تطبيق الموزاييك والمظلات وتصريف السطح',
            },
            {
              src: AL_HANEEM_PHOTOS.poolRebarMep,
              alt: 'أعمال التسليح الإنشائي للمسبح مع تمديدات الأنابيب وجهاز المساحة',
              caption: 'التنفيذ الإنشائي للمسبح — التسليح وتمديدات الأنابيب وضبط المناسيب',
            },
            {
              src: AL_HANEEM_PHOTOS.indoorPool,
              alt: 'مسبح داخلي مع ألواح مقاومة للرطوبة للجدران والسقف وتغليف الموزاييك',
              caption: 'المسبح الداخلي — ألواح مقاومة الرطوبة وأعمال تغليف الموزاييك',
            },
            {
              src: AL_HANEEM_PHOTOS.dualPoolDeck,
              alt: 'مسبح رئيسي وحوض دائري مع أعمال التبليط والإنهاءات المعمارية',
              caption: 'المسبح الرئيسي والحوض الدائري — أعمال التبليط والإنهاءات المعمارية',
            },
            {
              src: AL_HANEEM_PHOTOS.buildingMasonry,
              alt: 'تنفيذ مبنى من طابقين بأعمال البناء بالطابوق والصب الخرساني والقوالب',
              caption: 'تنفيذ مبنى متعدد الطوابق — أعمال البناء بالطابوق والصب الخرساني والقوالب',
            },
          ],
        },
        {
          id: 'r2',
          sector: 'بنى تحتية صناعية',
          cityLabel: 'البصرة',
          role: 'مهندس موقع',
          shortTitle: 'محطة معالجة مياه الصرف الصناعي',
          organization: 'محطة معالجة مياه الصرف الصناعي',
          period: '01/2026 – 03/2026',
          keySpec: '6 أسس حصيرية · قطر 36 م · عمق 6 م تحت NGL · حدل 95%',
          summary:
            'الإشراف على الحفر العميق والتحقق من حدل طبقة ما تحت الأساس بنسبة 95% لستة أسس حصيرية دائرية كبيرة لخزانات المياه العادمة.',
          scopeHighlights: ['6 أسس حصيرية (قطر 36 م)', 'عمق 6 م تحت NGL', 'حدل بنسبة 95%'],
          bullets: [
            'الإشراف على أعمال الحفر العميق لـ 6 أسس حصيرية دائرية لخزانات المياه العادمة، بمتوسط قطر 36 متراً وعمق 6 أمتار تحت منسوب الأرض الطبيعية (NGL).',
            'التحقق من حدل طبقة ما تحت الأساس (Sub-base) لكل حصيرة وضمان مطابقتها للمتطلب القياسي (95%).',
          ],
          statusNote: 'توقف المشروع بسبب الوضع الأمني الإقليمي',
          coverImage: BASRA_PHOTOS.aerialExcavation,
          coverAlt: 'موقع أعمال الحفر العميق لمحطة معالجة مياه الصرف الصناعي في البصرة',
          gallery: [
            {
              src: BASRA_PHOTOS.aerialExcavation,
              alt: 'موقع أعمال الحفر العميق لمحطة معالجة مياه الصرف الصناعي في البصرة',
            },
          ],
        },
        {
          id: 'r3',
          sector: 'مشروع مقر قيادة عسكري',
          cityLabel: 'التاجي',
          role: 'مهندس موقع',
          shortTitle: 'مقر القيادة — معسكر التاجي',
          organization: 'شركة إعمار الخيرات — مشروع مقر القيادة، معسكر التاجي',
          period: '07/2025 – 12/2025',
          keySpec: '12 أساساً حصيرياً · تسليح 154 عموداً · مخططات AutoCAD تنفيذية',
          summary:
            'الإشراف على حفر وتسليح وصب 12 أساساً حصيرياً، وتسليح 154 عموداً إنشائياً، وإعداد مخططات تنفيذية بأوتوكاد والإشراف على البنى التحتية.',
          scopeHighlights: ['12 أساساً حصيرياً', 'تسليح 154 عموداً', 'مخططات AutoCAD تنفيذية'],
          bullets: [
            'الإشراف على أعمال الحفر وفحص التسليح وصب الخرسانة لـ 12 أساساً حصيرياً.',
            'الإشراف على تنفيذ تسليح 154 عموداً إنشائياً وفق المخططات المصادق عليها.',
            'إعداد المخططات التنفيذية (Shop Drawings) باستخدام AutoCAD لأعمال البناء بالطابوق أسفل وأعلى المخطط الخرساني.',
            'الإشراف على تنفيذ أعمال البنى التحتية ضمن المجمع.',
          ],
          statusNote: 'توقف المشروع بسبب تمويل الجهة المستفيدة',
        },
        {
          id: 'r4',
          sector: 'مجمع سكني وخدمي',
          cityLabel: 'الحلة',
          role: 'مهندس موقع',
          shortTitle: '6 أبنية سكنية وخدمية — معمل مهج',
          organization:
            'شركة برج الإعمار — 6 أبنية سكنية وخدمية، معمل مهج لحديد التسليح (الحلة)',
          period: '08/2024 – 06/2025',
          keySpec: '6 أبنية · جداول كميات BOQ كاملة · فحوصات الخرسانة والإنهاءات',
          summary:
            'إدارة الإشراف الموقعي الكامل، وإعداد جداول الكميات (BOQ) قبل المباشرة لكل مبنى، وضبط جودة الخرسانة، والإشراف على كافة الإنهاءات حتى التسليم.',
          scopeHighlights: ['6 أبنية سكنية وخدمية', 'جداول كميات BOQ كاملة', 'فحوصات الخرسانة والإنهاءات'],
          bullets: [
            'إدارة والإشراف على جميع فقرات العمل وضمان مطابقتها الصارمة للمخططات والمواصفات الفنية والكود الهندسي.',
            'تخمين الكميات لكل فقرة عمل قبل المباشرة بالمشروع، وإعداد جداول كميات كاملة (BOQ) لكل مبنى من الأبنية الستة.',
            'إجراء فحوصات ضبط جودة الخرسانة، بما يشمل فحص الحرارة والهطول (Slump) ومقاومة انضغاط المكعبات.',
            'الإشراف الكامل على أعمال الإنهاءات حتى تسليم المشروع: التطبيق، السكريد، البياض، البورسلين، الأرضيات، والعزل المائي للأسطح.',
          ],
          coverImage: MUHAJ_PHOTOS.frontElevation,
          coverAlt: 'مبنى سكني وخدمي مكتمل في معمل مهج بالحلة',
          gallery: [
            {
              src: MUHAJ_PHOTOS.frontElevation,
              alt: 'الواجهة الأمامية المكتملة لأحد الأبنية السكنية والخدمية في معمل مهج بالحلة',
              caption: 'أحد الأبنية السكنية والخدمية — الواجهة الأمامية المكتملة وتغليف الحجر',
            },
            {
              src: MUHAJ_PHOTOS.adminWoodFacade,
              alt: 'المبنى الإداري المكون من 3 طوابق بتغليف خشبي وواجهات زجاجية',
              caption: 'المبنى الإداري (3 طوابق) — التغليف الخشبي والواجهات الزجاجية',
            },
            {
              src: MUHAJ_PHOTOS.residentialBlock,
              alt: 'الواجهة الخارجية المكتملة للعمارة السكنية متعددة الطوابق في معمل مهج',
              caption: 'العمارة السكنية متعددة الطوابق — اكتمال الواجهة الخارجية والأبراج الزجاجية',
            },
            {
              src: MUHAJ_PHOTOS.serviceSlateFacade,
              alt: 'المبنى الخدمي التنفيذي بواجهات الحجر والبورسلين الداكن',
              caption: 'المبنى الخدمي التنفيذي — واجهات الحجر الداكن والبورسلين',
            },
            {
              src: MUHAJ_PHOTOS.spiralStairRear,
              alt: 'الواجهة الخلفية مع سلم الطوارئ الحديدي الحلزوني وأعمال الإنهاءات',
              caption: 'الواجهة الخلفية — سلم الطوارئ الحديدي الحلزوني وأعمال الإنهاء',
            },
            {
              src: MUHAJ_PHOTOS.claddingExecution,
              alt: 'مراحل التنفيذ الموقعي لتغليف الواجهات بالبورسلين والإنهاءات في الحلة',
              caption: 'الإشراف الموقعي — مراحل تغليف الواجهات بالبورسلين والإنهاءات',
            },
          ],
        },
        {
          id: 'r5',
          sector: 'مجمع سكني · تدريب ميداني',
          cityLabel: 'بغداد',
          role: 'مهندس موقع — تدريب ميداني',
          shortTitle: 'مجمع الرحاب السكني',
          organization: 'شركة برج الإعمار — مجمع الرحاب السكني',
          period: '08/2023 – 02/2024',
          keySpec: 'المساحة والحفريات · النزح المائي والقوالب · فحوصات الخرسانة',
          summary:
            'مساندة مهندسي الموقع الأقدمين في أعمال المساحة والحفريات الترابية والنزح المائي وفحص القوالب وفحوصات ضبط جودة الخرسانة.',
          scopeHighlights: ['المساحة والحفريات', 'النزح المائي والقوالب', 'ضبط جودة الخرسانة'],
          bullets: [
            'اكتساب خبرة عملية في الإشراف الموقعي تحت توجيه مهندسين ذوي خبرة ضمن مجمع سكني متكامل.',
            'المساعدة في أعمال المساحة، والحفريات الترابية، والنزح المائي، وفحص القوالب.',
            'إجراء فحوصات ضبط جودة الخرسانة، بما يشمل فحص الحرارة والهطول ومكعبات الفحص.',
          ],
        },
      ],
    },
    sidebar: {
      skillsTitle: 'المهارات والبرامج',
      skillGroups: [
        {
          id: 'site-execution',
          title: 'التنفيذ الموقعي',
          items: [
            'الإشراف الموقعي',
            'الأسس الحصيرية',
            'المساحة والحفريات الترابية',
            'الإنهاءات والعزل المائي',
          ],
        },
        {
          id: 'quality-control',
          title: 'ضبط الجودة',
          items: [
            'فحص هطول الخرسانة (Slump)',
            'فحص حرارة الخرسانة',
            'مكعبات فحص الانضغاط',
          ],
        },
        {
          id: 'quantities-drawings',
          title: 'الكميات والمخططات',
          items: [
            'جداول الكميات والتخمين (BOQ)',
            'المخططات التنفيذية (AutoCAD)',
            'التقارير وجداول الكميات بالذكاء الاصطناعي',
          ],
        },
        {
          id: 'software-automation',
          title: 'البرامج والأتمتة',
          items: [
            'AutoCAD',
            'MS Project',
            'Microsoft Excel',
            'أتمتة سير العمل بالذكاء الاصطناعي',
          ],
        },
      ],
      technicalSkillsTitle: 'الكفاءات الميدانية والإنشائية',
      technicalSkills: [
        'الإشراف الموقعي',
        'الأسس الحصيرية',
        'جداول الكميات والتخمين (BOQ)',
        'فحوصات الخرسانة (الحرارة والهطول والمكعبات)',
        'المخططات التنفيذية (AutoCAD)',
        'الإنهاءات والعزل المائي',
        'المساحة والحفريات الترابية',
        'توظيف الذكاء الاصطناعي في التقارير وجداول الكميات',
      ],
      softwareTitle: 'البرامج والأتمتة',
      softwareTools: ['AutoCAD', 'MS Project', 'Microsoft Excel', 'أتمتة سير العمل بالذكاء الاصطناعي'],
      educationTitle: 'التعليم',
      degree: 'بكالوريوس في الهندسة المدنية',
      university: 'جامعة بغداد — بغداد، العراق',
      gradYears: '2020 – 2024',
      personalTitle: 'الجاهزية والبيانات اللوجستية',
      personalDetails: [
        { label: 'الجاهزية للمباشرة', value: 'فورية — بغداد والمشاريع الخارجية والمعسكرات', accent: true },
        { label: 'التنقل الموقعي', value: 'سيارة خاصة ورخصة قيادة سارية', accent: true },
        { label: 'السكن', value: 'الأعظمية، بغداد، العراق' },
        { label: 'العمر', value: '24 سنة (مواليد 4/1/2002)' },
      ],
      languagesTitle: 'اللغات',
      languages: [
        { name: 'العربية', level: 'اللغة الأم' },
        { name: 'الإنجليزية', level: 'طلاقة' },
      ],
    },
    contact: {
      sectionTitle: 'جاهز للمباشرة الفورية',
      readyLine:
        'متاح فوراً لوظائف مهندس موقع مدني في بغداد وجميع محافظات العراق ضمن المشاريع الصناعية والسكنية والتجارية والمواقع الخارجية.',
      phoneLabel: 'الهاتف المباشر',
      emailLabel: 'البريد الإلكتروني',
      locationValue: 'الأعظمية، بغداد، العراق',
      downloadCvLabel: 'تحميل السيرة الذاتية PDF',
    },
    footer: {
      copy: 'أحمد عمار — مهندس مدني',
      location: 'الأعظمية، بغداد، العراق',
    },
  },
};
