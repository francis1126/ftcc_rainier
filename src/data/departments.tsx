import type { Department } from '../types';

const iconBase = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const LeafIcon = (
  <svg {...iconBase} aria-hidden="true">
    <path d="M3 21c8 0 13-6 13-13V4a1 1 0 0 0-1-1h-4C4 3 3 12 3 21Z"/>
    <path d="M14 6c-4 0-7 3-7 7" opacity=".5"/>
  </svg>
);

const PlaneIcon = (
  <svg {...iconBase} aria-hidden="true">
    <path d="M2 12l9 2 9-6-9 10-2 3"/>
    <path d="M3 11c4 2 9 2 14 0" opacity=".5"/>
  </svg>
);

const GraphIcon = (
  <svg {...iconBase} aria-hidden="true">
    <path d="M3 3v18h18"/>
    <path d="M6 15l4-4 3 3 5-6"/>
    <path d="M6 11v4M10 9v6M13 11v4M18 6v9" opacity=".4"/>
  </svg>
);

const HealthIcon = (
  <svg {...iconBase} aria-hidden="true">
    <path d="M4.5 12h3l2 4 3-8 2 4h3"/>
    <path d="M20 8a5 5 0 0 0-8-4 5 5 0 0 0-8 4c0 6 8 10 8 10s8-4 8-10Z" opacity=".5"/>
  </svg>
);

const ShipIcon = (
  <svg {...iconBase} aria-hidden="true">
    <path d="M3 16l9-3 9 3-2 3H5l-2-3Z"/>
    <path d="M5 19c1.5 1 3.5 1 5 0s3.5-1 5 0 3.5 1 5 0" opacity=".5"/>
  </svg>
);

const RoadIcon = (
  <svg {...iconBase} aria-hidden="true">
    <path d="M6 21l3-18h6l3 18"/>
    <path d="M12 3v3m0 3v3m0 3v3"/>
  </svg>
);

const CircuitIcon = (
  <svg {...iconBase} aria-hidden="true">
    <circle cx="6" cy="6" r="2"/>
    <circle cx="18" cy="6" r="2"/>
    <circle cx="6" cy="18" r="2"/>
    <circle cx="18" cy="18" r="2"/>
    <path d="M8 6h8M6 8v8M16 6h2v12M8 18h8M18 8v8M6 6h2v12" opacity=".5"/>
  </svg>
);

export const departments: Department[] = [
  {
    id: 1,
    slug: 'agriculture',
    shortName: 'Kadiwa',
    fullName: 'Kadiwa Agriculture',
    tagline: 'Nurturing communities through sustainable farming.',
    description:
      'Kadiwa advances resilient agriculture by connecting growers to markets, encouraging sustainable practices, and strengthening food security across communities.',
    contact: { email: 'agri@ftcc.example', phone: '+63 900 111 2222' },
    heroAccent: 'ftcc-sky',
    features: [
      'Farm-to-market integration',
      'Sustainable crop programs',
      'Co-op and microfinancing support',
      'Cold-chain and logistics advice',
      'Soil health and training',
    ],
    icon: LeafIcon,
  },
  {
    id: 2,
    slug: 'aircraft',
    shortName: 'AIA',
    fullName: 'AIA - Asian Institute of Aviation',
    tagline: 'Empowering future aviators with excellence and safety.',
    description:
      'AIA provides training and programs that meet international standards, fostering pilot proficiency, safety culture, and career readiness in aviation.',
    contact: { email: 'aviation@ftcc.example', phone: '+63 900 222 3333' },
    heroAccent: 'ftcc-cyan',
    features: [
      'Pilot and crew training',
      'Simulation and safety drills',
      'Regulatory exam preparation',
      'Industry-aligned curriculum',
    ],
    icon: PlaneIcon,
  },
  {
    id: 3,
    slug: 'financial-technology',
    shortName: 'West-Coast',
    fullName: 'West-Coast Financial Technology',
    tagline: 'Digital finance that’s secure, inclusive, and scalable.',
    description:
      'West-Coast builds reliable fintech solutions focusing on security, inclusivity, and growth—enabling businesses and consumers to transact confidently.',
    contact: { email: 'fintech@ftcc.example', phone: '+63 900 333 4444' },
    heroAccent: 'ftcc-blue',
    features: [
      'Payments and wallets',
      'KYC and compliance',
      'Fraud and risk monitoring',
      'Data analytics and reporting',
      'Open APIs and integrations',
    ],
    icon: GraphIcon,
  },
  {
    id: 4,
    slug: 'health',
    shortName: 'Health Tech Clinic',
    fullName: 'Health Tech Clinic',
    tagline: 'Patient-centered care enhanced by technology.',
    description:
      'Health Tech Clinic offers modern healthcare services and telemedicine, combining compassionate care with secure, efficient digital tools.',
    contact: { email: 'health@ftcc.example', phone: '+63 900 444 5555' },
    heroAccent: 'ftcc-cyan',
    features: [
      'Telemedicine and EMR',
      'Diagnostics coordination',
      'Preventive care programs',
      'Pharmacy and e-prescriptions',
    ],
    icon: HealthIcon,
  },
  {
    id: 5,
    slug: 'marine',
    shortName: 'Vertex Maritime',
    fullName: 'Vertex Maritime International Trading Incorporated',
    tagline: 'Navigating trade with trust and reliability.',
    description:
      'Vertex Maritime delivers dependable international trading and maritime solutions, supporting logistics, procurement, and compliance at sea.',
    contact: { email: 'marine@ftcc.example', phone: '+63 900 555 6666' },
    heroAccent: 'ftcc-sky',
    features: [
      'Procurement and trading',
      'Vessel and port coordination',
      'Customs and compliance',
      'Cold-chain logistics',
    ],
    icon: ShipIcon,
  },
  {
    id: 6,
    slug: 'transportation',
    shortName: 'DOTR',
    fullName: 'Department of Transportation (DOTR)',
    tagline: 'Connected mobility for people and goods.',
    description:
      'DOTR-aligned initiatives advancing safe, efficient transport networks—from roads and terminals to multimodal connectivity.',
    contact: { email: 'transport@ftcc.example', phone: '+63 900 666 7777' },
    heroAccent: 'ftcc-blue',
    features: [
      'Road and terminal planning',
      'Safety and compliance',
      'Fleet and route optimization',
      'Data-driven operations',
    ],
    icon: RoadIcon,
  },
  {
    id: 7,
    slug: 'it',
    shortName: 'FTCC Solutions Inc.',
    fullName: 'FTCC Solutions Inc.',
    tagline: 'Practical technology for real-world outcomes.',
    description:
      'FTCC Solutions Inc. designs, builds, and operates secure software and infrastructure—focused on impact, maintainability, and value.',
    contact: { email: 'it@ftcc.example', phone: '+63 900 777 8888' },
    heroAccent: 'ftcc-cyan',
    features: [
      'Product design and delivery',
      'Cloud and DevOps',
      'Security and compliance',
      'AI/ML and data platforms',
      'System integration',
    ],
    icon: CircuitIcon,
  },
];

export const findDepartmentBySlug = (slug: Department['slug']): Department | undefined =>
  departments.find((d) => d.slug === slug);



