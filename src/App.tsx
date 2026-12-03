import { lazy, Suspense, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';

const AboutSection = lazy(() =>
  import('./sections/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const ServicesSection = lazy(() =>
  import('./sections/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const ManagementSection = lazy(() =>
  import('./sections/ManagementSection').then((m) => ({ default: m.ManagementSection }))
);
const ProductsSection = lazy(() =>
  import('./sections/ProductsSection').then((m) => ({ default: m.ProductsSection }))
);
const ZSConnectSection = lazy(() =>
  import('./sections/ZSConnectSection').then((m) => ({ default: m.ZSConnectSection }))
);
const WhyChooseUsSection = lazy(() =>
  import('./sections/WhyChooseUsSection').then((m) => ({ default: m.WhyChooseUsSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);
const BackToTopButton = lazy(() =>
  import('./components/BackToTopButton').then((m) => ({ default: m.BackToTopButton }))
);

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
          <Suspense fallback={<div className="min-h-[40vh] bg-[#171717]" aria-hidden="true" />}>
            <AboutSection />
            <ServicesSection onEnquireService={handleNavigateToContact} />
            <ManagementSection />
            <ProductsSection />
            <ZSConnectSection
              onEnquireZSConnect={() => handleNavigateToContact('ZS Connect Initiative')}
            />
            <WhyChooseUsSection />
            <ContactSection preselectedSubject={selectedEnquirySubject} />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
          <BackToTopButton threshold={300} />
        </Suspense>
      </div>
    </MotionConfig>
  );
}

export default App;
