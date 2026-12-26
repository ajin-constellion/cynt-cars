// ---------------------------------------------------------------------------
// Mynt Cars — header navigation + mega menus (routed)
// ---------------------------------------------------------------------------
import { INDIAN_STATES } from './indianStates';

const U = (id, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const NAV_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    highlight: 'Better drives, better lives',
    to: '/',
    columns: [],
  },
  {
    id: 'buy',
    label: 'Buy car',
    highlight: 'Up to ₹2.5 lakh off',
    to: '/buy-used-car',
    columns: [
      {
        title: 'Buy by budget',
        links: [
          { label: 'Under ₹3 lakh', meta: '2,140 cars', to: '/buy-used-car?budget=0-3' },
          { label: '₹3 – 5 lakh', meta: '5,320 cars', to: '/buy-used-car?budget=3-5' },
          { label: '₹5 – 8 lakh', meta: '6,880 cars', to: '/buy-used-car?budget=5-8' },
          { label: '₹8 – 12 lakh', meta: '4,410 cars', to: '/buy-used-car?budget=8-12' },
          { label: 'Above ₹12 lakh', meta: '2,950 cars', to: '/buy-used-car?budget=12-99' },
        ],
      },
      {
        title: 'Buy by body type',
        links: [
          { label: 'Hatchback', meta: '6,120 cars', to: '/buy-used-car?body=Hatchback' },
          { label: 'Sedan', meta: '4,260 cars', to: '/buy-used-car?body=Sedan' },
          { label: 'SUV', meta: '7,890 cars', to: '/buy-used-car?body=SUV' },
          { label: 'MUV', meta: '2,310 cars', to: '/buy-used-car?body=MUV' },
          { label: 'Luxury & EVs', meta: '1,120 cars', to: '/buy-used-car?body=Luxury' },
        ],
      },
      {
        title: 'Popular brands',
        links: [
          { label: 'Maruti Suzuki', meta: '7,400 cars', to: '/buy-used-car?brand=Maruti%20Suzuki' },
          { label: 'Hyundai', meta: '4,150 cars', to: '/buy-used-car?brand=Hyundai' },
          { label: 'Tata', meta: '3,260 cars', to: '/buy-used-car?brand=Tata' },
          { label: 'Honda', meta: '2,040 cars', to: '/buy-used-car?brand=Honda' },
          { label: 'Mahindra', meta: '1,960 cars', to: '/buy-used-car?brand=Mahindra' },
        ],
      },
    ],
    featured: {
      badge: 'Mynt Assured',
      title: 'Buy with a 12-month warranty',
      text: '200+ point inspection, 5-day money-back and free RC transfer on every assured car.',
      cta: 'Explore assured cars',
      to: '/buy-used-car?assured=1',
      image: U('photo-1494976388531-d1058494cdd8', 520),
      tint: 'from-brand-300 to-brand-500',
    },
  },
  {
    id: 'sell',
    label: 'Sell car',
    highlight: 'Sell in 24 hours',
    to: '/sell-used-cars',
    columns: [
      {
        title: 'Ways to sell',
        links: [
          { label: 'Get instant price', meta: '2 min', to: '/used-car-valuation' },
          { label: 'Doorstep inspection', meta: 'Free', to: '/sell-used-cars' },
          { label: 'Sell at Mynt hub', meta: 'Same day', to: '/contact' },
          { label: 'Scrap your car', meta: 'Best value', to: '/scrap-cars' },
        ],
      },
      {
        title: 'Sell by brand',
        links: [
          { label: 'Sell Maruti Suzuki', meta: 'Best value', to: '/sell-used-cars?brand=Maruti%20Suzuki' },
          { label: 'Sell Hyundai', meta: 'Best value', to: '/sell-used-cars?brand=Hyundai' },
          { label: 'Sell Tata', meta: 'Best value', to: '/sell-used-cars?brand=Tata' },
          { label: 'Sell Honda', meta: 'Best value', to: '/sell-used-cars?brand=Honda' },
          { label: 'Sell all brands', meta: '40+ brands', to: '/sell-used-cars' },
        ],
      },
      {
        title: 'Why Mynt',
        links: [
          { label: 'Free RC transfer', meta: 'Handled end-to-end', to: '/rc-transfer' },
          { label: 'Instant payment', meta: 'Within 24 hrs', to: '/sell-used-cars' },
          { label: 'No haggling', meta: 'Fair market price', to: '/used-car-valuation' },
          { label: 'Sell car loan payoff', meta: 'We settle it', to: '/loans' },
        ],
      },
    ],
    featured: {
      badge: 'Limited offer',
      title: 'Get up to ₹35,000 more on your sale',
      text: 'Book a free doorstep inspection this week and lock in the best price for your car.',
      cta: 'Get instant quote',
      to: '/sell-used-cars',
      image: U('photo-1541899481282-d53bffe3c35d', 520),
      tint: 'from-[#0D0A3A] to-brand-500',
    },
  },
  {
    id: 'loans',
    label: 'Car loans',
    highlight: 'EMI from ₹6,999',
    to: '/loans',
    columns: [
      {
        title: 'Loan products',
        links: [
          { label: 'Used car loan', meta: '10.99% p.a.', to: '/loans?tab=used' },
          { label: 'Loan balance transfer', meta: 'Save up to ₹45,000', to: '/loans?tab=used#emi' },
          { label: 'Loan against car', meta: 'Up to ₹15 lakh', to: '/loans?tab=against' },
          { label: 'New car loan', meta: '8.75% p.a.', to: '/loans?tab=used#emi' },
        ],
      },
      {
        title: 'Tools',
        links: [
          { label: 'EMI calculator', meta: 'Plan your EMI', to: '/loans#emi' },
          { label: 'Eligibility checker', meta: '30 seconds', to: '/loans#eligibility' },
          { label: 'Loan documents', meta: 'Checklist', to: '/faqs' },
          { label: 'Track application', meta: 'Live status', to: '/rc-transfer' },
        ],
      },
      {
        title: 'Partners',
        links: [
          { label: 'Mynt Capital', meta: 'In-house NBFC', to: '/loans' },
          { label: '40+ lender partners', meta: 'Best rates', to: '/loans' },
          { label: 'Pre-approved offers', meta: 'Instant', to: '/loans#apply' },
        ],
      },
    ],
    featured: {
      badge: 'Rates from 10.99%',
      title: 'Drive now, pay in easy EMIs',
      text: 'Up to 100% on-road funding with a 60-second eligibility check and paperless approval.',
      cta: 'Calculate my EMI',
      to: '/loans#emi',
      image: U('photo-1554224155-6726b3ff858f', 520),
      tint: 'from-brand-400 to-[#0D0A3A]',
    },
  },
  {
    id: 'challan',
    label: 'Challan',
    highlight: 'Check & pay instantly',
    to: '/vehicle-challan',
    columns: [
      {
        title: 'Owner services',
        links: [
          { label: 'Challan check & pay', meta: 'Instant', to: '/vehicle-challan' },
          { label: 'Insurance renewal', meta: 'Up to 15% off', to: '/vehicle-insurance' },
          { label: 'RC transfer status', meta: 'Track live', to: '/rc-transfer' },
          { label: 'Car service & repair', meta: 'Doorstep', action: 'manage-service' },
          { label: 'FASTag recharge', meta: 'All banks', action: 'manage-fastag' },
          { label: 'Resale value', meta: 'Live price', to: '/used-car-valuation' },
        ],
      },
      {
        title: 'Quick tools',
        links: [
          { label: 'Used car valuation', meta: 'Instant', to: '/used-car-valuation' },
          { label: 'Car check services', meta: 'Reports & PDI', to: '/car-check' },
          { label: 'Buy used cars', meta: '21,000+ cars', to: '/buy-used-car' },
          { label: 'Help centre', meta: 'FAQs', to: '/faqs' },
        ],
      },
      {
        title: 'Challan by state / UT',
        compact: true,
        links: INDIAN_STATES.map((stateName) => ({
          label: stateName,
          meta: stateName,
          to: `/vehicle-challan?state=${encodeURIComponent(stateName)}`,
        })),
      },
    ],
    featured: {
      badge: 'Instant pay',
      title: 'Clear pending challans in under a minute',
      text: 'Check traffic challans across all 28 states and 8 UTs, pay in one click and download the receipt.',
      cta: 'Check challans now',
      to: '/vehicle-challan',
      image: U('photo-1486262715619-67b85e0b08d3', 520),
      tint: 'from-brand-500 to-brand-300',
    },
  },
  {
    id: 'check',
    label: 'Car check',
    highlight: '100% free',
    to: '/car-check',
    columns: [
      {
        title: 'Check services',
        links: [
          { label: 'Free car check', meta: 'VIN + RC', to: '/car-check?tab=history' },
          { label: '200-point inspection', meta: 'From ₹999', to: '/car-check?tab=pdi' },
          { label: 'Car valuation', meta: 'Instant', to: '/used-car-valuation' },
          { label: 'Challan check', meta: 'All states', to: '/vehicle-challan' },
          { label: 'RTO check', meta: 'RC & owner', to: '/car-check?tab=rto' },
        ],
      },
      {
        title: 'Popular checks',
        links: [
          { label: 'Accident & damage history', meta: 'Report', to: '/car-check?tab=history' },
          { label: 'Odometer tampering', meta: 'Report', to: '/car-check?tab=odometer' },
          { label: 'Flood & fire history', meta: 'Report', to: '/car-check?tab=history' },
          { label: 'Service records', meta: 'Report', to: '/car-check?tab=history' },
        ],
      },
    ],
    featured: {
      badge: 'Free report',
      title: 'Know the car before you buy it',
      text: 'Check accident, insurance, theft and service history in one clean report.',
      cta: 'Run a free car check',
      to: '/car-check?tab=history',
      image: U('photo-1487754180451-c456f719a1fc', 520),
      tint: 'from-[#2417B0] to-brand-300',
    },
  },
  {
    id: 'insurance',
    label: 'Insurance',
    highlight: 'Up to 15% off',
    to: '/vehicle-insurance',
    columns: [
      {
        title: 'Cover options',
        links: [
          { label: 'Comprehensive insurance', meta: 'Recommended', to: '/vehicle-insurance' },
          { label: 'Third-party insurance', meta: 'Legal minimum', to: '/vehicle-insurance?tab=third-party' },
          { label: 'Zero depreciation add-on', meta: 'Full claim value', to: '/vehicle-insurance#addons' },
          { label: 'Roadside assistance', meta: '24×7 help', to: '/vehicle-insurance#addons' },
          { label: 'Engine protect', meta: 'Monsoon cover', to: '/vehicle-insurance#addons' },
        ],
      },
      {
        title: 'Owner help',
        links: [
          { label: 'Renew your policy', meta: 'Up to 15% off', to: '/vehicle-insurance?renew=1' },
          { label: 'RC transfer status', meta: 'Track live', to: '/rc-transfer' },
          { label: 'Challan check', meta: 'All states', to: '/vehicle-challan' },
          { label: 'Claims & FAQs', meta: 'Help centre', to: '/faqs' },
          { label: 'Contact support', meta: '24×7', to: '/contact' },
        ],
      },
    ],
    featured: {
      badge: 'Mynt Insure',
      title: 'Car insurance without the fine print',
      text: 'Compare comprehensive and third-party plans, add the covers you need and get the policy instantly.',
      cta: 'Get instant quotes',
      to: '/vehicle-insurance',
      image: U('photo-1554224155-6726b3ff858f', 520),
      tint: 'from-brand-300 to-[#0D0A3A]',
    },
  },
  {
    id: 'new',
    label: 'New cars',
    highlight: '2026 line-up',
    to: '/new-cars',
    columns: [
      {
        title: 'Explore new cars',
        links: [
          { label: 'Just launched', meta: '24 cars', to: '/new-cars?filter=launched' },
          { label: 'Upcoming cars', meta: '31 cars', to: '/new-cars?filter=upcoming' },
          { label: 'Electric cars', meta: '18 cars', to: '/new-cars?fuel=Electric' },
          { label: 'SUVs', meta: 'Side by side', to: '/new-cars?body=SUV' },
          { label: 'Luxury cars', meta: 'Flagships', to: '/new-cars?body=Luxury' },
          { label: 'New bikes', meta: 'Two-wheelers', to: '/new-cars?type=bikes' },
        ],
      },
      {
        title: 'Top brands',
        links: [
          { label: 'Tata', meta: '9 models', to: '/new-cars?brand=Tata' },
          { label: 'Mahindra', meta: '8 models', to: '/new-cars?brand=Mahindra' },
          { label: 'Hyundai', meta: '11 models', to: '/new-cars?brand=Hyundai' },
          { label: 'Maruti Suzuki', meta: '14 models', to: '/new-cars?brand=Maruti%20Suzuki' },
          { label: 'Toyota', meta: '9 models', to: '/new-cars?brand=Toyota' },
        ],
      },
    ],
    featured: {
      badge: 'Trending',
      title: 'Find your next new car',
      text: 'On-road prices, EMI options and exchange bonuses for every new launch.',
      cta: 'View all new cars',
      to: '/new-cars',
      image: U('photo-1580273916550-e323be2ae537', 520),
      tint: 'from-[#0D0A3A] to-brand-400',
    },
  },
  {
    id: 'myntverse',
    label: 'MyntVerse',
    highlight: 'Guides & stories',
    to: '/myntverse',
    columns: [
      {
        title: 'Browse by topic',
        links: [
          { label: 'All articles', meta: 'Guides & stories', to: '/myntverse' },
          { label: 'Buying Guides', meta: 'Buy smarter', to: '/myntverse?category=Buying%20Guides' },
          { label: 'EVs', meta: 'Electric life', to: '/myntverse?category=EVs' },
          { label: 'Maintenance', meta: 'Care & repair', to: '/myntverse?category=Maintenance' },
          { label: 'Road Safety', meta: 'Drive safe', to: '/myntverse?category=Road%20Safety' },
        ],
      },
      {
        title: 'From Mynt',
        links: [
          { label: 'CrashFree India', meta: 'CSR mission', to: '/about#crashfree' },
          { label: 'About Mynt Cars', meta: 'Our story', to: '/about' },
          { label: 'Car check services', meta: '200-point PDI', to: '/car-check' },
          { label: 'Find a Mynt hub', meta: '140+ hubs', to: '/contact' },
          { label: 'Help centre', meta: 'FAQs', to: '/faqs' },
        ],
      },
    ],
    featured: {
      badge: 'MyntVerse',
      title: 'Guides for smarter car ownership',
      text: 'Buying tips, EV explainers, maintenance checklists and road-safety lessons from Mynt experts.',
      cta: 'Read the latest',
      to: '/myntverse',
      image: U('photo-1487754180451-c456f719a1fc', 520),
      tint: 'from-[#0D0A3A] to-[#3a4a0a]',
    },
  },
  {
    id: 'more',
    label: 'More',
    highlight: 'Mynt Rewards',
    to: '/about',
    columns: [
      {
        title: 'Company',
        links: [
          { label: 'About Mynt Cars', meta: 'Our story', to: '/about' },
          { label: 'Careers', meta: 'We are hiring', action: 'careers' },
          { label: 'Mynt Rewards', meta: 'Loyalty club', action: 'rewards' },
          { label: 'Press & media', meta: 'Newsroom', action: 'press' },
          { label: 'Partner with us', meta: 'Dealers & NBFCs', action: 'partner' },
        ],
      },
      {
        title: 'Resources',
        links: [
          { label: 'Mynt blog', meta: 'MyntVerse', to: '/myntverse' },
          { label: 'Help centre', meta: 'FAQs', to: '/faqs' },
          { label: 'Contact us', meta: '24×7 support', to: '/contact' },
          { label: 'RC transfer status', meta: 'Track live', to: '/rc-transfer' },
          { label: 'Privacy policy', meta: 'Legal', to: '/privacy-policy' },
          { label: 'Terms & conditions', meta: 'Legal', to: '/terms' },
        ],
      },
    ],
    featured: {
      badge: 'Mynt Rewards',
      title: 'Earn on every car moment',
      text: 'Referrals, service cashback and early access to price drops — all in one club.',
      cta: 'Join Mynt Rewards',
      to: '/about',
      image: U('photo-1568605117036-5fe5e7bab0b7', 520),
      tint: 'from-brand-300 to-[#0D0A3A]',
    },
  },
];
