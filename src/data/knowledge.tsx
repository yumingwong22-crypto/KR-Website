export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 'BLOG01',
    slug: 'professional-indemnity-architect-malaysia',
    title: "Do I need Professional Indemnity as an architect in Malaysia?",
    excerpt: "Understanding the legal requirements and risk profile for architects under the Board of Architects Malaysia (LAM).",
    content: `
# Do I need Professional Indemnity as an architect in Malaysia?

As an architect in Malaysia, you are not just designing buildings; you are managing significant risks. Karwai Risk Consultancy PLT understands that under the Board of Architects Malaysia (LAM), architects are held to high professional standards.

## Why PI is Essential
Professional Indemnity (PI) insurance is designed to protect you if a client claims that your professional advice or design was negligent and caused them financial loss.

### Common Risks for Architects:
*   **Design Errors:** Structural miscalculations or non-compliance with building codes.
*   **Project Delays:** If your design delays the project, the developer may claim for lost revenue.
*   **Inadequate Supervision:** Claims that you failed to properly oversee the construction process.

## Is it Mandatory?
While LAM strongly encourages PI, many developers and government contracts (JKR) make it a mandatory requirement before a project can be awarded.

## Conclusion
Having PI is not just about compliance; it's about protecting your professional reputation and your firm's financial future.
    `,
    date: "2025-10-15",
    author: "Karwai Risk Consultancy PLT",
    category: "Buying Guide",
    image: "https://picsum.photos/seed/architect/800/400"
  },
  {
    id: 'BLOG02',
    slug: 'marine-cargo-claim-guide',
    title: "What happens if my goods are damaged at sea — a step by step guide",
    excerpt: "A practical guide for manufacturers and traders on how to handle a marine cargo claim in Malaysia.",
    content: `
# What happens if my goods are damaged at sea?

Marine cargo claims can be complex, but following the right steps immediately can ensure a smooth settlement.

## Step 1: Immediate Notification
Notify your insurance advisor and the carrier (shipping line) as soon as damage is discovered.

## Step 2: Joint Survey
Arrange for a joint survey with the insurer's appointed surveyor and the carrier's representative.

## Step 3: Documentation
Prepare the following documents:
*   Original Policy or Certificate of Insurance
*   Bill of Lading
*   Commercial Invoice & Packing List
*   Survey Report
*   Claim Form

## Step 4: Mitigation
Take all reasonable steps to minimize further loss, such as separating damaged goods from sound ones.

## Conclusion
At Karwai Risk Consultancy PLT, we act as your advocate during this entire process, ensuring the insurer honors the policy terms.
    `,
    date: "2025-11-02",
    author: "Claims Team",
    category: "Claim Story",
    image: "https://picsum.photos/seed/marine/800/400"
  },
  {
    id: 'BLOG03',
    slug: 'penang-factory-fire-policy-check',
    title: "5 things every Penang factory owner should check in their fire policy",
    excerpt: "Don't wait for a fire to find out you're underinsured. Check these five critical areas today.",
    content: `
# 5 things every Penang factory owner should check in their fire policy

Penang's manufacturing corridors are the heart of Malaysia's economy. However, many factory owners are unknowingly underinsured.

## 1. Sum Insured (Reinstatement Value)
Ensure your sum insured reflects the *current* cost to rebuild and replace machinery, not the book value.

## 2. Business Interruption (BI)
Fire insurance covers the physical damage, but BI covers the lost profits and fixed costs while you're unable to operate.

## 3. Stock in Trade
If your stock levels fluctuate, consider a 'Stock Declaration' policy to avoid paying for cover you don't need or being underinsured during peak periods.

## 4. Removal of Debris
The cost of clearing a burnt-out factory site can be massive. Ensure this clause is included.

## 5. Adjacent Risks
In dense industrial areas like Bayan Lepas, a fire in a neighbor's factory can affect you. Check your 'Impact Damage' and 'Smoke Damage' clauses.
    `,
    date: "2025-12-10",
    author: "Risk Consultant",
    category: "Risk Alert",
    image: "https://picsum.photos/seed/factory/800/400"
  },
  {
    id: 'BLOG04',
    slug: 'understanding-directors-officers-liability',
    title: "Understanding Directors & Officers (D&O) Liability in Malaysia",
    excerpt: "A simple explanation of why company directors need personal protection against legal actions.",
    content: `
# Understanding Directors & Officers (D&O) Liability

In today's regulatory environment, directors and officers of Malaysian companies face increasing scrutiny from regulators, shareholders, and employees.

## What is D&O?
D&O insurance provides financial protection for the personal assets of directors and officers if they are sued for 'wrongful acts' in their capacity as leaders of the company.

## Key Risks:
*   **Regulatory Actions:** Investigations by SSM, SC, or other bodies.
*   **Shareholder Suits:** Claims of mismanagement or breach of fiduciary duty.
*   **Employment Practices:** Claims of wrongful dismissal or discrimination.

## Conclusion
D&O is no longer just for public-listed companies; private SMEs in Malaysia are increasingly seeing the value in this protection.
    `,
    date: "2026-01-05",
    author: "Karwai Risk Consultancy PLT",
    category: "Explanation",
    image: "https://picsum.photos/seed/office/800/400"
  }
];

export const claimsProcess = {
  steps: [
    {
      title: "Immediate Notification",
      desc: "Contact us or the insurer immediately. For urgent motor or fire claims, we are available via WhatsApp 24/7."
    },
    {
      title: "Document Preparation",
      desc: "Gather all relevant documents (police reports, invoices, photos of damage). We will provide a specific checklist for your claim type."
    },
    {
      title: "Survey & Assessment",
      desc: "The insurer may appoint an independent loss adjuster or surveyor to assess the damage. We will be present during major surveys."
    },
    {
      title: "Claim Submission",
      desc: "We review your documents and submit the formal claim to the insurer on your behalf."
    },
    {
      title: "Settlement & Payment",
      desc: "Once the claim is approved, the insurer will issue the payment. We ensure the settlement amount is fair and accurate."
    }
  ],
  documents: [
    {
      type: "Motor Claim",
      docs: ["Police Report", "Driver's License", "Vehicle Registration Card", "Insurance Policy"]
    },
    {
      type: "Fire / Property Claim",
      docs: ["Fire Brigade Report", "Police Report", "Inventory List of Damaged Items", "Repair Quotations"]
    },
    {
      type: "Marine Cargo",
      docs: ["Bill of Lading", "Commercial Invoice", "Packing List", "Survey Report"]
    },
    {
      type: "Liability Claim",
      docs: ["Letter of Demand from Third Party", "Incident Report", "Witness Statements", "Photos of Scene"]
    }
  ],
  commitment: "We are committed to providing the best services there is in the market. Our team will be with you every step of the way, guiding you from the initial reporting of the incident until you receive your final settlement."
};
