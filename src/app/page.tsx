import Navbar        from '@/components/Navbar';
import HeroSection   from '@/components/HeroSection';
import AboutSection  from '@/components/AboutSection';
import BidangSection from '@/components/BidangSection';
import BenefitSection from '@/components/BenefitSection';
import AlurSection   from '@/components/AlurSection';
import SyaratSection from '@/components/SyaratSection';
import CtaSection    from '@/components/CtaSection';
import Footer        from '@/components/Footer';

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <BidangSection />
        <BenefitSection />
        <AlurSection />
        <SyaratSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
