import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import TrustStrip from '@/components/TrustStrip';
import WhoWeAre from '@/components/WhoWeAre';
import OurStory from '@/components/OurStory';
import LeadershipSection from '@/components/LeadershipSection';
import Timeline from '@/components/Timeline';
import ProductsSection from '@/components/ProductsSection';
import PartnersSection from '@/components/PartnersSection';
import VisionSection from '@/components/VisionSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';

const Index = () => {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <LanguageProvider>
          <div className="min-h-screen bg-background">
            <SEOHead />
            <Header />
            <main>
              <HeroSection />
              <TrustStrip />
              <WhoWeAre />
              <OurStory />
              <LeadershipSection />
              <Timeline />
              <ProductsSection />
              <PartnersSection />
              <VisionSection />
              <ContactSection />
            </main>
            <Footer />
          </div>
        </LanguageProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
};

export default Index;
