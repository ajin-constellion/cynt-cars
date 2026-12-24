import { useNavigate } from 'react-router-dom';
import SnapCarousel from './SnapCarousel';
import Reveal from './Reveal';
import StudioPhoto from './StudioPhoto';
import { HOME_STUDIO_IMAGES } from '../data/cyntCarsData';

const U = (id, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const CARD_BASE =
  'snap-start-item studio-card group relative shrink-0 overflow-hidden rounded-2xl text-left transition-transform duration-300 hover:-translate-y-1';

const SECTION_HEADING = 'font-sans text-[22px] font-bold tracking-tight text-slate-900 sm:text-[26px]';

const BUY_CATEGORIES = [
  {
    id: 'all-used',
    title: 'All used cars',
    to: '/buy-used-car',
    image: HOME_STUDIO_IMAGES.buyAll,
    alt: 'Silver 5-door hatchback in a studio',
  },
  {
    id: 'budget-used',
    title: 'Budget used cars',
    to: '/buy-used-car?budget=1-7',
    image: HOME_STUDIO_IMAGES.buyBudget,
    alt: 'Red compact hatchback in a studio',
  },
  {
    id: 'premium-used',
    title: 'Premium used cars',
    to: '/buy-used-car?budget=15-50',
    image: HOME_STUDIO_IMAGES.buyPremium,
    alt: 'Dark metallic luxury SUV in a studio',
    isNew: true,
  },
  {
    id: 'new-cars',
    title: 'New cars',
    to: '/new-cars',
    image: HOME_STUDIO_IMAGES.buyNew,
    alt: 'Pearl white SUV with a pink satin bow in a studio',
  },
  {
    id: 'new-bikes',
    title: 'New bikes',
    to: '/new-cars',
    image: HOME_STUDIO_IMAGES.buyBikes,
    alt: 'Black and blue sports commuter motorcycle in a studio',
  },
];

const SELL_CARDS = [
  {
    id: 'sell',
    title: 'Sell your car',
    to: '/sell-used-cars',
    image: HOME_STUDIO_IMAGES.sellCar,
    alt: 'Smiling young man holding car keys beside a blue sedan',
    imgClassName: 'object-cover object-[58%_42%]',
  },
  {
    id: 'valuation',
    title: 'Check car valuation',
    to: '/used-car-valuation',
    image: U('photo-1607860108855-64acf2078ed9', 640),
    alt: 'Inspector examining a black car before valuation',
  },
  {
    id: 'scrap',
    title: 'Scrap your car',
    to: '/scrap-cars',
    image: U('photo-1532996122724-e3c354a0b15b', 640),
    alt: 'Row of colour-coded recycling bins for eco-friendly disposal',
  },
  {
    id: 'exchange',
    title: 'Exchange car',
    to: '/sell-used-cars',
    image: U('photo-1771284848859-12f150fa1637', 640),
    alt: 'Modern cars lined up in a bright showroom',
  },
];

const CHECK_CARDS = [
  {
    id: 'pdi',
    title: 'Pre-delivery inspection',
    to: '/car-check?tab=pdi',
    image: U('photo-1558618666-fcd25c85cd64', 640),
    alt: 'Certified technician inspecting a car component',
  },
  {
    id: 'history',
    title: 'Vehicle history',
    to: '/car-check?tab=history',
    image: U('photo-1450101499163-c8848c66ca85', 640),
    alt: 'Owner signing vehicle service records',
  },
  {
    id: 'rto',
    title: 'RTO check',
    to: '/car-check?tab=rto',
    image: U('photo-1554224155-6726b3ff858f', 640),
    alt: 'Registration paperwork with calculator on a desk',
  },
  {
    id: 'odometer',
    title: 'Odometer tampering',
    to: '/car-check?tab=odometer',
    image: U('photo-1611760357505-922600d8ffa6', 640),
    alt: 'Close-up of a car speedometer and odometer display',
  },
  {
    id: 'insurance',
    title: 'Check car insurance',
    to: '/vehicle-insurance',
    image: U('photo-1796854591325-fe58956cf2b2', 640),
    alt: 'Car protected under a fitted silver cover',
  },
];

const WIDE_CARD_WIDTH =
  'w-[78%] sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-72px)/4)]';

/* -------------------------------------------------------------------------- */
/* Buy car!!                                                                   */
/* -------------------------------------------------------------------------- */
function BuyCarSection() {
  const navigate = useNavigate();

  return (
    <section id="buy" className="relative scroll-mt-32 bg-white pb-6 pt-[86px] sm:pb-8 sm:pt-[96px]">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <Reveal>
          <SnapCarousel
            ariaLabel="buy cars"
            trackId="buy-cars-track"
            trackClassName="!gap-6"
            header={
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h2 className={SECTION_HEADING}>Buy car!!</h2>
                <span className="inline-flex items-center rounded-full bg-red-500 px-2.5 py-1 text-[11px] font-bold text-white">
                  Up to ₹2.5 lakh off
                </span>
              </div>
            }
          >
            {BUY_CATEGORIES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.to)}
                className={`${CARD_BASE} ${WIDE_CARD_WIDTH} aspect-[3/2]`}
              >
                <StudioPhoto
                  src={item.image}
                  alt={item.alt}
                  className="absolute inset-0 z-0 transition-transform duration-500 group-hover:scale-105"
                  imgClassName="object-cover object-center"
                />
                {/* Soft #F4F6FA wash behind the top-left title for crisp contrast */}
                <span
                  className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(118deg,#F4F6FA_0%,rgba(244,246,250,0.88)_22%,rgba(244,246,250,0)_48%)]"
                  aria-hidden="true"
                />
                <span className="absolute left-5 top-4 z-20 block max-w-[60%] text-[16px] font-bold leading-tight text-slate-900 sm:text-[17px]">
                  {item.title}
                </span>
                {item.isNew && (
                  <span className="absolute right-4 top-4 z-20 rounded-full bg-red-500 px-2.5 py-1 text-[10.5px] font-bold leading-none text-white">
                    New
                  </span>
                )}
              </button>
            ))}
          </SnapCarousel>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Sell your car                                                               */
/* -------------------------------------------------------------------------- */
function SellCarSection() {
  const navigate = useNavigate();

  return (
    <section id="sell" className="relative scroll-mt-32 bg-white py-6 sm:py-8">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <Reveal>
          <h2 className={SECTION_HEADING}>Sell your car</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {SELL_CARDS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.to)}
                className="studio-card group relative flex min-h-[136px] flex-col items-center justify-end overflow-hidden rounded-2xl p-3 text-center transition-transform duration-300 hover:-translate-y-1 sm:aspect-[1.73/1] sm:min-h-0"
              >
                <StudioPhoto
                  src={item.image}
                  alt={item.alt}
                  className="absolute inset-0 z-0 transition-transform duration-500 group-hover:scale-105"
                  imgClassName={item.imgClassName ?? 'object-cover object-center'}
                />
                <span
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/2 bg-gradient-to-t from-[#F4F6FA] via-[#F4F6FA]/80 to-transparent"
                  aria-hidden="true"
                />
                <span className="relative z-20 block text-[12.5px] font-bold leading-tight text-slate-900 sm:text-[13.5px]">
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Get loans                                                                   */
/* -------------------------------------------------------------------------- */
function LoansSection({ onOpenEmi }) {
  const navigate = useNavigate();

  const loanCards = [
    {
      id: 'used',
      title: 'Used car loan',
      image: HOME_STUDIO_IMAGES.loanUsed,
      alt: 'Smiling young woman with a tablet and car keys beside a silver sedan',
      onClick: () => navigate('/loans?tab=used'),
    },
    {
      id: 'against',
      title: 'Loan against car',
      image: U('photo-1541899481282-d53bffe3c35d', 640),
      alt: 'Blue SUV parked on a street with keys ready for a loan against car',
      onClick: () => navigate('/loans?tab=against'),
    },
    {
      id: 'personal',
      title: 'Personal loan',
      image: U('photo-1563013544-824ae1b704d3', 640),
      alt: 'Person using a credit card and laptop for mobile banking',
      onClick: () => onOpenEmi?.({ amount: 500000, rate: 11.5, years: 5, loanTitle: 'Personal loan' }),
    },
    {
      id: 'credit',
      title: 'Check credit score',
      image: U('photo-1551288049-bebda4e38f71', 640),
      alt: 'Analytics dashboard showing credit score graphs and gauges',
      onClick: () => navigate('/loans#eligibility'),
    },
  ];

  return (
    <section id="loans" className="scroll-mt-32 bg-white py-6 sm:py-8">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <Reveal>
          <h2 className={SECTION_HEADING}>Get loans</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {loanCards.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className="studio-card group relative aspect-[1.1/1] overflow-hidden rounded-2xl text-left transition-transform duration-300 hover:-translate-y-1 sm:aspect-[3/2]"
              >
                <StudioPhoto
                  src={item.image}
                  alt={item.alt}
                  className="absolute inset-0 z-0 transition-transform duration-500 group-hover:scale-105"
                  imgClassName="object-cover object-[55%_40%]"
                />
                <span
                  className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(118deg,#F4F6FA_0%,rgba(244,246,250,0.9)_26%,rgba(244,246,250,0)_56%)]"
                  aria-hidden="true"
                />
                <span className="absolute left-4 top-4 z-20 block max-w-[68%] text-[14.5px] font-bold leading-tight text-slate-900 sm:left-5 sm:top-4 sm:text-[16px]">
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Car check services                                                          */
/* -------------------------------------------------------------------------- */
function CarCheckSection() {
  const navigate = useNavigate();

  return (
    <section id="car-check" className="scroll-mt-32 bg-white py-6 sm:py-8">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <Reveal>
          <SnapCarousel
            ariaLabel="car check services"
            trackClassName="!gap-6"
            header={<h2 className={SECTION_HEADING}>Car check services</h2>}
          >
            {CHECK_CARDS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.to)}
                className={`snap-start-item studio-card group relative flex aspect-[1.73/1] ${WIDE_CARD_WIDTH} shrink-0 flex-col items-center justify-end overflow-hidden rounded-2xl p-3 text-center transition-transform duration-300 hover:-translate-y-1`}
              >
                <StudioPhoto
                  src={item.image}
                  alt={item.alt}
                  className="absolute inset-0 z-0 transition-transform duration-500 group-hover:scale-105"
                  imgClassName="object-cover object-center"
                />
                <span
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/2 bg-gradient-to-t from-[#F4F6FA] via-[#F4F6FA]/80 to-transparent"
                  aria-hidden="true"
                />
                <span className="relative z-20 block text-[12.5px] font-bold leading-tight text-slate-900 sm:text-[13.5px]">
                  {item.title}
                </span>
              </button>
            ))}
          </SnapCarousel>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Combined export                                                             */
/* -------------------------------------------------------------------------- */
export default function BuySellLoanSections({ onOpenEmi }) {
  return (
    <>
      <BuyCarSection />
      <SellCarSection />
      <LoansSection onOpenEmi={onOpenEmi} />
      <CarCheckSection />
    </>
  );
}
