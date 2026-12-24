import HeroSection from '../components/HeroSection';
import BuySellLoanSections from '../components/BuySellLoanSections';
import ManageAndTrending from '../components/ManageAndTrending';
import PromoAndImpact from '../components/PromoAndImpact';
import { useApp } from '../context/AppContext';

export default function HomePage() {
  const { onOpenEmi, onOpenCar, onOpenAction, notify } = useApp();

  return (
    <>
      <HeroSection onOpenCar={onOpenCar} />
      <BuySellLoanSections onOpenEmi={onOpenEmi} onOpenCar={onOpenCar} onOpenAction={onOpenAction} />
      <ManageAndTrending onOpenAction={onOpenAction} onOpenCar={onOpenCar} />
      <PromoAndImpact onOpenAction={onOpenAction} onOpenEmi={onOpenEmi} onNotify={notify} />
    </>
  );
}
