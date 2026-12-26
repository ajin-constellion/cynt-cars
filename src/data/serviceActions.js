// ---------------------------------------------------------------------------
// Mynt Cars — config-driven quick actions (sell, check, manage, info pages)
// Each action renders inside <ActionModal />.
// ---------------------------------------------------------------------------

const regField = {
  name: 'reg',
  label: 'Vehicle registration number',
  placeholder: 'e.g. MH02 AB 1234',
};

const sellFields = [
  { name: 'brand', label: 'Car brand', placeholder: 'e.g. Hyundai' },
  { name: 'model', label: 'Model & variant', placeholder: 'e.g. i20 Sportz' },
  { name: 'year', label: 'Registration year', placeholder: 'e.g. 2020' },
  { name: 'phone', label: 'Mobile number', placeholder: '10-digit mobile number', type: 'tel' },
];

export const SERVICE_ACTIONS = {
  // ---- Sell ---------------------------------------------------------------
  sell: {
    kind: 'form',
    badge: 'Sell with Mynt',
    title: 'Get an instant quote',
    subtitle: 'Tell us a little about your car — takes about 2 minutes and needs no documents yet.',
    fields: sellFields,
    cta: 'Get instant quote',
    successTitle: 'Your quote is locked for 3 days!',
    successText:
      'A Mynt expert will call you within 15 minutes to schedule your free doorstep inspection. Payment lands within 24 hours of you saying yes.',
    result: 'Estimated price: ₹5.85 L – ₹6.40 L',
  },

  // ---- Car check services -------------------------------------------------
  'check-car': {
    kind: 'form',
    badge: '100% free',
    title: 'Free car check',
    subtitle: 'Enter a registration number or VIN to check accident, theft, flood and service history.',
    fields: [{ name: 'reg', label: 'Registration number or VIN', placeholder: 'e.g. MH02 AB 1234' }],
    cta: 'Check a car',
    successTitle: 'No red flags found!',
    successText:
      'Accident, theft, flood and service history are all clean in this demo report. We’ve sent the full report to your mobile.',
    result: 'VIN + RC report · 100% free',
  },
  inspection: {
    kind: 'form',
    badge: 'Doorstep',
    title: 'Book a 200-point inspection',
    subtitle: 'A certified engineer inspects engine, frame, paint and electricals at your doorstep or hub.',
    fields: [regField],
    cta: 'Book inspection',
    successTitle: 'Inspection requested!',
    successText:
      'A Mynt engineer will call you within 15 minutes to confirm a slot. Inspection starts from ₹999 and takes about 45 minutes.',
    result: 'Doorstep inspection · From ₹999',
  },
  valuation: {
    kind: 'form',
    badge: 'Live pricing',
    title: 'Get your car valuation',
    subtitle: 'Know what your car is really worth today, powered by live market pricing.',
    fields: sellFields.slice(0, 3),
    cta: 'Get valuation',
    successTitle: 'Your car’s value is ready!',
    successText:
      'This estimate is based on 1.2 lakh+ live transactions. Prices move weekly — lock your offer with a free inspection.',
    result: 'Estimated market value: ₹5.40 L – ₹6.15 L',
  },
  challan: {
    kind: 'form',
    badge: 'Instant pay',
    title: 'Challan check',
    subtitle: 'Find pending traffic challans across all states and pay them instantly in one place.',
    fields: [regField],
    cta: 'Check challans',
    successTitle: 'No pending challans found',
    successText:
      'Your vehicle has no pending traffic challans in this demo check. We’ll notify you if anything new shows up.',
    result: 'All 28 states checked',
  },

  // ---- Manage vehicle -----------------------------------------------------
  'manage-challan': {
    kind: 'form',
    title: 'Challan check & pay',
    subtitle: 'Find and clear pending challans across India in under a minute.',
    fields: [regField],
    cta: 'Check challans',
    successTitle: 'No pending challans found',
    successText: 'Your vehicle is all clear in this demo check. A receipt has been sent to your mobile.',
    result: 'All 28 states checked',
  },
  'manage-insurance': {
    kind: 'form',
    title: 'Insurance renewal',
    subtitle: 'Compare plans from top insurers and renew with up to 15% off.',
    fields: [regField],
    cta: 'Get quotes',
    successTitle: '3 insurer quotes are ready',
    successText:
      'We’ve shortlisted comprehensive plans with up to 15% renewal discount. A Mynt advisor will call you to complete the paperless renewal.',
    result: 'Up to 15% off · Zero paperwork',
  },
  'manage-service': {
    kind: 'form',
    title: 'Car service & repair',
    subtitle: 'Doorstep servicing, body repair and detailing by certified technicians.',
    fields: [regField],
    cta: 'Book service',
    successTitle: 'Service slot available!',
    successText:
      'A certified Mynt technician can visit you this week. We’ll call within 15 minutes to confirm your slot and pickup time.',
    result: 'Doorstep service · 1,000 km warranty',
  },
  'manage-rc': {
    kind: 'form',
    title: 'RC details',
    subtitle: 'View owner, registration and RTO details for any vehicle instantly.',
    fields: [regField],
    cta: 'View RC info',
    successTitle: 'RC details verified',
    successText:
      'Registration is active with a clean RTO record in this demo lookup. Full owner and RTO details have been sent to your mobile.',
    result: 'Owner, RTO & registration status verified',
  },
  'manage-fastag': {
    kind: 'form',
    title: 'FASTag recharge',
    subtitle: 'Recharge any bank FASTag or buy a new one with instant activation.',
    fields: [{ name: 'reg', label: 'Vehicle or FASTag number', placeholder: 'e.g. MH02 AB 1234' }],
    cta: 'Recharge FASTag',
    successTitle: 'Recharge link sent!',
    successText:
      'Open the secure payment link on your mobile to top up instantly. A new FASTag can also be delivered in 24–48 hours.',
    result: 'Instant activation · All banks supported',
  },
  'manage-resale': {
    kind: 'form',
    title: 'Resale value',
    subtitle: 'Track your car’s live resale value and the best time to sell.',
    fields: sellFields.slice(0, 3),
    cta: 'Check value',
    successTitle: 'Resale value unlocked',
    successText:
      'Your car is holding strong value this quarter. Sell within the next 30 days to get the best price before the model-year dip.',
    result: 'Estimated resale value: ₹5.40 L – ₹6.15 L',
  },
  hub: {
    kind: 'info',
    badge: 'Owner hub',
    title: 'Mynt owner hub',
    paragraphs: [
      'Everything your car needs lives in one place — challans, insurance renewal, doorstep service, RC details, FASTag recharge and live resale value.',
      'Pick any of the six services below and we’ll take it from there. No paperwork chaos, no showroom visits.',
    ],
    cta: 'Explore services',
  },

  // ---- CrashFree ----------------------------------------------------------
  pledge: {
    kind: 'form',
    badge: 'CrashFree India',
    title: 'Take the road-safety pledge',
    subtitle: 'Commit to safer driving habits and help make every Indian journey crash-free.',
    fields: [],
    cta: 'Take the safety pledge',
    successTitle: 'Pledge taken — thank you!',
    successText:
      'You’re now part of 1,25,000+ Indians committed to safer roads. We’ll keep you posted about free car health camps near you.',
    result: '1,25,000+ pledges and counting',
  },

  // ---- Info pages ---------------------------------------------------------
  about: {
    kind: 'info',
    badge: 'Our story',
    title: 'About Mynt Cars',
    paragraphs: [
      'Mynt Cars is building India’s most trusted car marketplace — where buying, selling, financing and caring for a car feels refreshingly simple.',
      'Every Mynt Assured car clears 200+ quality checks, comes with a 12-month warranty and a 5-day money-back promise. We operate across 38 cities with 140+ Mynt hubs.',
    ],
  },
  careers: {
    kind: 'info',
    badge: 'We are hiring',
    title: 'Careers at Mynt Cars',
    paragraphs: [
      'We’re looking for curious engineers, designers, data scientists and operations leaders who want to make car ownership effortless for millions of Indians.',
      'Send your résumé to careers@myntcars.com and we’ll get back to you within a week.',
    ],
  },
  rewards: {
    kind: 'info',
    badge: 'Loyalty club',
    title: 'Mynt Rewards',
    paragraphs: [
      'Earn Mynt points on every purchase, sale, loan and service — then redeem them for free maintenance, accessories and price-drop early access.',
      'Members also get priority booking at Mynt hubs and members-only offers every month.',
    ],
  },
  press: {
    kind: 'info',
    badge: 'Newsroom',
    title: 'Press & media',
    paragraphs: [
      'For press enquiries, brand assets or interview requests, write to press@myntcars.com.',
      'Our media team responds to all queries within one business day.',
    ],
  },
  investors: {
    kind: 'info',
    badge: 'Investor relations',
    title: 'Investor relations',
    paragraphs: [
      'Mynt Cars is focused on profitable growth, disciplined capital allocation and transparent reporting.',
      'For institutional enquiries, reach out to ir@myntcars.com.',
    ],
  },
  partner: {
    kind: 'info',
    badge: 'Partners',
    title: 'Partner with us',
    paragraphs: [
      'We work with dealers, NBFCs, insurers and service networks to bring transparent pricing and dependable service to every car owner.',
      'Write to partners@myntcars.com with a short description of your business and we’ll set up an intro call.',
    ],
  },
  help: {
    kind: 'info',
    badge: 'FAQs',
    title: 'Help centre',
    paragraphs: [
      'Need help with a booking, a car check report, an EMI application or a service appointment? Our support team is available 24×7.',
      'Call 1800-267-1111 (toll-free) or email hello@myntcars.com.',
    ],
  },
  contact: {
    kind: 'info',
    badge: 'We’re listening',
    title: 'Contact us',
    paragraphs: [
      'Call us 24×7 on 1800-267-1111 (toll-free) or email hello@myntcars.com.',
      'Mynt Cars Services Private Limited, Mynt Tower, 4th Floor, Andheri East, Mumbai, Maharashtra 400069.',
    ],
  },
  grievance: {
    kind: 'info',
    badge: 'Grievance redressal',
    title: 'Grievance redressal',
    paragraphs: [
      'If something didn’t go right, tell us. Email grievances@myntcars.com with your booking or order reference and we’ll respond within 48 hours.',
      'Unresolved matters may be escalated to our Nodal Officer at nodal@myntcars.com.',
    ],
  },
  terms: {
    kind: 'info',
    badge: 'Legal',
    title: 'Terms of use & privacy',
    paragraphs: [
      'By using Mynt Cars you agree to use our marketplace, finance tools and services lawfully and provide accurate information.',
      'We collect only the data needed to deliver our services, encrypt it in transit and never sell your personal information to third parties.',
    ],
    cta: 'Got it',
  },
  privacy: {
    kind: 'info',
    badge: 'Legal',
    title: 'Privacy policy',
    paragraphs: [
      'Your privacy matters. We collect the details you share (such as mobile number, city and vehicle details) only to fulfil bookings, inspections and loan applications.',
      'You can request deletion of your data anytime by writing to privacy@myntcars.com.',
    ],
    cta: 'Got it',
  },
  sitemap: {
    kind: 'info',
    badge: 'Navigate',
    title: 'Sitemap',
    paragraphs: [
      'Buy cars · Sell your car · Car loans · Car check services · Manage your vehicle · Trending new cars · CrashFree India · Download the Mynt Cars app.',
      'Use the header navigation or any section link on this page to jump straight to what you need.',
    ],
    cta: 'Got it',
  },
};

export const FOOTER_ACTION_MAP = {
  'About Mynt Cars': { to: '/about' },
  Careers: { to: '/contact?topic=Careers' },
  'Mynt Rewards': { action: 'rewards' },
  'Press & media': { action: 'press' },
  'Investor relations': { action: 'investors' },
  'Partner with us': { action: 'partner' },
  Sustainability: { to: '/about#crashfree' },
  'Buy used cars': { to: '/buy-used-car' },
  'Sell your car': { to: '/sell-used-cars' },
  'Used car loans': { to: '/loans' },
  'Car check services': { to: '/car-check' },
  'New cars': { to: '/new-cars' },
  'New bikes': { to: '/new-cars?type=bikes' },
  'CrashFree India': { to: '/about#crashfree' },
  'Help centre': { to: '/faqs' },
  'Contact us': { to: '/contact' },
  'RC transfer status': { to: '/rc-transfer' },
  'EMI calculator': { to: '/loans#emi' },
  'Find a Mynt hub': { action: 'city' },
  'Lending partners': { to: '/loans#partners' },
  Security: { to: '/privacy-policy#security' },
  'Grievance redressal': { to: '/contact#grievance' },
  'Privacy policy': { to: '/privacy-policy' },
  'Terms & conditions': { to: '/terms' },
  'Terms & privacy': { to: '/terms' },
};

export const FOOTER_LEGAL_LINKS = [
  { label: 'Terms of use', to: '/terms' },
  { label: 'Privacy policy', to: '/privacy-policy' },
  { label: 'Grievance redressal', to: '/contact#grievance' },
  { label: 'Sitemap', to: '/faqs' },
];

export const LEGAL_ACTION_MAP = {
  'Terms of use': 'terms',
  'Privacy policy': 'privacy',
  'Grievance redressal': 'grievance',
  Sitemap: 'sitemap',
};
