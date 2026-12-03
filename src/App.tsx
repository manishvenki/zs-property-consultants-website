import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { ManagementSection } from './sections/ManagementSection';
import { ProductsSection } from './sections/ProductsSection';
import { ZSConnectSection } from './sections/ZSConnectSection';
import { WhyChooseUsSection } from './sections/WhyChooseUsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BackToTopButton } from './components/BackToTopButton';

export function App() {
  const [selectedEnquirySubject, setSelectedEnquirySubject] = useState<string>('');

  const handleNavigateToContact = (subject: string) => {
    setSelectedEnquirySubject(subject);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#171717] text-[#F5F0E6]">
        <Navbar />
        <main id="main-content">
          <Hero />
          <AboutSection />
          <ServicesSection onEnquireService={handleNavigateToContact} />
          <ManagementSection />
          <ProductsSection />
          <ZSConnectSection
            onEnquireZSConnect={() => handleNavigateToContact('ZS Connect Initiative')}
          />
          <WhyChooseUsSection />
          <ContactSection preselectedSubject={selectedEnquirySubject} />
        </main>
        <Footer />
        <BackToTopButton threshold={300} />
      </div>
    </MotionConfig>
  );
}

export default App;
