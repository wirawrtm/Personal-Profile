export type ProjectCategory =
  | 'All'
  | 'Commercial Strategy'
  | 'Decision Systems'
  | 'Analytics & Finance';

export type ProjectVisualVariant =
  | 'decision-system'
  | 'revenue-growth'
  | 'inventory-opt'
  | 'territory-ibp'
  | 'banking-npl';

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  company: string;
  kpiValue: string;
  kpiLabel: string;
  visualVariant: ProjectVisualVariant;
  thumbnailIcon?: string;
  cardImage?: string;
  tabletImage?: string;
  previewImage: string;
  previewAlt: string;
  externalUrl?: string;
  summary: string;
  role: string;
  frameworks: string[];
  outcomes: string[];
}

export interface WorkExperience {
  id: string;
  period: string;
  role: string;
  company: string;
  summary: string;
  highlights: { label: string; detail: string }[];
  disciplines: string[];
}

export interface SkillGroup {
  index: string;
  title: string;
  items: string[];
}

export interface MetricItem {
  prefix: string;
  value: string;
  label: string;
}

export const HERO_PORTRAIT_URL =
  '/assets/aistudio/55A52531-4134-47A4-A8E0-F8DC1E704B99_889e46f2.png';

export const PROFILE_PORTRAIT_URL =
  '/src/assets/images/profile_studio_portrait_1796543292748.jpg';

export const BRAND_LOGO_URL =
  '/assets/aistudio/File_-_2026-12-15T13_43_16_4fc0cb19.487Z';

export const CV_PDF_URL = '/assets/aistudio/CV-ADITYA-ATS-V1_5605aa09.pdf';

export const CONTACT_INFO = {
  fullName: 'Aditya Wiratama',
  title: 'Business Analyst - Commercial & Business Controller',
  phone: '081234561434',
  email: 'villatama11@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/wiratama-aditya',
  linkedinDisplay: 'linkedin.com/in/wiratama-aditya',
  websiteUrl: 'https://vilab.app',
  websiteDisplay: 'vilab.app',
};

export const HERO_METRICS: MetricItem[] = [
  {
    prefix: '+',
    value: '50%',
    label: 'YoY revenue growth delivered by aligning commercial goals, sales execution, and cross-functional planning cycles',
  },
  {
    prefix: '-',
    value: '50%',
    label: 'Reduction in channel partner stock returns and improved cash flow efficiency through inventory optimization',
  },
];

export const CORE_EXPERTISE: string[] = [
  'Commercial Strategy & Business Controlling',
  'Integrated Demand & Supply Alignment',
  'App-Based Decision Systems',
  'Revenue & Sales Performance Optimization',
  'Strategic Territory Planning',
  'Channel Inventory Optimization',
  'Demand Forecasting',
  'Financial Performance Analysis',
  'Executive Dashboard Development',
  'Cross-Functional Stakeholder Management',
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01.',
    title: 'Core Focus',
    items: [
      'Commercial Strategy',
      'Business Controlling',
      'Demand & Supply Alignment',
      'Revenue Optimization',
    ],
  },
  {
    index: '02.',
    title: 'Systems & Tools',
    items: ['Decision Support Automation', 'Advanced Excel'],
  },
  {
    index: '03.',
    title: 'Planning Frameworks',
    items: ['Integrated Business Planning (IBP)', 'S&OP', 'Strategic Territory Planning'],
  },
  {
    index: '04.',
    title: 'Finance',
    items: ['Performance Analysis & Reporting'],
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'app-decision-systems',
    title: 'App-Based Decision Systems',
    subtitle: 'Custom Operational Applications & Internal Tools',
    category: 'Decision Systems',
    year: '2023 – Present',
    company: 'PT Advanta Seeds Indonesia · vilab.app',
    kpiValue: 'vilab.app',
    kpiLabel: 'Workflow Automation & Executive Decision Acceleration',
    visualVariant: 'decision-system',
    thumbnailIcon: '/assets/aistudio/File_-_2026-12-15T13_58_25_9ab78708.863Z',
    cardImage: '/assets/aistudio/File_-_2026-12-15T09_55_28_a7632fd1.459Z',
    tabletImage: '/assets/aistudio/File_-_2026-12-15T13_06_20_d1d87589.957Z',
    previewImage: '/assets/aistudio/File_-_2026-12-15T09_55_28_a7632fd1.459Z',
    previewAlt:
      'RADAR POG Analytics mobile application screenshot built by Aditya Wiratama showing 21.2 MT grand total and 1,337 partners',
    externalUrl: 'https://vilab.app',
    summary:
      'Architected and deployed custom operational applications and proprietary internal tools to automate workflow logic, streamline data consolidation, and accelerate executive decision-making.',
    role: 'Business Analyst (Commercial & Business Controller)',
    frameworks: ['Decision Support Automation', 'Executive Dashboard Development', 'Advanced Excel'],
    outcomes: [
      'Automated operational workflow logic across commercial and supply teams.',
      'Streamlined cross-functional data consolidation for management reporting.',
      'Accelerated executive decision-making through custom internal web tools and vilab.app.',
    ],
  },
  {
    id: 'revenue-strategy-alignment',
    title: 'Revenue Strategy & Alignment',
    subtitle: 'Cross-Functional Commercial Growth Execution',
    category: 'Commercial Strategy',
    year: '2023 – Present',
    company: 'PT Advanta Seeds Indonesia',
    kpiValue: '+50%',
    kpiLabel: 'YoY Revenue Growth Delivered',
    visualVariant: 'revenue-growth',
    previewImage: '/src/assets/images/showcase_revenue_strategy_ui_1796558403294.jpg',
    previewAlt:
      'Desktop view and mobile view screenshots of executive +50% YoY revenue growth and commercial target dashboard',
    summary:
      'Achieved 50% YoY revenue growth by aligning commercial goals, sales execution, and cross-functional planning cycles across Commercial, Supply Chain, and Management teams.',
    role: 'Commercial & Business Controller',
    frameworks: ['Commercial Strategy', 'Business Controlling', 'IBP & S&OP'],
    outcomes: [
      'Delivered 50% Year-over-Year (YoY) revenue growth.',
      'Aligned commercial targets with field sales execution and structured planning cycles.',
      'Strengthened cross-functional governance across Commercial, Supply Chain, and Management.',
    ],
  },
  {
    id: 'channel-inventory-optimization',
    title: 'Commercial & Inventory Optimization',
    subtitle: 'Channel Partner Stock Health & Cash Flow Efficiency',
    category: 'Commercial Strategy',
    year: '2023 – Present',
    company: 'PT Advanta Seeds Indonesia',
    kpiValue: '-50%',
    kpiLabel: 'Reduction in Stock Returns',
    visualVariant: 'inventory-opt',
    previewImage: '/src/assets/images/showcase_inventory_opt_ui_1796558405584.jpg',
    previewAlt:
      'Desktop view and mobile view screenshots of channel inventory optimization and -50% stock return dashboard',
    summary:
      'Optimized channel partners inventory levels through structured demand planning and sell-through tracking, resulting in a 50% reduction in stock returns and improved cash flow efficiency.',
    role: 'Business Analyst (Commercial & Business Controller)',
    frameworks: ['Channel Inventory Optimization', 'Demand Forecasting', 'Business Controlling'],
    outcomes: [
      'Achieved a 50% reduction in stock returns across channel partners.',
      'Improved working capital and cash flow efficiency.',
      'Balanced channel inventory health with real-time market demand signals.',
    ],
  },
  {
    id: 'market-supply-territory',
    title: 'Market, Supply & Territory Alignment',
    subtitle: 'End-to-End Demand Synchronization & Market Penetration',
    category: 'Decision Systems',
    year: '2023 – Present',
    company: 'PT Advanta Seeds Indonesia',
    kpiValue: '0',
    kpiLabel: 'Stockouts Eliminated & Territory Velocity Maximized',
    visualVariant: 'territory-ibp',
    previewImage: '/src/assets/images/showcase_territory_ibp_ui_1796558406652.jpg',
    previewAlt:
      'Desktop view and mobile view screenshots of Integrated Business Planning and strategic territory dashboard',
    summary:
      'Synchronized market demand forecasts with supply chain execution to ensure seamless product availability and eliminate stockouts, alongside designing strategic territory planning frameworks to maximize market penetration and sales velocity.',
    role: 'Business Analyst (Commercial & Business Controller)',
    frameworks: ['Integrated Demand & Supply Alignment', 'Strategic Territory Planning', 'S&OP'],
    outcomes: [
      'Synchronized market demand forecasts directly with supply chain execution.',
      'Ensured seamless product availability while eliminating stockouts.',
      'Designed strategic territory planning frameworks to accelerate sales velocity across distribution channels.',
    ],
  },
  {
    id: 'bank-mandiri-growth',
    title: 'Business Growth & Risk Performance Analytics',
    subtitle: 'Commercial Portfolio Expansion & NPL Control',
    category: 'Analytics & Finance',
    year: '2019 – 2023',
    company: 'Bank Mandiri',
    kpiValue: 'NPL <4%',
    kpiLabel: '10% Business Growth Contribution',
    visualVariant: 'banking-npl',
    previewImage: '/src/assets/images/showcase_banking_npl_ui_1796558406960.jpg',
    previewAlt:
      'Desktop view and mobile view screenshots of banking portfolio analytics and NPL <4% risk monitor dashboard',
    summary:
      'Delivered financial and business performance analytics to support sustainable commercial expansion, contributing to 10% business growth while maintaining Non-Performing Loans (NPL) below 4%.',
    role: 'Data Analyst',
    frameworks: ['Financial Performance Analysis', 'Performance Analysis & Reporting', 'Advanced Excel'],
    outcomes: [
      'Contributed directly to 10% business growth.',
      'Maintained portfolio credit quality with NPL strictly below 4%.',
      'Produced executive-ready performance analysis and financial reporting.',
    ],
  },
];

export const WORK_EXPERIENCES: WorkExperience[] = [
  {
    id: 'exp-advanta',
    period: '2023 – Present',
    role: 'Business Analyst (Commercial & Business Controller)',
    company: 'PT Advanta Seeds Indonesia',
    summary:
      'Bridging market demand with supply chain execution in a multinational environment to drive commercial growth, optimize channel inventory health, and accelerate executive decision-making.',
    highlights: [
      {
        label: 'Market & Supply Alignment',
        detail:
          'Synchronized market demand forecasts with supply chain execution, ensuring seamless product availability and eliminating stockouts.',
      },
      {
        label: 'Commercial & Inventory Optimization',
        detail:
          'Optimized channel partners inventory levels, resulting in a 50% reduction in stock returns and improved cash flow efficiency.',
      },
      {
        label: 'Revenue Strategy & Alignment',
        detail:
          'Achieved 50% YoY revenue growth by aligning commercial goals, sales execution, and cross-functional planning cycles.',
      },
      {
        label: 'App-Based Decision Systems',
        detail:
          'Architected and deployed custom operational applications and proprietary internal tools to automate workflow logic, streamline data consolidation, and accelerate executive decision-making.',
      },
      {
        label: 'Territory & Market Growth',
        detail:
          'Designed strategic territory planning frameworks to maximize market penetration and sales velocity across distribution channels.',
      },
    ],
    disciplines: [
      'Commercial Controlling',
      'IBP & S&OP',
      'Decision Systems',
      'Demand Forecasting',
    ],
  },
  {
    id: 'exp-mandiri',
    period: '2019 – 2023',
    role: 'Data Analyst',
    company: 'Bank Mandiri',
    summary:
      'Supported business performance tracking, financial reporting, and portfolio quality analytics.',
    highlights: [
      {
        label: 'Business Growth & Portfolio Quality',
        detail: 'Contributed to 10% business growth while maintaining NPL <4%.',
      },
    ],
    disciplines: ['Performance Analysis', 'Financial Reporting', 'Risk Control'],
  },
];

export const EDUCATION_ITEMS = [
  {
    period: '2012 – 2016',
    degree: 'Bachelor of Financial Management',
    institution: "Universitas Pembangunan Nasional 'Veteran' Jawa Timur",
  },
];
