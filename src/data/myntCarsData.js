// ---------------------------------------------------------------------------
// Mynt Cars — centralised mock data
// ---------------------------------------------------------------------------

const U = (id, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// Local photorealistic studio & lifestyle assets in public/images/
export const HOME_STUDIO_IMAGES = {
  hero: '/images/hero-cabin.jpg',
  buyAll: '/images/buy-all.jpg',
  buyBudget: '/images/buy-budget.jpg',
  buyPremium: '/images/buy-premium.jpg',
  buyNew: '/images/buy-new.jpg',
  buyBikes: '/images/buy-bikes.jpg',
  sellCar: '/images/sell-car.jpg',
  loanUsed: '/images/loan-used.jpg',
  trendCurvv: '/images/trend-curvv.jpg',
};

// ---------------------------------------------------------------------------
// Cities
// ---------------------------------------------------------------------------
export const CITIES = [
  { name: 'Mumbai', state: 'Maharashtra', cars: '12,400+', popular: true },
  { name: 'Delhi NCR', state: 'Delhi · Noida · Gurugram', cars: '18,900+', popular: true },
  { name: 'Bengaluru', state: 'Karnataka', cars: '15,200+', popular: true },
  { name: 'Hyderabad', state: 'Telangana', cars: '11,700+', popular: true },
  { name: 'Pune', state: 'Maharashtra', cars: '9,800+', popular: true },
  { name: 'Chennai', state: 'Tamil Nadu', cars: '8,600+', popular: true },
  { name: 'Kolkata', state: 'West Bengal', cars: '6,300+', popular: false },
  { name: 'Ahmedabad', state: 'Gujarat', cars: '5,900+', popular: false },
  { name: 'Jaipur', state: 'Rajasthan', cars: '4,700+', popular: false },
  { name: 'Chandigarh', state: 'Punjab · Haryana', cars: '3,800+', popular: false },
  { name: 'Lucknow', state: 'Uttar Pradesh', cars: '3,200+', popular: false },
  { name: 'Kochi', state: 'Kerala', cars: '2,900+', popular: false },
  { name: 'Indore', state: 'Madhya Pradesh', cars: '2,400+', popular: false },
  { name: 'Surat', state: 'Gujarat', cars: '2,100+', popular: false },
  { name: 'Coimbatore', state: 'Tamil Nadu', cars: '1,800+', popular: false },
  { name: 'Nagpur', state: 'Maharashtra', cars: '1,600+', popular: false },
];

// ---------------------------------------------------------------------------
// Header navigation + mega menus (8 links)
// ---------------------------------------------------------------------------
export { NAV_ITEMS } from './navItems';

// ---------------------------------------------------------------------------
// Buy car cards
// ---------------------------------------------------------------------------
export const BUY_FILTERS = ['All cars', 'Hatchback', 'Sedan', 'SUV', 'Automatic', 'Under ₹8 lakh'];

export const BUY_CARS = [
  {
    id: 'swift-vxi',
    name: 'Maruti Suzuki Swift VXi',
    year: 2021,
    km: '32,450 km',
    fuel: 'Petrol',
    transmission: 'Manual',
    city: 'Mumbai',
    price: 5.84,
    oldPrice: 6.26,
    emi: '₹11,240',
    badge: 'Mynt Assured',
    isNew: true,
    tag: 'Great price',
    savings: '₹42,000 below market',
    category: 'Hatchback',
    automatic: false,
    image: U('photo-1549317661-bd32c8ce0db2', 720),
  },
  {
    id: 'creta-sx',
    name: 'Hyundai Creta SX',
    year: 2020,
    km: '41,200 km',
    fuel: 'Diesel',
    transmission: 'Automatic',
    city: 'Delhi NCR',
    price: 12.95,
    oldPrice: 13.7,
    emi: '₹24,930',
    badge: 'Mynt Assured',
    isNew: false,
    tag: 'Low mileage',
    savings: '₹75,000 below market',
    category: 'SUV',
    automatic: true,
    image: U('photo-1568605117036-5fe5e7bab0b7', 720),
  },
  {
    id: 'nexon-xz',
    name: 'Tata Nexon XZ+',
    year: 2022,
    km: '18,600 km',
    fuel: 'Petrol',
    transmission: 'Manual',
    city: 'Bengaluru',
    price: 8.67,
    oldPrice: 9.35,
    emi: '₹16,680',
    badge: 'Mynt Assured',
    isNew: true,
    tag: 'Single owner',
    savings: '₹68,000 below market',
    category: 'SUV',
    automatic: false,
    image: U('photo-1533473359331-0135ef1b58bf', 720),
  },
  {
    id: 'city-zx',
    name: 'Honda City ZX CVT',
    year: 2019,
    km: '52,300 km',
    fuel: 'Petrol',
    transmission: 'Automatic',
    city: 'Pune',
    price: 8.1,
    oldPrice: 8.75,
    emi: '₹15,600',
    badge: 'Mynt Assured',
    isNew: false,
    tag: 'Well maintained',
    savings: '₹65,000 below market',
    category: 'Sedan',
    automatic: true,
    image: U('photo-1552519507-da3b142c6e3d', 720),
  },
  {
    id: 'seltos-htx',
    name: 'Kia Seltos HTX',
    year: 2021,
    km: '29,800 km',
    fuel: 'Petrol',
    transmission: 'Automatic',
    city: 'Hyderabad',
    price: 13.4,
    oldPrice: 14.2,
    emi: '₹25,790',
    badge: 'Mynt Assured',
    isNew: true,
    tag: 'Great price',
    savings: '₹80,000 below market',
    category: 'SUV',
    automatic: true,
    image: U('photo-1502877338535-766e1452684a', 720),
  },
  {
    id: 'xuv700-ax5',
    name: 'Mahindra XUV700 AX5',
    year: 2022,
    km: '24,100 km',
    fuel: 'Diesel',
    transmission: 'Manual',
    city: 'Chennai',
    price: 17.25,
    oldPrice: 18.05,
    emi: '₹33,200',
    badge: 'Mynt Assured',
    isNew: false,
    tag: 'Top rated',
    savings: '₹80,000 below market',
    category: 'SUV',
    automatic: false,
    image: U('photo-1511919884226-fd3cad34687c', 720),
  },
  {
    id: 'innova-gx',
    name: 'Toyota Innova Crysta GX',
    year: 2018,
    km: '68,900 km',
    fuel: 'Diesel',
    transmission: 'Manual',
    city: 'Jaipur',
    price: 13.9,
    oldPrice: 14.6,
    emi: '₹26,750',
    badge: 'Mynt Assured',
    isNew: false,
    tag: 'Family favourite',
    savings: '₹70,000 below market',
    category: 'SUV',
    automatic: false,
    image: U('photo-1533106418989-88406c7cc8ca', 720),
  },
  {
    id: 'baleno-zeta',
    name: 'Maruti Suzuki Baleno Zeta',
    year: 2022,
    km: '15,200 km',
    fuel: 'Petrol',
    transmission: 'Automatic',
    city: 'Ahmedabad',
    price: 7.45,
    oldPrice: 8.05,
    emi: '₹14,340',
    badge: 'Mynt Assured',
    isNew: true,
    tag: 'Low mileage',
    savings: '₹60,000 below market',
    category: 'Hatchback',
    automatic: true,
    image: U('photo-1542362567-b07e54358753', 720),
  },
];

// ---------------------------------------------------------------------------
// Sell your car
// ---------------------------------------------------------------------------
export const SELL_STEPS = [
  {
    id: 'details',
    step: '01',
    title: 'Share your car details',
    text: 'Tell us your brand, model and a few basics. Takes about 2 minutes, no documents needed yet.',
    icon: 'clipboard',
  },
  {
    id: 'quote',
    step: '02',
    title: 'Get an instant quote',
    text: 'Our pricing engine checks 1.2 lakh+ live transactions to offer a fair, fixed market price.',
    icon: 'tag',
  },
  {
    id: 'inspection',
    step: '03',
    title: 'Free doorstep inspection',
    text: 'A Mynt expert verifies your car at your home in 30 minutes. The quote stays locked for 3 days.',
    icon: 'search',
  },
  {
    id: 'payment',
    step: '04',
    title: 'Get paid instantly',
    text: 'Accept the offer and receive money within 24 hours. We handle RC transfer and paperwork.',
    icon: 'wallet',
  },
];

export const SELL_BENEFITS = [
  'Up to ₹35,000 extra with this week’s offer',
  'Free RC transfer, fully handled by Mynt',
  'We settle any existing car loan directly',
  'Zero listing fees, zero haggling, zero surprises',
];

// ---------------------------------------------------------------------------
// Get loans
// ---------------------------------------------------------------------------
export const LOAN_CARDS = [
  {
    id: 'used-car-loan',
    title: 'Used car loan',
    tagline: 'Drive home a Mynt Assured car with easy EMIs',
    rate: '10.99%',
    rateLabel: 'p.a. onwards',
    highlight: 'Up to 100% on-road funding',
    tenure: '1 – 7 years',
    emi: '₹6,999',
    icon: 'car',
    accent: 'blue',
  },
  {
    id: 'balance-transfer',
    title: 'Loan balance transfer',
    tagline: 'Move your running car loan and cut your EMI',
    rate: '₹45,000',
    rateLabel: 'avg. yearly savings',
    highlight: 'Zero foreclosure charges',
    tenure: 'Balance tenure',
    emi: '₹0',
    emiLabel: 'processing fee',
    icon: 'repeat',
    accent: 'lime',
  },
  {
    id: 'loan-against-car',
    title: 'Loan against car',
    tagline: 'Unlock cash from the car you already own',
    rate: '₹15 lakh',
    rateLabel: 'max. loan amount',
    highlight: 'Funds in 24 hours · 10.5% p.a.',
    tenure: '1 – 5 years',
    emi: '₹32,240',
    icon: 'banknote',
    accent: 'dark',
  },
  {
    id: 'new-car-loan',
    title: 'New car loan',
    tagline: 'Pre-approved offers on your dream new car',
    rate: '8.75%',
    rateLabel: 'p.a. onwards',
    highlight: 'Instant paperless approval',
    tenure: '1 – 7 years',
    emi: '₹8,499',
    icon: 'sparkles',
    accent: 'blue',
  },
];

// Pre-filled EMI calculator presets for each loan product
export const LOAN_PRESETS = {
  'used-car-loan': { amount: 700000, rate: 10.99, years: 5 },
  'balance-transfer': { amount: 500000, rate: 10.99, years: 4 },
  'loan-against-car': { amount: 1500000, rate: 10.5, years: 5 },
  'new-car-loan': { amount: 800000, rate: 8.75, years: 7 },
};

// ---------------------------------------------------------------------------
// Car check services
// ---------------------------------------------------------------------------
export const CAR_CHECK_CARDS = [
  {
    id: 'free-car-check',
    title: 'Free car check',
    text: 'Enter a registration number or VIN to get accident, insurance, theft and service history in seconds.',
    meta: 'VIN + RC report',
    badge: '100% free',
    cta: 'Check a car',
    icon: 'file-search',
    tone: 'bg-brand-25',
  },
  {
    id: 'inspection',
    title: '200-point inspection',
    text: 'A certified engineer inspects engine, frame, paint and electricals at your doorstep or hub.',
    meta: 'From ₹999',
    badge: 'Doorstep',
    cta: 'Book inspection',
    icon: 'wrench',
    tone: 'bg-[#F3FCE4]',
  },
  {
    id: 'valuation',
    title: 'Car valuation',
    text: 'Know what your car is really worth today with live market pricing from 1.2 lakh+ sales.',
    meta: 'Instant estimate',
    badge: 'Live pricing',
    cta: 'Get valuation',
    icon: 'gauge',
    tone: 'bg-[#FFF6E9]',
  },
  {
    id: 'challan',
    title: 'Challan check',
    text: 'Find pending traffic challans across all states and pay them instantly in one place.',
    meta: 'All 28 states',
    badge: 'Instant pay',
    cta: 'Check challans',
    icon: 'receipt',
    tone: 'bg-[#EEF6FF]',
  },
];

// ---------------------------------------------------------------------------
// Manage your vehicle — 6-grid
// ---------------------------------------------------------------------------
export const MANAGE_VEHICLES = [
  {
    id: 'challan',
    title: 'Challan check & pay',
    text: 'Find and clear pending challans across India in under a minute.',
    icon: 'receipt',
    cta: 'Check challans',
  },
  {
    id: 'insurance',
    title: 'Insurance renewal',
    text: 'Compare plans from top insurers and renew with up to 15% off.',
    icon: 'shield',
    cta: 'Renew now',
  },
  {
    id: 'service',
    title: 'Car service & repair',
    text: 'Doorstep servicing, body repair and detailing by certified techs.',
    icon: 'wrench',
    cta: 'Book service',
  },
  {
    id: 'rc',
    title: 'RC details',
    text: 'View owner, registration and RTO details for any vehicle instantly.',
    icon: 'file',
    cta: 'View RC info',
  },
  {
    id: 'fastag',
    title: 'FASTag recharge',
    text: 'Recharge any bank FASTag or buy a new one with instant activation.',
    icon: 'tag',
    cta: 'Recharge FASTag',
  },
  {
    id: 'resale',
    title: 'Resale value',
    text: 'Track your car’s live resale value and best time to sell.',
    icon: 'trending',
    cta: 'Check value',
  },
];

// ---------------------------------------------------------------------------
// Trending new cars — numbered 1–6
// ---------------------------------------------------------------------------
export const TRENDING_NEW_CARS = [
  {
    id: 'curvv',
    rank: '1',
    name: 'Curvv',
    price: '₹10.00 lakh',
    meta: 'SUV Coupe · Petrol / Diesel / EV',
    badge: 'Just launched',
    image: HOME_STUDIO_IMAGES.trendCurvv,
  },
  {
    id: 'sierra',
    rank: '2',
    name: 'Sierra',
    price: '₹11.00 lakh',
    meta: 'Lifestyle SUV · 2026',
    badge: 'Most awaited',
    image: HOME_STUDIO_IMAGES.buyNew,
  },
  {
    id: 'defender',
    rank: '3',
    name: 'Defender',
    price: '₹105 lakh',
    meta: 'Luxury off-roader · 4x4',
    badge: 'Top rated',
    image: U('photo-1415226605610-f53c5c1ea8e9', 640),
  },
  {
    id: 'harrier',
    rank: '4',
    name: 'Harrier',
    price: '₹15.49 lakh',
    meta: 'SUV · Petrol / Diesel',
    badge: 'Best seller',
    image: HOME_STUDIO_IMAGES.buyPremium,
  },
  {
    id: 'range-rover',
    rank: '5',
    name: 'Range Rover',
    price: '₹236 lakh',
    meta: 'Luxury SUV · 4x4',
    badge: 'Flagship',
    image: U('photo-1519641471654-76ce0107ad1b', 640),
  },
  {
    id: 'xev-9s',
    rank: '6',
    name: 'XEV 9S',
    price: '₹21.90 lakh',
    meta: 'Electric SUV · 650 km range',
    badge: 'Trending EV',
    image: U('photo-1571987502227-9231b837d92a', 640),
  },
];

// Extra new launches revealed by the "View all" toggle
export const MORE_NEW_CARS = [
  {
    id: 'curvv-ev',
    rank: '07',
    name: 'Tata Curvv EV',
    price: '₹17.49 lakh',
    meta: 'Electric SUV · 502 km range',
    badge: 'Just launched',
    image: U('photo-1503376780353-7e6692767b70', 640),
  },
  {
    id: 'thar-roxx',
    rank: '08',
    name: 'Mahindra Thar Roxx',
    price: '₹12.99 lakh',
    meta: 'Petrol/Diesel SUV · 4x4',
    badge: 'Off-road icon',
    image: U('photo-1533106418989-88406c7cc8ca', 640),
  },
  {
    id: 'dzire',
    rank: '09',
    name: 'Maruti Suzuki Dzire',
    price: '₹6.79 lakh',
    meta: 'Petrol Sedan · 24.8 kmpl',
    badge: 'Best seller',
    image: U('photo-1552519507-da3b142c6e3d', 640),
  },
  {
    id: 'venue',
    rank: '10',
    name: 'Hyundai Venue',
    price: '₹7.94 lakh',
    meta: 'Petrol SUV · 1.0L turbo',
    badge: 'Great value',
    image: U('photo-1542362567-b07e54358753', 640),
  },
  {
    id: 'syros',
    rank: '11',
    name: 'Kia Syros',
    price: '₹9.00 lakh',
    meta: 'Petrol SUV · 1.0L turbo',
    badge: 'Just launched',
    image: U('photo-1502877338535-766e1452684a', 640),
  },
  {
    id: 'fortuner',
    rank: '12',
    name: 'Toyota Fortuner',
    price: '₹33.43 lakh',
    meta: 'Diesel SUV · 4x4',
    badge: 'Top rated',
    image: U('photo-1494976388531-d1058494cdd8', 640),
  },
];

// ---------------------------------------------------------------------------
// Promo carousel banners
// ---------------------------------------------------------------------------
export const PROMO_BANNERS = [
  {
    id: 'assured',
    eyebrow: 'Mynt Assured',
    title: '200+ checks. 12-month warranty. 5-day returns.',
    text: 'Every Mynt Assured car is refurbished and certified, so you drive away without a second thought.',
    cta: 'Explore Mynt Assured',
    stat: 'Up to ₹2.5 lakh off',
    theme: 'blue',
    image: U('photo-1494976388531-d1058494cdd8', 900),
  },
  {
    id: 'sell-24',
    eyebrow: 'Sell in 24 hours',
    title: 'Your old car, sold by tomorrow evening.',
    text: 'Free doorstep inspection, a price locked for 3 days and money in your account within 24 hours of saying yes.',
    cta: 'Get instant quote',
    stat: 'Up to ₹35,000 extra',
    theme: 'dark',
    image: U('photo-1541899481282-d53bffe3c35d', 900),
  },
  {
    id: 'loans',
    eyebrow: 'Mynt Capital',
    title: 'Car loans that fit your monthly budget.',
    text: 'Used or new, up to 100% on-road funding from 10.99% p.a. with paperless approval in 60 seconds.',
    cta: 'Check my EMI',
    stat: 'EMI from ₹6,999',
    theme: 'lime',
    image: U('photo-1554224155-6726b3ff858f', 900),
  },
  {
    id: 'service',
    eyebrow: 'Mynt Care',
    title: 'Doorstep service your car will thank you for.',
    text: 'Periodic servicing, AC tune-ups and detailing at your door, with genuine parts and a 1,000 km warranty.',
    cta: 'Book a service',
    stat: 'Up to 20% off',
    theme: 'light',
    image: U('photo-1486262715619-67b85e0b08d3', 900),
  },
];

// ---------------------------------------------------------------------------
// CrashFree India — CSR stats (animated counters)
// ---------------------------------------------------------------------------
export const CSR_STATS = [
  { id: 'safe-km', value: 2.4, decimals: 1, prefix: '', suffix: ' Cr+', label: 'Safe kilometres driven by CrashFree cars' },
  { id: 'pledges', value: 125000, decimals: 0, prefix: '', suffix: '+', label: 'Road-safety pledges taken across India' },
  { id: 'camps', value: 4800, decimals: 0, prefix: '', suffix: '+', label: 'Free car health camps in 38 cities' },
  { id: 'pass-rate', value: 92, decimals: 0, prefix: '', suffix: '%', label: 'Cars pass first-time inspection after our camp' },
];

export const CSR_PILLARS = [
  { id: 'inspect', title: 'Free health camps', text: 'Brakes, tyres, lights and airbags checked free, every month.' },
  { id: 'train', title: 'Safe-driver training', text: 'Defensive driving sessions for new and commercial drivers.' },
  { id: 'respond', title: 'First-responder kits', text: 'Emergency kits and training for highway communities.' },
];

// ---------------------------------------------------------------------------
// Testimonials — 7 cards horizontal scroll
// ---------------------------------------------------------------------------
export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Ananya Sharma',
    city: 'Mumbai',
    tag: 'Bought a Mynt Assured car',
    rating: 5,
    quote:
      'I was nervous about buying a pre-owned car online, but the 200-point report was spot on. The Swift arrived detailed and the RC transfer was done before I even asked.',
    avatar: U('photo-1494790108377-be9c29b29330', 160),
    car: 'Maruti Suzuki Swift',
  },
  {
    id: 't2',
    name: 'Rohan Mehta',
    city: 'Delhi NCR',
    tag: 'Sold in 24 hours',
    rating: 5,
    quote:
      'Booked an inspection on Tuesday evening, got a price higher than two local dealers, and the money hit my account by Wednesday lunch. Ridiculously smooth.',
    avatar: U('photo-1507003211169-0a1dd7228f2d', 160),
    car: 'Hyundai i20',
  },
  {
    id: 't3',
    name: 'Priya Nair',
    city: 'Bengaluru',
    tag: 'Used car loan',
    rating: 5,
    quote:
      'The EMI calculator helped me plan everything before I even shortlisted a car. Approval was paperless and took less than a day.',
    avatar: U('photo-1534528741775-53994a69daeb', 160),
    car: 'Tata Nexon',
  },
  {
    id: 't4',
    name: 'Arjun Singh',
    city: 'Pune',
    tag: 'Doorstep service',
    rating: 4,
    quote:
      'The service technician came home, shared photos of every part he replaced and finished ahead of schedule. My Creta feels brand new.',
    avatar: U('photo-1500648767791-00dcc994a43e', 160),
    car: 'Hyundai Creta',
  },
  {
    id: 't5',
    name: 'Kavya Reddy',
    city: 'Hyderabad',
    tag: 'Loan balance transfer',
    rating: 5,
    quote:
      'Moved my old car loan to Mynt Capital and my EMI dropped by ₹2,300 a month. They handled the foreclosure letter with my old bank too.',
    avatar: U('photo-1544005313-94ddf0286df2', 160),
    car: 'Kia Seltos',
  },
  {
    id: 't6',
    name: 'Imran Khan',
    city: 'Chennai',
    tag: 'Sold a car with a loan',
    rating: 5,
    quote:
      'I still had 14 EMIs left on my XUV700. Mynt settled the loan directly and paid me the difference the same day. Zero stress.',
    avatar: U('photo-1506794778202-cad84cf45f1d', 160),
    car: 'Mahindra XUV700',
  },
  {
    id: 't7',
    name: 'Meera Iyer',
    city: 'Kochi',
    tag: 'Free car check',
    rating: 5,
    quote:
      'The free car check report caught an accident repair a seller hadn’t mentioned. Saved me from a very expensive mistake.',
    avatar: U('photo-1531123897727-8f129e1688ce', 160),
    car: 'Honda City',
  },
];

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------
export const FOOTER_COLUMNS = [
  {
    title: 'Company',
    links: [
      'About Mynt Cars',
      'Careers',
      'Mynt Rewards',
      'Press & media',
      'Investor relations',
      'Partner with us',
      'Sustainability',
    ],
  },
  {
    title: 'Discover',
    links: ['Buy used cars', 'Sell your car', 'Used car loans', 'Car check services', 'New cars', 'New bikes', 'CrashFree India'],
  },
  {
    title: 'Help & Support',
    links: [
      'Help centre',
      'Contact us',
      'RC transfer status',
      'EMI calculator',
      'Find a Mynt hub',
      'Lending partners',
      'Security',
      'Privacy policy',
      'Terms & conditions',
    ],
  },
];

export const FOOTER_STATS = [
  { value: '1.2 Lakh+', label: 'Cars sold' },
  { value: '4.6★', label: 'Customer rating' },
  { value: '140+', label: 'Mynt hubs' },
  { value: '38', label: 'Cities' },
];

export const SOCIAL_LINKS = [
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { id: 'twitter', label: 'X (Twitter)', href: 'https://x.com/' },
];

// ---------------------------------------------------------------------------
// Search helper data
// ---------------------------------------------------------------------------
export const SEARCH_TRENDING = ['Swift', 'Creta', 'Nexon', 'Honda City', 'XUV700', 'e Vitara'];

export const buildSearchIndex = () => {
  const fromBuy = BUY_CARS.map((car) => ({
    id: car.id,
    name: car.name,
    meta: `${car.year} · ${car.km} · ${car.fuel}`,
    price: `₹${car.price.toFixed(2)} L`,
    type: 'Buy car',
    image: car.image,
    group: 'used',
  }));
  const fromNew = [...TRENDING_NEW_CARS, ...MORE_NEW_CARS].map((car) => ({
    id: car.id,
    name: car.name,
    meta: car.meta,
    price: car.price,
    type: 'New car',
    image: car.image,
    group: 'new',
  }));
  return [...fromBuy, ...fromNew];
};
