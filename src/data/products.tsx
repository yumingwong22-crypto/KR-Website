import React from 'react';
import { 
  Scale, Briefcase, Factory, Anchor, Car, HardHat, HeartPulse, 
  Shield, TrendingUp, Lock, CloudSun, Construction, Wrench, 
  Stethoscope, Landmark, Laptop, UserCheck, Truck, Building2,
  AlertTriangle, CheckCircle2, HelpCircle, Plane, Ship, Dog
} from 'lucide-react';

export interface Product {
  id: string;
  slug: string;
  icon: React.ReactElement;
  title: string;
  desc: string;
  category: string;
  tags?: string[];
  featured?: boolean;
  isNew?: boolean;
  isEmerging?: boolean;
  
  // Detailed fields for "Learn More"
  explanation: string;
  whoNeedsIt: string[];
  whatItCovers: string[];
  whatIsNotCovered: string[];
  commonClaimScenarios: {
    title: string;
    description: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const products: Product[] = [
  // --- CONSTRUCTION & ENGINEERING ---
  {
    id: 'CE01',
    slug: 'contractors-all-risk',
    icon: <HardHat className="w-6 h-6" />,
    title: "Contractors All Risk (CAR)",
    category: "Construction & Engineering",
    desc: "Comprehensive protection for contract works, construction plant, and third-party liability.",
    explanation: "Contractors All Risk (CAR) insurance is a non-standard insurance policy that provides coverage for both property damage and third-party injury or damage claims, the two primary types of risks on construction projects.",
    whoNeedsIt: [
      "Main Contractors",
      "Sub-contractors",
      "Property Developers",
      "Project Owners",
      "Financing Banks"
    ],
    whatItCovers: [
      "Contract works (permanent and temporary works)",
      "Construction plant and machinery",
      "Materials on-site",
      "Third-party bodily injury",
      "Third-party property damage",
      "Removal of debris"
    ],
    whatIsNotCovered: [
      "Loss or damage due to faulty design",
      "Wear and tear, corrosion, or oxidation",
      "Inventory losses",
      "War or nuclear risks",
      "Consequential loss"
    ],
    commonClaimScenarios: {
      title: "Monsoon Flood Damage",
      description: "During a major monsoon event in Penang, a construction site for a new high-rise was flooded, damaging the foundation works and expensive machinery. The CAR policy covered the cost of pumping out the water, repairing the damaged foundation, and the repair costs for the submerged machinery."
    },
    faqs: [
      {
        question: "Is CAR insurance mandatory in Malaysia?",
        answer: "While not always legally mandated by the government, most developers and government contracts (JKR) require it before work can commence."
      },
      {
        question: "Does it cover my workers?",
        answer: "CAR typically covers third-party liability. Worker injuries are usually covered under Workmen's Compensation or SOCSO top-ups."
      },
      {
        question: "Can I add coverage for existing property?",
        answer: "Yes, you can often add an endorsement to cover damage to existing property owned by the principal or contractor."
      },
      {
        question: "What is the 'Maintenance Period' cover?",
        answer: "It covers damage that occurs during the maintenance period (usually 12-24 months) after project completion, provided the cause originated during the construction phase."
      },
      {
        question: "How is the premium calculated?",
        answer: "Premiums are based on the total contract value, project duration, location, and the specific risks involved (e.g., proximity to water or other buildings)."
      }
    ],
    featured: true
  },
  {
    id: 'CE02',
    slug: 'erection-all-risk',
    icon: <Wrench className="w-6 h-6" />,
    title: "Erection All Risk (EAR)",
    category: "Construction & Engineering",
    desc: "Specialized for the installation of machinery, plant, and steel structures.",
    explanation: "EAR insurance provides all-risk cover for the erection and installation of machinery, mechanical plant, and steel structures of all kinds.",
    whoNeedsIt: [
      "Mechanical & Electrical Contractors",
      "Factory Owners installing new lines",
      "Power Plant Developers",
      "Infrastructure Projects"
    ],
    whatItCovers: [
      "The erection/installation work",
      "Testing and commissioning period",
      "Third-party liability during installation",
      "Damage to existing property"
    ],
    whatIsNotCovered: [
      "Faulty workmanship",
      "Cessation of work",
      "Financial penalties for delays"
    ],
    commonClaimScenarios: {
      title: "Turbine Installation Mishap",
      description: "A specialized turbine was being installed in a manufacturing plant. During the lifting process, a cable snapped, causing the turbine to fall and sustain internal damage. The EAR policy covered the repair costs and the cost of shipping parts from overseas."
    },
    faqs: [
      {
        question: "What is the difference between CAR and EAR?",
        answer: "CAR is for civil works (buildings, roads), while EAR is for mechanical and electrical works (machinery, power plants)."
      },
      {
        question: "Does EAR cover the testing phase?",
        answer: "Yes, EAR is unique because it includes a critical testing and commissioning period, which is often the highest risk phase."
      },
      {
        question: "Can I cover the machinery while in transit?",
        answer: "Yes, 'Marine Inland Transit' can often be added to cover the machinery from the port to the site."
      },
      {
        question: "Is third-party liability included?",
        answer: "Yes, Section II of the EAR policy typically covers legal liability for third-party bodily injury or property damage."
      },
      {
        question: "What happens if the project is delayed?",
        answer: "Standard EAR doesn't cover financial loss from delays, but 'Advance Loss of Profits' (ALOP) can be added as a specialized cover."
      }
    ]
  },
  {
    id: 'CE03',
    slug: 'commercial-general-liability',
    icon: <Shield className="w-6 h-6" />,
    title: "Commercial General Liability (CGL)",
    category: "Construction & Engineering",
    desc: "Covers bodily injury and property damage to third parties arising from your operations.",
    explanation: "CGL is a broad policy that protects your business from financial loss should you be liable for property damage or personal and advertising injury caused by your services, business operations, or your employees.",
    whoNeedsIt: [
      "General Contractors",
      "Service Providers",
      "Manufacturers",
      "Retailers"
    ],
    whatItCovers: [
      "Bodily injury to third parties",
      "Property damage to third parties",
      "Products-completed operations",
      "Legal defense costs"
    ],
    whatIsNotCovered: [
      "Professional errors (requires PI)",
      "Employee injuries (requires WC)",
      "Intentional damage"
    ],
    commonClaimScenarios: {
      title: "Pedestrian Injury",
      description: "A pedestrian tripped over a loose cable outside a construction site and sustained a broken leg. The CGL policy covered the medical expenses and the legal settlement."
    },
    faqs: [
      {
        question: "Does this cover my products?",
        answer: "Yes, CGL often includes Products Liability, but it's important to check the specific sub-limits."
      },
      {
        question: "Is CGL the same as Public Liability?",
        answer: "CGL is much broader. While Public Liability covers your premises, CGL covers your entire operations, including completed works."
      },
      {
        question: "Does it cover legal fees?",
        answer: "Yes, the policy typically covers the cost of defending your business in court, even if the claim is groundless."
      },
      {
        question: "What is 'Personal and Advertising Injury'?",
        answer: "This covers non-physical injuries like libel, slander, or copyright infringement in your advertisements."
      },
      {
        question: "Can I add 'Tenant's Liability'?",
        answer: "Yes, if you rent your office or warehouse, this covers damage you might cause to the landlord's property."
      }
    ]
  },

  // --- CASUALTY LINES ---
  {
    id: 'CL01',
    slug: 'product-liability',
    icon: <Factory className="w-6 h-6" />,
    title: "Product Liability",
    category: "Casualty Lines",
    desc: "For manufacturers, importers, and distributors against claims of injury or damage caused by products.",
    explanation: "Product liability insurance protects your business if a product you make or sell causes injury to a person or damage to property.",
    whoNeedsIt: [
      "Manufacturers",
      "Importers",
      "Exporters",
      "Distributors",
      "Retailers"
    ],
    whatItCovers: [
      "Legal fees and court costs",
      "Medical expenses for injured parties",
      "Compensatory damages",
      "Product recall expenses (optional add-on)"
    ],
    whatIsNotCovered: [
      "Product performance guarantees",
      "Contractual liability",
      "Recall of products without injury/damage"
    ],
    commonClaimScenarios: {
      title: "Defective Electronic Component",
      description: "A manufacturer exported electronic components that were found to be defective, causing a fire in the end-user's device. The Product Liability policy covered the damages claimed by the end-user and the legal defense costs."
    },
    faqs: [
      {
        question: "I only distribute, do I need this?",
        answer: "Yes. In many jurisdictions, the distributor can be held liable if the manufacturer is unreachable or insolvent."
      },
      {
        question: "Does it cover product recalls?",
        answer: "Standard policies don't, but 'Product Recall' can be added as an endorsement or a separate policy."
      },
      {
        question: "What if I export to the USA?",
        answer: "Exports to North America usually require a specific extension and higher premiums due to the litigious nature of those markets."
      },
      {
        question: "Does it cover 'Pure Financial Loss'?",
        answer: "Usually no. It covers physical injury or property damage. Financial loss without physical damage requires a different cover."
      },
      {
        question: "How is the limit of indemnity decided?",
        answer: "It depends on your turnover, the type of product, and the requirements of your buyers or distributors."
      }
    ]
  },
  {
    id: 'CL02',
    slug: 'public-liability',
    icon: <UserCheck className="w-6 h-6" />,
    title: "Public Liability",
    category: "Casualty Lines",
    desc: "Covers legal liability to third parties for death, bodily injury, or property damage at your premises.",
    explanation: "Public Liability insurance is designed for professionals who interact with customers or the public. It protects against claims of personal injury or property damage that occur at your place of business.",
    whoNeedsIt: [
      "Retail Shops",
      "Restaurants & Cafes",
      "Office-based businesses",
      "Event Organizers"
    ],
    whatItCovers: [
      "Slip and fall accidents",
      "Damage to a customer's property",
      "Legal defense costs"
    ],
    whatIsNotCovered: [
      "Employee injuries",
      "Professional advice",
      "Motor vehicle accidents"
    ],
    commonClaimScenarios: {
      title: "Restaurant Spillage",
      description: "A customer slipped on a wet floor in a restaurant that wasn't properly marked. The customer sustained a back injury. The Public Liability policy covered the medical bills and compensation."
    },
    faqs: [
      {
        question: "Is this the same as CGL?",
        answer: "CGL is broader. Public Liability is often a component of CGL or a standalone policy for smaller businesses."
      },
      {
        question: "Does it cover events outside my office?",
        answer: "Standard policies cover your premises. If you host an event elsewhere, you may need an 'Off-Premises' extension."
      },
      {
        question: "What is the 'Limit of Indemnity'?",
        answer: "This is the maximum amount the insurer will pay for a single claim or in total during the policy period."
      },
      {
        question: "Does it cover food poisoning?",
        answer: "For restaurants, 'Food & Drinks' extension is critical to cover liability arising from food poisoning."
      },
      {
        question: "Is it mandatory for retail shops?",
        answer: "While not always legally required, most shopping mall landlords make it a mandatory condition of the tenancy agreement."
      }
    ]
  },

  // --- PROFESSIONAL INDEMNITY ---
  {
    id: 'PI01',
    slug: 'professional-indemnity',
    icon: <Scale className="w-6 h-6" />,
    title: "Professional Indemnity",
    category: "Professional Indemnity",
    desc: "Essential for professionals providing advice or services. Covers errors, omissions, and negligence.",
    explanation: "Professional Indemnity (PI) insurance protects you and your business against the financial cost of a claim for error, omission, or negligence in the performance of your professional services.",
    whoNeedsIt: [
      "Doctors & Surgeons",
      "Architects & Engineers",
      "Lawyers & Accountants",
      "IT Consultants",
      "Management Consultants"
    ],
    whatItCovers: [
      "Professional negligence",
      "Errors or omissions",
      "Breach of confidentiality",
      "Defamation",
      "Loss of documents"
    ],
    whatIsNotCovered: [
      "Fraudulent or dishonest acts",
      "Bodily injury (unless resulting from professional breach)",
      "Prior known claims"
    ],
    commonClaimScenarios: {
      title: "Structural Design Error",
      description: "An engineering firm made a calculation error in the structural design of a warehouse, leading to cracks in the walls. The PI policy covered the cost of the remedial works and the legal fees involved in the dispute with the developer."
    },
    faqs: [
      {
        question: "Is PI mandatory for doctors in Malaysia?",
        answer: "Yes, the Malaysian Medical Council (MMC) requires all practicing doctors to have valid indemnity cover."
      },
      {
        question: "What is 'Claims-Made' basis?",
        answer: "PI policies only cover claims made *during* the policy period, regardless of when the error actually occurred."
      },
      {
        question: "What is 'Run-off' cover?",
        answer: "This protects you after you retire or close your business for work done in the past, which is critical for professionals."
      },
      {
        question: "Does it cover breach of contract?",
        answer: "It covers breaches of contract that arise from professional negligence, but not general commercial disputes."
      },
      {
        question: "Can I cover my sub-consultants?",
        answer: "Usually, you are covered for your liability arising from their work, but they should ideally carry their own PI as well."
      }
    ],
    featured: true
  },
  {
    id: 'PI02',
    slug: 'directors-officers-liability',
    icon: <Landmark className="w-6 h-6" />,
    title: "Directors & Officers (D&O) Liability",
    category: "Professional Indemnity",
    desc: "Protecting company leaders against legal actions for alleged wrongful acts in their capacity as directors or officers.",
    explanation: "Directors & Officers (D&O) Liability insurance provides financial protection for the directors and officers of a company, and for the company itself, against claims for 'wrongful acts' while at the helm. It covers legal costs and damages arising from lawsuits brought by shareholders, employees, customers, or regulators.",
    whoNeedsIt: [
      "Publicly Listed Companies",
      "Private Companies (SMEs & MNCs)",
      "Non-Profit Organizations",
      "Board Members & Senior Management",
      "Heads of Departments"
    ],
    whatItCovers: [
      "Legal defense costs (including investigation costs)",
      "Damages, judgements, and settlements",
      "Extradition costs",
      "Civil penalties and fines (where insurable)",
      "Crisis management costs",
      "Retrospective cover for past acts"
    ],
    whatIsNotCovered: [
      "Proven fraud or criminal acts",
      "Personal profit or illegal remuneration",
      "Bodily injury and property damage (usually covered by CGL)",
      "Known claims or incidents prior to the policy start date",
      "Fines and penalties that are uninsurable by law"
    ],
    commonClaimScenarios: {
      title: "Shareholder Lawsuit",
      description: "Shareholders of a private company filed a lawsuit against the directors, alleging that they failed to perform proper due diligence before a major acquisition, leading to a significant drop in company value. The D&O policy covered the substantial legal defense fees and the eventual settlement amount negotiated out of court."
    },
    faqs: [
      {
        question: "Do SMEs need D&O insurance?",
        answer: "Yes. Claims against SME directors often come from regulatory bodies, employees, or creditors. Without D&O, directors' personal assets could be at risk."
      },
      {
        question: "Does it cover all employees?",
        answer: "No, it specifically covers Directors, Officers, and those in managerial/supervisory positions. However, some policies can be extended to cover the company entity for certain types of claims."
      },
      {
        question: "What is Side A, B, and C cover?",
        answer: "Side A covers individual directors when the company cannot indemnify them. Side B reimburses the company when it indemnifies directors. Side C covers the company entity itself for securities claims."
      },
      {
        question: "Is D&O different from Professional Indemnity?",
        answer: "Yes. PI covers the company's services/products, while D&O covers the management decisions and 'wrongful acts' of the leadership."
      },
      {
        question: "Does it cover Employment Practices Liability?",
        answer: "Many D&O policies include or can be extended to include EPL (wrongful dismissal, harassment, discrimination) for both the individuals and the company."
      }
    ]
  },

  // --- MOTOR ---
  {
    id: 'MO01',
    slug: 'motor-vehicle-insurance',
    icon: <Car className="w-6 h-6" />,
    title: "Motor Vehicle Insurance",
    category: "Motor",
    desc: "Comprehensive protection for both individual and company-owned vehicles, including commercial fleets.",
    explanation: "Our motor vehicle insurance provides robust protection for your transport assets, whether you are an individual owner or a business managing a large commercial fleet. We simplify the process and ensure you get the best terms from our insurer panel.",
    whoNeedsIt: [
      "Individual Car Owners",
      "Logistics Companies",
      "Trading Houses with delivery vans",
      "Construction firms with trucks",
      "Car Rental companies"
    ],
    whatItCovers: [
      "Own damage to vehicles",
      "Theft and fire",
      "Third-party bodily injury and property damage",
      "Windscreen damage (optional add-on)",
      "Special perils like flood/storm (optional add-on)",
      "Goods-in-transit (as an add-on for commercial)"
    ],
    whatIsNotCovered: [
      "Wear and tear",
      "Unlicensed drivers",
      "Driving under influence"
    ],
    commonClaimScenarios: {
      title: "Multi-Vehicle Collision",
      description: "A delivery van from a trading company was involved in a pile-up on the North-South Expressway. The fleet policy covered the repairs to the van and the third-party claims from other drivers involved."
    },
    faqs: [
      {
        question: "How many vehicles make a fleet?",
        answer: "Typically, insurers consider 5 or more vehicles as a fleet, but some offer mini-fleet options for 3+ vehicles."
      },
      {
        question: "Can I have 'Any Authorized Driver'?",
        answer: "Yes, fleet policies are flexible and can be set to allow any driver with a valid license to operate the vehicles."
      },
      {
        question: "Does it cover the cargo being carried?",
        answer: "Standard motor insurance doesn't. You need a 'Marine Inland Transit' or 'Goods in Transit' extension for the cargo."
      },
      {
        question: "What is 'Legal Liability to Passengers'?",
        answer: "This covers your liability if a passenger in your vehicle is injured. It's often mandatory for certain commercial vehicles."
      },
      {
        question: "How does NCD work for fleets?",
        answer: "Fleets often use 'Fleet Rated' pricing based on the overall claims experience of the entire fleet rather than individual NCDs."
      }
    ]
  },

  // --- SPECIALTY & EMERGING ---
  {
    id: 'SP01',
    slug: 'parametric-weather',
    icon: <CloudSun className="w-6 h-6" />,
    title: "Parametric Weather",
    category: "Specialty",
    desc: "Automatic payouts triggered by weather events. Ideal for renewable energy and tourism.",
    explanation: "Unlike traditional insurance that pays based on actual loss, parametric insurance pays out a pre-agreed amount when a specific weather parameter (e.g., rainfall, wind speed, solar radiation) is met.",
    whoNeedsIt: [
      "Solar & Wind Farms",
      "Agricultural Producers",
      "Outdoor Event Organizers",
      "Tourism Operators"
    ],
    whatItCovers: [
      "Revenue loss due to low solar radiation",
      "Business interruption due to excessive rainfall",
      "Wind speed triggers for wind farms"
    ],
    whatIsNotCovered: [
      "Physical damage (requires traditional property insurance)",
      "Operational failures not caused by weather"
    ],
    commonClaimScenarios: {
      title: "Solar Farm Revenue Gap",
      description: "A solar farm in Kedah experienced an unusually cloudy month, resulting in a 30% drop in energy production. Because the solar radiation fell below the agreed threshold, the parametric policy triggered an automatic payout within 14 days, covering the revenue shortfall."
    },
    faqs: [
      {
        question: "Do I need to prove my loss?",
        answer: "No. Payouts are based solely on the data from independent weather stations or satellites."
      },
      {
        question: "How fast is the payout?",
        answer: "Extremely fast. Since there is no loss adjustment process, payouts are typically made within 14-30 days of the trigger event."
      },
      {
        question: "Can I use this for outdoor events?",
        answer: "Yes. If an event is cancelled due to rain exceeding a certain millimeter threshold, the policy pays out automatically."
      },
      {
        question: "Is this available in Malaysia?",
        answer: "Yes, we work with specialized global reinsurers to provide these innovative solutions to the Malaysian market."
      },
      {
        question: "What data source is used?",
        answer: "We use objective, third-party data from organizations like NASA, Meteoblue, or local meteorological departments."
      }
    ],
    featured: true
  },
  // --- PERSONAL & SPECIALTY ---
  {
    id: 'TR01',
    slug: 'travel-insurance',
    icon: <Plane className="w-6 h-6" />,
    title: "Travel Insurance",
    category: "Personal",
    desc: "Comprehensive protection for your journeys, covering medical, cancellations, and lost luggage.",
    explanation: "Travel insurance is designed to cover the costs and losses associated with unexpected events while traveling, both domestically and internationally.",
    whoNeedsIt: [
      "Frequent Travelers",
      "Families on Vacation",
      "Business Travelers",
      "Single Trip Travelers",
      "Annual Trip (for frequent travelers)"
    ],
    whatItCovers: [
      "Emergency medical expenses",
      "Trip cancellation or curtailment",
      "Lost, stolen, or damaged baggage",
      "Personal accident",
      "Travel delays"
    ],
    whatIsNotCovered: [
      "Pre-existing medical conditions (unless specified)",
      "Travel against medical advice",
      "Extreme sports (unless added as extension)",
      "War or civil unrest"
    ],
    commonClaimScenarios: {
      title: "Medical Emergency Abroad",
      description: "A traveler in Europe required emergency surgery for appendicitis. The travel insurance covered the hospital bills and the cost of a return flight after recovery, saving the traveler thousands of dollars."
    },
    faqs: [
      {
        question: "When should I buy travel insurance?",
        answer: "As soon as you book your trip. This ensures you are covered for trip cancellation from the moment of purchase."
      },
      {
        question: "Does it cover COVID-19?",
        answer: "Most modern policies include COVID-19 coverage for medical expenses and cancellations, but it's important to check the specific policy wording."
      },
      {
        question: "Can I buy it after I've started my trip?",
        answer: "Generally no. Most insurers require you to purchase the policy before you depart from your home country."
      },
      {
        question: "Does it cover extreme sports like skiing?",
        answer: "Standard policies often exclude high-risk activities, but you can usually add 'Winter Sports' or 'Adventure Sports' extensions."
      },
      {
        question: "What is the 'Single Trip' vs 'Annual' policy?",
        answer: "Single Trip covers one specific journey, while Annual (Multi-Trip) covers all trips you take within a year, which is more cost-effective for frequent travelers."
      }
    ]
  },
  {
    id: 'FI01',
    slug: 'fire-insurance',
    icon: <Building2 className="w-6 h-6" />,
    title: "Fire Insurance",
    category: "Property",
    desc: "Essential protection for your physical assets against fire, lightning, and additional perils.",
    explanation: "Fire insurance provides financial protection against damage or loss to your property caused by fire, lightning, or domestic explosion. It can be extended to cover a wide range of additional perils to ensure comprehensive asset protection.",
    whoNeedsIt: [
      "Homeowners",
      "Business Owners",
      "Factory Owners",
      "Warehouse Operators",
      "Property Managers"
    ],
    whatItCovers: [
      "Fire and Lightning",
      "Domestic Explosion",
      "Burglary and Housebreaking (Add-on)",
      "Plate Glass Damage (Add-on)",
      "Flood and Storm (Add-on)",
      "Impact Damage (Add-on)",
      "Bursting or Overflowing of Water Tanks (Add-on)",
      "Riot, Strike and Malicious Damage (Add-on)"
    ],
    whatIsNotCovered: [
      "Theft during or after a fire",
      "War and nuclear risks",
      "Intentional acts of destruction",
      "Consequential loss (unless specifically insured)"
    ],
    commonClaimScenarios: {
      title: "Electrical Short Circuit",
      description: "A short circuit in a warehouse's electrical room caused a fire that damaged a significant portion of the stored inventory. The Fire Insurance policy covered the replacement cost of the damaged goods and the repairs to the building structure."
    },
    faqs: [
      {
        question: "Is fire insurance mandatory in Malaysia?",
        answer: "For properties with a mortgage, banks typically require fire insurance as a condition of the loan."
      },
      {
        question: "What are 'Additional Perils'?",
        answer: "These are optional coverages you can add to a basic fire policy, such as flood, windstorm, or riot damage."
      },
      {
        question: "Does it cover my business stocks?",
        answer: "Yes, fire insurance can cover the building, plant and machinery, and stocks-in-trade."
      }
    ]
  },
  {
    id: 'EL01',
    slug: 'employee-liability',
    icon: <UserCheck className="w-6 h-6" />,
    title: "Employee Liability",
    category: "Casualty Lines",
    desc: "Protects employers against legal liability for injuries or diseases sustained by employees during their employment.",
    explanation: "Employee Liability insurance (often including Workmen's Compensation) protects businesses from the financial burden of legal claims and compensation requirements arising from workplace injuries or occupational diseases.",
    whoNeedsIt: [
      "SMEs",
      "Manufacturers",
      "Construction Companies",
      "Service Providers",
      "Any business with employees"
    ],
    whatItCovers: [
      "Legal costs for defending claims",
      "Court-awarded compensation",
      "Medical expenses related to workplace injury",
      "Loss of wages during recovery"
    ],
    whatIsNotCovered: [
      "Injuries sustained outside of work duties",
      "Intentional self-injury",
      "Fines or penalties imposed by authorities"
    ],
    commonClaimScenarios: {
      title: "Workplace Accident",
      description: "An employee at a manufacturing plant sustained an injury while operating machinery. The Employee Liability policy covered the legal defense costs and the compensation awarded to the employee for their medical treatment and rehabilitation."
    },
    faqs: [
      {
        question: "Is this the same as SOCSO?",
        answer: "SOCSO is a government-mandated social security scheme. Employee Liability/Workmen's Compensation provides additional protection and covers legal liabilities that may exceed SOCSO limits."
      },
      {
        question: "Does it cover sub-contractors?",
        answer: "Generally, it covers your direct employees. Sub-contractors should ideally have their own coverage, but you can sometimes extend your policy to include them."
      }
    ]
  },
  {
    id: 'EB01',
    slug: 'employee-benefits',
    icon: <HeartPulse className="w-6 h-6" />,
    title: "Employee Benefits",
    category: "Casualty Lines",
    desc: "Comprehensive group insurance schemes including medical, life, and personal accident for your workforce.",
    explanation: "Employee Benefits (or Group Insurance) are insurance schemes provided by an employer to its employees. These plans are essential for attracting and retaining talent, while ensuring the welfare and productivity of your workforce. We customize plans to fit your company's budget and diverse employee needs.",
    whoNeedsIt: [
      "SMEs",
      "MNCs",
      "Startups",
      "NGOs",
      "Educational Institutions"
    ],
    whatItCovers: [
      "Group Hospitalization and Surgery (GHS)",
      "Group Term Life (GTL)",
      "Group Personal Accident (GPA)",
      "Outpatient Clinical (GP & Specialist)",
      "Employee Assistance Programs",
      "Critical Illness Benefit"
    ],
    whatIsNotCovered: [
      "Congenital conditions (often limited)",
      "Cosmetic surgery and beauty treatments",
      "Expenses related to self-injury",
      "Routine dental or vision (unless specifically added)",
      "Pregnancy and childbirth (optional extension)"
    ],
    commonClaimScenarios: {
      title: "Major Surgery Support",
      description: "An employee at a local SME was diagnosed with an acute medical condition requiring immediate surgery. Through the Group Hospitalization scheme we structured for the company, the employee was admitted and treated at a top-tier private hospital with the bills settled directly by the insurer (Cashless Admission), allowing the employee to focus entirely on recovery without financial stress."
    },
    faqs: [
      {
        question: "What is the minimum number of employees required?",
        answer: "Most group medical plans start from as few as 3 to 5 employees for SMEs, making it accessible even for very small teams."
      },
      {
        question: "Can dependents be covered?",
        answer: "Yes, many employers choose to extend medical and life benefits to the spouses and children of their employees as a valuable perk."
      },
      {
        question: "Is medical check-up required for employees?",
        answer: "Usually, for standard benefits, there is 'Free Cover Limit' (FCL) where no medical check-up is required for employees unless the sum insured is exceptionally high."
      },
      {
        question: "How do 'Cashless Admissions' work?",
        answer: "Employees are issued a medical card (physical or digital) which is presented at panel private hospitals. The insurer then provides a Guarantee Letter (GL) to the hospital for direct settlement of eligible bills."
      },
      {
        question: "Can employees keep their cover if they leave the company?",
        answer: "Standard group policies are active only during employment. However, some insurers offer 'Portability' or individual conversion options at the time of resignation."
      }
    ]
  },
  {
    id: 'MA01',
    slug: 'marine-insurance',
    icon: <Ship className="w-6 h-6" />,
    title: "Marine Insurance",
    category: "Marine",
    desc: "Protection for goods in transit across the sea, as well as hull and machinery for vessels.",
    explanation: "Marine insurance covers the loss or damage of ships, cargo, terminals, and any transport by which property is transferred, acquired, or held between the points of origin and final destination.",
    whoNeedsIt: [
      "Importers & Exporters",
      "Shipping Companies",
      "Freight Forwarders",
      "Vessel Owners"
    ],
    whatItCovers: [
      "Cargo damage or loss at sea",
      "Hull and machinery damage",
      "General average contributions",
      "War and strikes risks (optional)",
      "Pollution liability"
    ],
    whatIsNotCovered: [
      "Inherent vice of the cargo",
      "Improper packing",
      "Delay in transit",
      "Insolvency of the carrier"
    ],
    commonClaimScenarios: {
      title: "Container Lost Overboard",
      description: "During a severe storm in the Indian Ocean, several containers were washed overboard from a cargo ship. The marine cargo policy covered the full value of the goods lost by the importer."
    },
    faqs: [
      {
        question: "What is 'All Risks' cover in Marine?",
        answer: "It's the broadest form of cover (Institute Cargo Clauses A), covering all risks of physical loss or damage except for specific exclusions."
      },
      {
        question: "What is 'General Average'?",
        answer: "A legal principle where all parties in a sea venture proportionally share any losses resulting from a voluntary sacrifice of part of the ship or cargo to save the whole in an emergency."
      },
      {
        question: "Does it cover inland transit?",
        answer: "Yes, most marine cargo policies can be extended to cover the journey from the warehouse to the port and from the destination port to the final warehouse."
      },
      {
        question: "How is the value of cargo determined?",
        answer: "Usually, it's the CIF (Cost, Insurance, Freight) value plus an additional 10% to cover anticipated profit."
      },
      {
        question: "Is war risk included?",
        answer: "War and Strikes risks are usually excluded from the main policy but can be added back as a separate set of clauses for a small additional premium."
      }
    ]
  },
  {
    id: 'PT01',
    slug: 'pet-insurance',
    icon: <Dog className="w-6 h-6" />,
    title: "Pet Insurance",
    category: "Personal",
    desc: "Peace of mind for your furry friends, covering vet bills, surgeries, and third-party liability.",
    explanation: "Pet insurance helps cover the cost of veterinary care if your pet becomes ill or is injured in an accident. Some policies also cover third-party liability if your pet causes damage or injury to others.",
    whoNeedsIt: [
      "Dog Owners",
      "Cat Owners",
      "Pet Breeders"
    ],
    whatItCovers: [
      "Veterinary fees for illness or injury",
      "Surgical procedures",
      "Third-party liability (e.g., if your dog bites someone)",
      "Death by accident or illness",
      "Theft or straying reward"
    ],
    whatIsNotCovered: [
      "Pre-existing conditions",
      "Routine check-ups and vaccinations",
      "Grooming and cosmetic procedures",
      "Pregnancy and giving birth"
    ],
    commonClaimScenarios: {
      title: "Emergency Surgery",
      description: "A golden retriever swallowed a foreign object and required emergency surgery to remove it. The pet insurance covered 80% of the surgical and post-operative care costs, which totaled over RM 5,000."
    },
    faqs: [
      {
        question: "Is there an age limit for pet insurance?",
        answer: "Most insurers have a minimum age (e.g., 8 weeks) and a maximum age for new policies (e.g., 8-10 years), though once insured, cover can often continue for life."
      },
      {
        question: "Does it cover vaccinations?",
        answer: "Standard policies usually exclude routine care like vaccinations and deworming, as these are predictable costs."
      },
      {
        question: "What is the 'Co-payment'?",
        answer: "This is the percentage of the claim that you are responsible for paying (e.g., 20%), while the insurer pays the remaining 80%."
      },
      {
        question: "Does it cover hereditary conditions?",
        answer: "Some policies do, while others exclude them. It's important to check if your pet's breed has known hereditary issues."
      },
      {
        question: "Can I use any vet?",
        answer: "Most policies allow you to use any registered veterinarian in Malaysia, but some may have a network of preferred providers."
      }
    ]
  }
];
