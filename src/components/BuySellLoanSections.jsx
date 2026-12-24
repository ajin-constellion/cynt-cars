import { useNavigate } from 'react-router-dom';
import SafeImage from './SafeImage';
import SnapCarousel from './SnapCarousel';
import Reveal from './Reveal';
import { BUY_CARS, TRENDING_NEW_CARS } from '../data/cyntCarsData';

const CARD_BASE =
  'snap-start-item group relative shrink-0 overflow-hidden rounded-2xl bg-[#F5F7FA] text-left transition-transform duration-300 hover:-translate-y-1';

const BUY_CATEGORIES = [
  {
    id: 'all-used',
    title: 'All used cars',
    to: '/buy-used-car',
    image: BUY_CARS[0].image,
  },
  {
    id: 'budget-used',
    title: 'Budget used cars',
    to: '/buy-used-car?budget=1-7',
    image: BUY_CARS[7].image,
  },
  {
    id: 'premium-used',
    title: 'Premium used cars',
    to: '/buy-used-car?budget=15-50',
    image: BUY_CARS[5].image,
    isNew: true,
  },
  {
    id: 'new-cars',
    title: 'New cars',
    to: '/new-cars',
    image: TRENDING_NEW_CARS[0].image,
  },
  {
    id: 'new-bikes',
    title: 'New bikes',
    to: '/new-cars',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=720&q=80',
  },
];

const SELL_CARDS = [
  {
    id: 'sell',
    title: 'Sell your car',
    to: '/sell-used-cars',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=720&q=80',
  },
  {
    id: 'valuation',
    title: 'Check car valuation',
    to: '/used-car-valuation',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=720&q=80',
  },
  {
    id: 'scrap',
    title: 'Scrap your car',
    to: '/scrap-cars',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=720&q=80',
  },
  {
    id: 'exchange',
    title: 'Exchange car',
    to: '/sell-used-cars',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=720&q=80',
  },
];

const CHECK_CARDS = [
  {
    id: 'pdi',
    title: 'Pre - delivery inspection',
    to: '/car-check?tab=pdi',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=720&q=80',
  },
  {
    id: 'history',
    title: 'Vehicle history',
    to: '/car-check?tab=history',
    image: BUY_CARS[3].image,
  },
  {
    id: 'rto',
    title: 'RTO check',
    to: '/car-check?tab=rto',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=720&q=80',
  },
  {
    id: 'odometer',
    title: 'Odometer tampering',
    to: '/car-check?tab=odometer',
    image: BUY_CARS[2].image,
  },
  {
    id: 'insurance',
    title: 'Check car insurance',
    to: '/vehicle-insurance',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=720&q=80',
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
    <section id="buy" className="relative scroll-mt-32 bg-white pb-10 pt-20 sm:pb-12 sm:pt-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <Reveal>
          <SnapCarousel
            ariaLabel="buy cars"
            trackId="buy-cars-track"
            trackClassName="!gap-6"
            header={
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h2 className="font-sans text-[30px] font-bold leading-tight tracking-tight text-slate-900 sm:text-[36px]">
                  Buy car!!
                </h2>
                <span className="inline-flex items-center rounded-full bg-red-500 px-3 py-1.5 text-[11.5px] font-bold text-white">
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
                <span className="absolute left-5 top-4 z-10 block max-w-[60%] text-[17px] font-bold leading-tight text-slate-900 sm:text-[18px]">
                  {item.title}
                </span>
                {item.isNew && (
                  <span className="absolute right-4 top-4 z-10 rounded-full bg-red-500 px-2.5 py-1 text-[10.5px] font-bold leading-none text-white">
                    New
                  </span>
                )}
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="absolute bottom-0 right-0 h-[76%] w-[72%] [mask-image:linear-gradient(to_left,#000_62%,transparent_100%)]"
                  imgClassName="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  fallback="linear-gradient(135deg, #E7EAF5 0%, #F5F7FA 100%)"
                />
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
    <section id="sell" className="relative scroll-mt-32 bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <Reveal>
          <h2 className="font-sans text-[30px] font-bold leading-tight tracking-tight text-slate-900 sm:text-[36px]">
            Sell your car
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {SELL_CARDS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.to)}
                className="group flex aspect-[1.73/1] flex-col overflow-hidden rounded-2xl bg-[#F5F7FA] p-3 text-center transition-transform duration-300 hover:-translate-y-1"
              >
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="min-h-0 w-full flex-1 rounded-xl"
                  imgClassName="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  fallback="linear-gradient(135deg, #E7EAF5 0%, #F5F7FA 100%)"
                />
                <span className="mt-2.5 block text-[13.5px] font-bold leading-tight text-slate-900">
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
      image: BUY_CARS[0].image,
      onClick: () => navigate('/loans?tab=used'),
    },
    {
      id: 'against',
      title: 'Loan against car',
      image: BUY_CARS[1].image,
      onClick: () => navigate('/loans?tab=against'),
    },
    {
      id: 'personal',
      title: 'Personal loan',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=720&q=80',
      onClick: () => onOpenEmi?.({ amount: 500000, rate: 11.5, years: 5, loanTitle: 'Personal loan' }),
    },
    {
      id: 'credit',
      title: 'Check credit score',
      image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=720&q=80',
      onClick: () => navigate('/loans#eligibility'),
    },
  ];

  return (
    <section id="loans" className="scroll-mt-32 bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <Reveal>
          <h2 className="font-sans text-[30px] font-bold leading-tight tracking-tight text-slate-900 sm:text-[36px]">
            Get loans
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {loanCards.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className="group relative aspect-[3/2] overflow-hidden rounded-2xl bg-[#F5F7FA] text-left transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="absolute left-5 top-4 z-10 block max-w-[62%] text-[16px] font-bold leading-tight text-slate-900 sm:text-[17px]">
                  {item.title}
                </span>
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="absolute bottom-0 right-0 h-[72%] w-[68%] [mask-image:linear-gradient(to_left,#000_58%,transparent_100%)]"
                  imgClassName="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  fallback="linear-gradient(135deg, #E7EAF5 0%, #F5F7FA 100%)"
                />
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
    <section id="car-check" className="scroll-mt-32 bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <Reveal>
          <SnapCarousel
            ariaLabel="car check services"
            trackClassName="!gap-6"
            header={
              <h2 className="font-sans text-[30px] font-bold leading-tight tracking-tight text-slate-900 sm:text-[36px]">
                Car check services
              </h2>
            }
          >
            {CHECK_CARDS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.to)}
                className={`snap-start-item group relative flex aspect-[1.73/1] ${WIDE_CARD_WIDTH} shrink-0 flex-col overflow-hidden rounded-2xl bg-[#F5F7FA] p-3 text-center transition-transform duration-300 hover:-translate-y-1`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="min-h-0 w-full flex-1 rounded-xl"
                  imgClassName="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  fallback="linear-gradient(135deg, #E7EAF5 0%, #F5F7FA 100%)"
                />
                <span className="mt-2.5 block text-[13.5px] font-bold leading-tight text-slate-900">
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
