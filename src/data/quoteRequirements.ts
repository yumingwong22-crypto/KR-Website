// What we need from clients before we can request quotes, and how long quotes typically take.
// Shown on the product pages for covers that need full underwriting, and used by the quote form.
// Turnaround is counted from the day we receive complete information.

export const QUOTE_TURNAROUND = {
  standard: '3–5 working days',
  complex: '7–14 working days',
};

export const quoteRequirements: Record<string, { formTitle: string; documents: string[] }> = {
  'professional-indemnity': {
    formTitle: 'Professional Indemnity Insurance',
    documents: [
      'Completed proposal form (we will send it to you)',
      'Your profession and the services you provide',
      'Fee income for the last 3 years and your largest contract',
      'Claims or complaints in the last 5 years, if any',
      'Limit of indemnity required, or the insurance clause from your contract',
    ],
  },
  'commercial-general-liability': {
    formTitle: 'Commercial General Liability',
    documents: [
      'Completed proposal form (we will send it to you)',
      'Business activities, annual turnover and number of employees',
      'Premises addresses',
      'Claims history for the last 3–5 years',
      'Limit required, or the insurance clause from your contract',
    ],
  },
  'contractors-all-risk': {
    formTitle: 'Contractors All Risk (CAR)',
    documents: [
      'Completed proposal form (we will send it to you)',
      'Contract value, contract period and maintenance period',
      'Site location and scope of works',
      'Names of the principal (employer) and the contractors',
      'The insurance clause from the contract or letter of award',
    ],
  },
  'erection-all-risk': {
    formTitle: 'Erection All Risk (EAR)',
    documents: [
      'Completed proposal form (we will send it to you)',
      'Value of the machinery or plant being installed',
      'Installation period, including testing and commissioning',
      'Site location and the installer or contractor',
      'The insurance clause from the contract or purchase order',
    ],
  },
  'employee-liability': {
    formTitle: "Employer's Liability & Workmen's Compensation",
    documents: [
      'Completed proposal form (we will send it to you)',
      'Number of workers by job type',
      'Estimated annual wages for each group',
      'Nature of work and work locations',
      'Claims history for the last 3 years, if any',
    ],
  },
};

// Quote form titles (from the homepage cover list) that need full underwriting.
export const underwrittenCoverTitles = [
  'Professional Indemnity Insurance',
  'Commercial General Liability',
  'Contractors All Risk (CAR)',
  'Erection All Risk (EAR)',
  "Employer's Liability & Workmen's Compensation",
];
