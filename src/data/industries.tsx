import React from 'react';
import { 
  Factory, Building2, Stethoscope, Scale, Truck, Utensils, 
  Sun, Laptop, GraduationCap 
} from 'lucide-react';

export interface Industry {
  id: string;
  slug: string;
  icon: React.ReactNode;
  title: string;
  riskProfile: string;
  recommendedCovers: string[];
  whyKarwai: string;
  desc: string;
}

export const industries: Industry[] = [
  {
    id: 'IND01',
    slug: 'manufacturing',
    icon: <Factory className="w-6 h-6" />,
    title: "Manufacturing",
    desc: "From electronics in Penang to food processing in Selangor, we protect your production lines.",
    riskProfile: "High risk of fire, machinery breakdown, and product liability. Supply chain disruptions and worker injuries are also significant concerns.",
    recommendedCovers: [
      "Commercial Fire & Business Interruption",
      "Machinery Breakdown",
      "Product Liability",
      "Marine Cargo (Import/Export)",
      "Workmen's Compensation"
    ],
    whyKarwai: "We have deep roots in the Penang manufacturing corridor. We understand the specific requirements of multinational corporations and local SMEs alike."
  },
  {
    id: 'IND02',
    slug: 'construction-property',
    icon: <Building2 className="w-6 h-6" />,
    title: "Construction & Property",
    desc: "Protecting developers and contractors from foundation to handover.",
    riskProfile: "Highly exposed to weather events, site accidents, and third-party liability. Project delays can lead to massive financial penalties.",
    recommendedCovers: [
      "Contractors All Risk (CAR)",
      "Erection All Risk (EAR)",
      "Professional Indemnity (for design-build)",
      "Performance Bonds",
      "Workmen's Compensation"
    ],
    whyKarwai: "We help you navigate the complex insurance requirements of government (JKR) and private developer contracts, ensuring your project is compliant from day one."
  },
  {
    id: 'IND03',
    slug: 'healthcare-medical',
    icon: <Stethoscope className="w-6 h-6" />,
    title: "Healthcare & Medical",
    desc: "Specialized indemnity for doctors, clinics, and allied health professionals.",
    riskProfile: "Primary risk is medical malpractice and professional negligence. Data privacy (patient records) is also an emerging risk.",
    recommendedCovers: [
      "Medical Malpractice / Professional Indemnity",
      "Public Liability (for clinics)",
      "Cyber Security Insurance",
      "Group Medical (for staff)"
    ],
    whyKarwai: "We provide MMC-compliant indemnity solutions with a focus on claims advocacy, ensuring your professional reputation is protected."
  },
  {
    id: 'IND04',
    slug: 'professional-services',
    icon: <Scale className="w-6 h-6" />,
    title: "Professional Services",
    desc: "Tailored protection for accounting, legal, and architecture firms.",
    riskProfile: "Exposure to claims of negligence, errors, or omissions in professional advice or services.",
    recommendedCovers: [
      "Professional Indemnity",
      "Directors & Officers (D&O) Liability",
      "Office Multi-Peril Insurance",
      "Cyber Security Insurance"
    ],
    whyKarwai: "We understand the nuances of different professional bodies' requirements and can tailor PI limits to match your firm's specific risk profile."
  },
  {
    id: 'IND05',
    slug: 'trading-logistics',
    icon: <Truck className="w-6 h-6" />,
    title: "Trading & Logistics",
    desc: "Securing your goods-in-transit and warehouse operations.",
    riskProfile: "Risks include theft, damage during transit, and warehouse fires. International trade also brings political and credit risks.",
    recommendedCovers: [
      "Marine Cargo",
      "Warehouse Fire & Burglary",
      "Commercial Vehicle Fleet",
      "Trade Credit Insurance"
    ],
    whyKarwai: "Our access to global insurers like MSIG and CHUBB ensures your international shipments are backed by world-class claims networks."
  },
  {
    id: 'IND06',
    slug: 'hospitality-fnb',
    icon: <Utensils className="w-6 h-6" />,
    title: "Hospitality, F&B & Tourism",
    desc: "Protecting restaurants, hotels, and tour operators.",
    riskProfile: "High public liability risk (slips/falls), food poisoning claims, and business interruption due to fire or utility failure.",
    recommendedCovers: [
      "Public Liability",
      "Fire & Business Interruption",
      "Money Insurance (for cash-on-premises)",
      "Fidelity Guarantee"
    ],
    whyKarwai: "We offer simplified packages for F&B businesses that combine all essential covers into one affordable policy."
  },
  {
    id: 'IND07',
    slug: 'renewable-energy',
    icon: <Sun className="w-6 h-6" />,
    title: "Renewable Energy",
    desc: "Innovative solutions for solar and wind power producers.",
    riskProfile: "Revenue is highly dependent on weather conditions. Physical damage to panels or turbines from storms is also a major risk.",
    recommendedCovers: [
      "Parametric Weather Insurance",
      "Solar PV All Risk",
      "Machinery Breakdown",
      "Public Liability"
    ],
    whyKarwai: "We are pioneers in parametric insurance in Malaysia, helping renewable energy producers stabilize their cash flow against weather volatility."
  },
  {
    id: 'IND08',
    slug: 'technology-it',
    icon: <Laptop className="w-6 h-6" />,
    title: "Technology & IT",
    desc: "Cyber and professional liability for the digital age.",
    riskProfile: "Exposure to data breaches, ransomware, and professional errors in software development or IT consulting.",
    recommendedCovers: [
      "Cyber Security Insurance",
      "Professional Indemnity",
      "Directors & Officers (D&O) Liability"
    ],
    whyKarwai: "We help tech companies understand their digital liabilities and find insurers who actually understand modern IT risks."
  },
  {
    id: 'IND09',
    slug: 'education',
    icon: <GraduationCap className="w-6 h-6" />,
    title: "Education Institutions",
    desc: "Protecting schools, colleges, and learning centers.",
    riskProfile: "Student safety and public liability are paramount. Management liability for school boards is also critical.",
    recommendedCovers: [
      "Public Liability",
      "Personal Accident (for students)",
      "Management Liability",
      "Fire Insurance"
    ],
    whyKarwai: "We provide comprehensive student protection schemes that give parents peace of mind while protecting the institution's finances."
  }
];
