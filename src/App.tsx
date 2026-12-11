import { useEffect, useRef, useState } from 'react';
import { ComparisonSection } from './components/ComparisonSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FounderNote } from './components/FounderNote';
import { Hero } from './components/Hero';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';
import { BillingCycle } from './utils/marketing';

export default function App() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [selectedInterest, setSelectedInterest] = useState<string>('Book a free call');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.content = canonicalUrl;
  }, []);

  const jumpToContactWithInterest = (interest: string) => {
    setSelectedInterest(interest);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#18181B]">
      <Navbar onSelectInterest={jumpToContactWithInterest} />

      <main>
        <Hero />
        <ComparisonSection onSelectInterest={jumpToContactWithInterest} />
        <ServicesSection onSelectInterest={jumpToContactWithInterest} />
        <PricingSection
          billingCycle={billingCycle}
          onBillingCycleChange={setBillingCycle}
          selectedInterest={selectedInterest}
          onSelectPlan={jumpToContactWithInterest}
        />
        <FounderNote />
        <FaqSection />
        <ContactSection
          selectedInterest={selectedInterest}
          onInterestChange={setSelectedInterest}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer />
      <MobileStickyBar
        selectedInterest={selectedInterest}
        onRequestCall={() => jumpToContactWithInterest('Book a free call')}
      />
    </div>
  );
}
