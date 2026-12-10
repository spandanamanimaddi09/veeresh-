export type ChecklistCategoryId =
  | 'fresh'
  | 'renewal'
  | 'tatkaal'
  | 'minor'
  | 'lost'
  | 'modification';

export interface AgencyProfile {
  name: string;
  proprietor: string;
  shortLandmark: string;
  fullAddress: string;
  cityStatePin: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDigits: string;
  rating: string;
  ratingSource: string;
  hoursWeekday: string;
  hoursSunday: string;
  mapsUrl: string;
}

export const AGENCY_INFO: AgencyProfile = {
  name: 'M V Passport Services',
  proprietor: 'Managed by M. Veeresh',
  shortLandmark: 'Opposite Sai Baba Temple, Secunderabad',
  fullAddress:
    'Opposite Sai Baba Temple, Kummari Guda / Clock Tower Area, S.D. Road, Secunderabad, Telangana – 500003',
  cityStatePin: 'Secunderabad, Telangana 500003',
  phoneDisplay: '+91 84011 73484',
  phoneHref: 'tel:+918401173484',
  whatsappDigits: '918401173484',
  rating: '4.7 / 5',
  ratingSource: 'Justdial Verified Rating',
  hoursWeekday: 'Mon – Sat · 9:30 AM – 8:00 PM',
  hoursSunday: 'Sunday · Prior Business Appointment Only',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sai+Baba+Temple+Clock+Tower+Kummari+Guda+Secunderabad+500003',
};

export interface WhatsAppTemplate {
  id: string;
  label: string;
  subtitle: string;
  message: string;
}

export const WHATSAPP_INQUIRY_TEMPLATES: WhatsAppTemplate[] = [
  {
    id: 'corporate-travel',
    label: 'Corporate & Business Travel',
    subtitle: 'Executive renewals, urgent travel & multi-applicant coordination',
    message:
      'Dear M V Passport Services,\n\nI am reaching out regarding passport assistance for business / corporate travel purposes. Kindly share your available consultation slot and required documentation.\n\nThank you.',
  },
  {
    id: 'tatkaal-priority',
    label: 'Tatkaal Priority Filing',
    subtitle: 'Time-sensitive appointments & 3-ID eligibility verification',
    message:
      'Dear M V Passport Services,\n\nI require urgent Tatkaal passport filing assistance in Secunderabad. Please let me know the earliest appointment availability and document verification process.\n\nThank you.',
  },
  {
    id: 'fresh-renewal',
    label: 'Fresh Application / Renewal',
    subtitle: 'Standard adult passport filing, re-issue, or address update',
    message:
      'Dear M V Passport Services,\n\nI would like to schedule formal assistance for a fresh passport / passport renewal application. Please advise on the required documents and consultation timings.\n\nThank you.',
  },
  {
    id: 'pcc-and-all-services',
    label: 'PCC, ECNR & Special Passport Requests',
    subtitle: 'Police Clearance Certificates, jumbo booklets, senior citizens & custom cases',
    message:
      'Dear M V Passport Services,\n\nI would like to inquire regarding Police Clearance Certificate (PCC) / ECNR endorsement / specialized passport assistance. Please let me know the required documents and process.\n\nThank you.',
  },
];

export const ADDITIONAL_PASSPORT_SERVICES: string[] = [
  'Police Clearance Certificate (PCC) for Employment & Immigration',
  'ECNR / Non-ECR Status Conversion',
  '60-Page Jumbo Passport Booklet Upgrade',
  'Senior Citizen Priority Appointment Filing',
  'Date of Birth & Place of Birth Rectification',
  'Given Name / Surname Split & Alignment',
  'Emigration & Employment Visa Document Checks',
  'RPO Secunderabad File Inquiry Guidance',
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${AGENCY_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export interface PassportServiceItem {
  id: string;
  index: string;
  title: string;
  categoryLabel: string;
  turnaroundNote: string;
  description: string;
  deliverables: string[];
  linkedChecklistId: ChecklistCategoryId;
  featured?: boolean;
}

export const PASSPORT_SERVICES: PassportServiceItem[] = [
  {
    id: 'fresh-passport',
    index: '01',
    title: 'Fresh Passport Application Filing',
    categoryLabel: 'Individual & Executive',
    turnaroundNote: 'Same-Day Online Submission',
    description:
      'Comprehensive preparation for first-time adult applicants and working professionals, covering identity and educational record verification, accurate Passport Seva portal entry, and PSK slot scheduling.',
    deliverables: [
      'Complete Passport Seva application entry and multi-field verification',
      'ECNR / ECR eligibility assessment based on academic credentials',
      'Appointment scheduling at Secunderabad, Begumpet, or nearest PSK',
    ],
    linkedChecklistId: 'fresh',
    featured: true,
  },
  {
    id: 'passport-renewal',
    index: '02',
    title: 'Passport Renewal & Corporate Re-issue',
    categoryLabel: 'Validity & Exhausted Pages',
    turnaroundNote: 'Priority Slot Guidance',
    description:
      'Structured re-issue processing for frequent flyers, corporate travellers, and residents with passports nearing expiry, exhausted visa pages, or updated residential addresses.',
    deliverables: [
      'Prior passport audit and accurate re-issue classification',
      'Residential address verification for relocated applicants',
      'Pre-appointment document dossier review for single-visit clearance',
    ],
    linkedChecklistId: 'renewal',
  },
  {
    id: 'tatkaal-urgent',
    index: '03',
    title: 'Tatkaal Urgent Passport Assistance',
    categoryLabel: 'Time-Sensitive Travel',
    turnaroundNote: 'Strict Multi-ID Audit',
    description:
      'Rigorous pre-screening for urgent international business or personal travel. We verify that your three government identity documents align verbatim before confirming an expedited Tatkaal slot.',
    deliverables: [
      'Three-document Tatkaal compliance verification prior to payment',
      'Standard Annexure E declaration preparation',
      'Expedited appointment monitoring across Hyderabad & Secunderabad PSKs',
    ],
    linkedChecklistId: 'tatkaal',
    featured: true,
  },
  {
    id: 'minor-passport',
    index: '04',
    title: 'Minor & Dependent Passports',
    categoryLabel: 'Under 18 Years',
    turnaroundNote: 'Annexure D / C Drafting',
    description:
      'Dedicated filing support for dependent children and students, ensuring proper parental consent annexures, birth certificate matching, and guardian documentation.',
    deliverables: [
      'Annexure D / C parental consent preparation',
      'Birth record and parental passport cross-verification',
      'Academic bonafide and residential linkage guidance',
    ],
    linkedChecklistId: 'minor',
  },
  {
    id: 'name-spouse-modification',
    index: '05',
    title: 'Name, Spouse & Address Modifications',
    categoryLabel: 'Particulars Update',
    turnaroundNote: 'Civil & Gazette Compliance',
    description:
      'Formal amendment filings for name spelling rectifications, spouse endorsement following marriage, date-of-birth corrections, and updated permanent or current addresses.',
    deliverables: [
      'Marriage certificate and spouse record cross-verification',
      'Newspaper and Gazette compliance guidance for full name changes',
      'Line-by-line applicant sign-off prior to portal lock',
    ],
    linkedChecklistId: 'modification',
  },
  {
    id: 'lost-damaged-reissue',
    index: '06',
    title: 'Lost, Stolen or Damaged Re-issue',
    categoryLabel: 'Special Re-issuance',
    turnaroundNote: 'FIR & Annexure F Filing',
    description:
      'Methodical re-issuance handling for misplaced, stolen, or physically damaged passport booklets, preparing accurate Annexure F declarations and police verification linkage.',
    deliverables: [
      'Formal Annexure F incident statement drafting',
      'Police FIR / lost-article report verification check',
      'Historical passport reference retrieval assistance',
    ],
    linkedChecklistId: 'lost',
  },
];

export interface ChecklistItem {
  id: string;
  label: string;
  group: 'Identity Proof' | 'Address Proof' | 'Supporting Documents';
  mandatory: boolean;
  note?: string;
}

export interface ChecklistCategoryData {
  id: ChecklistCategoryId;
  shortLabel: string;
  fullTitle: string;
  linkedServiceTitle: string;
  summary: string;
  tip: string;
  items: ChecklistItem[];
}

export const CHECKLIST_CATEGORIES: ChecklistCategoryData[] = [
  {
    id: 'fresh',
    shortLabel: 'Fresh Adult',
    fullTitle: 'Fresh Passport (Adult 18+ Years)',
    linkedServiceTitle: 'Fresh Passport Application Filing',
    summary:
      'Bring original documents plus one self-attested photocopy set to our Secunderabad desk for verification.',
    tip: 'Carry your original 10th / SSC marks memo or degree certificate so we can file your application under Non-ECR (ECNR) status.',
    items: [
      {
        id: 'fresh-aadhaar',
        label: 'Aadhaar Card (with updated mobile number & address)',
        group: 'Identity Proof',
        mandatory: true,
        note: 'Primary photo ID and current address match',
      },
      {
        id: 'fresh-pan',
        label: 'PAN Card or Voter ID (EPIC)',
        group: 'Identity Proof',
        mandatory: true,
        note: 'Recommended second government photo ID',
      },
      {
        id: 'fresh-address',
        label: 'Current Address Proof (Bank Passbook / Utility Bill / Rental Agreement)',
        group: 'Address Proof',
        mandatory: true,
        note: 'Must show at least 1 year of current residence if different from Aadhaar',
      },
      {
        id: 'fresh-dob',
        label: 'Date of Birth Proof (Birth Certificate / 10th SSC Memo / Transfer Certificate)',
        group: 'Supporting Documents',
        mandatory: true,
      },
      {
        id: 'fresh-ecnr',
        label: '10th Pass Certificate or Higher Educational Qualification (for ECNR)',
        group: 'Supporting Documents',
        mandatory: false,
        note: 'Avoids Emigration Check Required stamp',
      },
    ],
  },
  {
    id: 'renewal',
    shortLabel: 'Renewal',
    fullTitle: 'Passport Renewal / Re-issue',
    linkedServiceTitle: 'Passport Renewal & Re-issue',
    summary:
      'Applicable for passports expiring within 12 months, expired within 3 years, or out of blank visa pages.',
    tip: 'If your residential address has not changed from the old passport, renewal processing is significantly faster.',
    items: [
      {
        id: 'ren-old-passport',
        label: 'Original Old Passport (along with self-attested copy of first & last 2 pages)',
        group: 'Supporting Documents',
        mandatory: true,
      },
      {
        id: 'ren-aadhaar',
        label: 'Aadhaar Card (matching current residential address)',
        group: 'Identity Proof',
        mandatory: true,
      },
      {
        id: 'ren-address-change',
        label: 'Updated Address Proof (Electricity / Gas / Bank Statement if address changed)',
        group: 'Address Proof',
        mandatory: false,
        note: 'Required only if moving from address printed on old passport',
      },
      {
        id: 'ren-ecnr',
        label: '10th Certificate / Previous ECNR Endorsement Page',
        group: 'Supporting Documents',
        mandatory: false,
      },
    ],
  },
  {
    id: 'tatkaal',
    shortLabel: 'Tatkaal',
    fullTitle: 'Tatkaal Urgent Passport Application',
    linkedServiceTitle: 'Tatkaal Urgent Passport Assistance',
    summary:
      'Tatkaal counters require strict multi-document alignment across 3 standard identity proofs with zero spelling mismatches.',
    tip: 'Ensure your name, father’s name, and date of birth match letter-for-letter across Aadhaar, PAN, and Passport/Birth records.',
    items: [
      {
        id: 'tat-aadhaar',
        label: 'Aadhaar Card (with active OTP mobile)',
        group: 'Identity Proof',
        mandatory: true,
      },
      {
        id: 'tat-pan',
        label: 'PAN Card',
        group: 'Identity Proof',
        mandatory: true,
      },
      {
        id: 'tat-third-id',
        label: 'Third Approved Photo ID (Voter ID / Driving Licence / Bank Passbook with Photo)',
        group: 'Identity Proof',
        mandatory: true,
        note: 'At least 3 distinct IDs from the official list are required for Tatkaal',
      },
      {
        id: 'tat-annexure-e',
        label: 'Signed Annexure E Standard Declaration',
        group: 'Supporting Documents',
        mandatory: true,
        note: 'Prepared at our office during filing',
      },
      {
        id: 'tat-dob',
        label: 'Birth Certificate or 10th / SSC Marks Memo',
        group: 'Supporting Documents',
        mandatory: true,
      },
    ],
  },
  {
    id: 'minor',
    shortLabel: 'Minor (<18)',
    fullTitle: 'Minor Passport (Below 18 Years)',
    linkedServiceTitle: 'Minor & Student Passports',
    summary:
      'Both parents’ presence or notarized consent is needed depending on passport status and custody.',
    tip: 'If at least one parent already holds a valid passport with spouse name endorsed, the minor’s police verification is often post-issuance or waived.',
    items: [
      {
        id: 'min-birth',
        label: 'Municipal Birth Certificate of the Minor (with both parents’ names)',
        group: 'Supporting Documents',
        mandatory: true,
      },
      {
        id: 'min-parents-passports',
        label: 'Original & Copies of Both Parents’ Passports (or Aadhaar/PAN if no passport)',
        group: 'Identity Proof',
        mandatory: true,
      },
      {
        id: 'min-annexure-d',
        label: 'Annexure D Declaration Signed by Both Parents',
        group: 'Supporting Documents',
        mandatory: true,
        note: 'Annexure C required if applying through a single parent',
      },
      {
        id: 'min-address',
        label: 'Parent’s Current Address Proof (Aadhaar / Bank Passbook / Utility Bill)',
        group: 'Address Proof',
        mandatory: true,
      },
      {
        id: 'min-photo',
        label: '2 Passport-Size White Background Photos (for infants/toddlers under 4 years)',
        group: 'Supporting Documents',
        mandatory: false,
      },
    ],
  },
  {
    id: 'modification',
    shortLabel: 'Name / Spouse',
    fullTitle: 'Name Correction, Spouse Addition & Address Update',
    linkedServiceTitle: 'Name, Spouse & Address Modifications',
    summary:
      'Updates existing personal particulars via the Re-issue module with supporting legal or civil records.',
    tip: 'Bring the original marriage certificate when endorsing a spouse name; we review every character before final submission.',
    items: [
      {
        id: 'mod-old-passport',
        label: 'Original Passport with Copy of Bio & Address Pages',
        group: 'Supporting Documents',
        mandatory: true,
      },
      {
        id: 'mod-marriage',
        label: 'Marriage Certificate & Spouse Passport / Aadhaar Copy (for Spouse Addition)',
        group: 'Supporting Documents',
        mandatory: false,
      },
      {
        id: 'mod-address',
        label: 'New Residential Address Proof (Aadhaar / Utility Bill / Bank Statement)',
        group: 'Address Proof',
        mandatory: false,
      },
      {
        id: 'mod-gazette',
        label: 'Gazette Notification + 2 Newspaper Clippings (for complete name change)',
        group: 'Identity Proof',
        mandatory: false,
        note: 'Only needed for full name changes, not minor spelling fixes',
      },
    ],
  },
  {
    id: 'lost',
    shortLabel: 'Lost / Damaged',
    fullTitle: 'Lost, Stolen or Damaged Passport Re-issue',
    linkedServiceTitle: 'Lost, Stolen or Damaged Re-issue',
    summary:
      'Mandatory police reporting and Annexure F affidavit steps apply before a replacement booklet is issued.',
    tip: 'If you have a photocopy or photo of the lost passport number and issue date, bring it along—it speeds up verification.',
    items: [
      {
        id: 'lost-fir',
        label: 'Original Police FIR / Lost Article Report (from local Police Station or MeeSeva)',
        group: 'Supporting Documents',
        mandatory: true,
      },
      {
        id: 'lost-annexure-f',
        label: 'Completed Annexure F Declaration (how & where passport was lost/damaged)',
        group: 'Supporting Documents',
        mandatory: true,
        note: 'Drafted cleanly at our Secunderabad desk',
      },
      {
        id: 'lost-id',
        label: 'Aadhaar Card & PAN Card / Voter ID',
        group: 'Identity Proof',
        mandatory: true,
      },
      {
        id: 'lost-damaged-booklet',
        label: 'Damaged Original Passport Booklet (if applying under Damaged category)',
        group: 'Supporting Documents',
        mandatory: false,
      },
      {
        id: 'lost-old-copy',
        label: 'Photocopy of Old Passport (if available)',
        group: 'Supporting Documents',
        mandatory: false,
      },
    ],
  },
];

export interface VisitRouteTab {
  id: string;
  label: string;
  heading: string;
  distanceBadge: string;
  steps: string[];
  landmarkNote: string;
}

export const VISIT_ROUTES: VisitRouteTab[] = [
  {
    id: 'clock-tower',
    label: 'From Clock Tower',
    heading: 'Walking from Secunderabad Clock Tower Junction',
    distanceBadge: '2–3 min walk · ~200m',
    steps: [
      'Start at the historic Secunderabad Clock Tower traffic junction on S.D. Road.',
      'Head toward the Second Bazaar / Kummari Guda lane directly off Clock Tower Circle.',
      'Look for the prominent Sai Baba Temple landmark—M V Passport Services is located directly opposite the temple.',
    ],
    landmarkNote: 'Best landmark for auto-rickshaw or cab drivers: "Clock Tower Sai Baba Temple, Kummari Guda".',
  },
  {
    id: 'metro-rail',
    label: 'Metro & Railway',
    heading: 'Arriving via Secunderabad Station or Parade Ground Metro',
    distanceBadge: '5–8 min · 1.1 km',
    steps: [
      'Exit Secunderabad Railway Station (Platform 1 / Main Gate) or Parade Ground Metro Station (Blue/Green Line interchange).',
      'Take S.D. Road (Sarojini Devi Road) toward Clock Tower Junction by auto or TSRTC bus.',
      'Alight near Clock Tower / Kummari Guda and walk 150 meters to the lane opposite Sai Baba Temple.',
    ],
    landmarkNote: 'Convenient morning access before 10:30 AM PSK appointment slots.',
  },
  {
    id: 'rpo-secunderabad',
    label: 'Near RPO Office',
    heading: 'Proximity to Regional Passport Office (RPO) Secunderabad',
    distanceBadge: '2 min · Same Locality',
    steps: [
      'Situated in the same Kummari Guda / S.D. Road civic corridor as the Regional Passport Office (RPO), Secunderabad.',
      'Ideal if you need last-minute printout corrections, Annexure drafting, or document cross-checks prior to visiting RPO.',
      'Call +91 84011 73484 when approaching Clock Tower for quick directional help.',
    ],
    landmarkNote: 'Note: We are an independent private consultancy desk, not an official government RPO counter.',
  },
  {
    id: 'visit-prep',
    label: 'Visit Hours & Prep',
    heading: 'Before You Visit Our Secunderabad Desk',
    distanceBadge: 'Mon – Sat · 9:30 AM – 8:00 PM',
    steps: [
      'Carry original identity, address, and date-of-birth documents (plus your old passport for renewals).',
      'Ensure your Aadhaar-linked mobile number is active on your phone to receive Passport Seva / DigiLocker OTPs.',
      'Call or WhatsApp ahead on +91 84011 73484 if visiting after 6:30 PM or on Sunday.',
    ],
    landmarkNote: 'Quick document pre-checks can also be started via WhatsApp before traveling.',
  },
];

export interface CustomerReview {
  id: string;
  reviewer: string;
  serviceUsed: string;
  dateContext: string;
  rating: string;
  quote: string;
}

export const VERIFIED_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    reviewer: 'Ramesh K.',
    serviceUsed: 'Tatkaal Passport Filing',
    dateContext: 'Secunderabad · Justdial Review',
    rating: '5.0 / 5',
    quote:
      'Needed an urgent Tatkaal slot for work travel. Veeresh verified my three IDs on the spot, filled the form cleanly, and guided me on the exact documents to carry to Begumpet PSK.',
  },
  {
    id: 'rev-2',
    reviewer: 'Priya S.',
    serviceUsed: 'Passport Renewal & Spouse Name',
    dateContext: 'Trimulgherry · Justdial Review',
    rating: '5.0 / 5',
    quote:
      'Very straightforward and polite service right opposite Sai Baba Temple. They checked my marriage certificate and address proof thoroughly so my counter verification finished in one visit.',
  },
  {
    id: 'rev-3',
    reviewer: 'Srinivas R.',
    serviceUsed: 'Fresh Family Passports',
    dateContext: 'Malkajgiri · Justdial Review',
    rating: '4.5 / 5',
    quote:
      'Helpful guidance for my parents’ and child’s fresh applications, especially organizing Annexure D and ECNR records without confusion.',
  },
];

export const DATA_ACCURACY_PLEDGE = [
  {
    step: '01',
    title: 'Side-by-Side Original Review',
    detail: 'Every spelling, father/mother name, and pin code is matched directly against your physical Aadhaar, PAN, and 10th certificate.',
  },
  {
    step: '02',
    title: 'Applicant Screen Confirmation',
    detail: 'Before final submission on the Passport Seva portal, you verify every entered field on screen so nothing is locked with typos.',
  },
  {
    step: '03',
    title: 'Transparent Fee & Receipt Clarity',
    detail: 'Government portal fees and consultancy assistance charges are clearly separated with your ARN / appointment slip handed over immediately.',
  },
];
