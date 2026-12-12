import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CountriesSection } from './components/CountriesSection';
import { IndustriesSection } from './components/IndustriesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ProcessSection } from './components/ProcessSection';
import { PreparationSection } from './components/PreparationSection';
import { EmployersSection } from './components/EmployersSection';
import { CandidatesSection } from './components/CandidatesSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { PartnershipCtaSection } from './components/PartnershipCtaSection';
import { ContactSection } from './components/ContactSection';
import { CountryDetailView } from './components/CountryDetailView';
import { LegalDocumentView } from './components/LegalDocumentView';
import { Footer } from './components/Footer';
import { getCountryBySlug, type CountrySlug } from './data/countries';
import { LEGAL_DOCUMENTS, type LegalSlug } from './data/legal';

type AppView =
  | { kind: 'home' }
  | { kind: 'country'; slug: CountrySlug }
  | { kind: 'legal'; slug: LegalSlug };

function parseHashRoute(hash: string): AppView {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (cleaned.startsWith('countries/')) {
    const slug = cleaned.replace('countries/', '') as CountrySlug;
    if (getCountryBySlug(slug)) {
      return { kind: 'country', slug };
    }
  }
  if (cleaned.startsWith('legal/')) {
    const slug = cleaned.replace('legal/', '') as LegalSlug;
    if (LEGAL_DOCUMENTS[slug]) {
      return { kind: 'legal', slug };
    }
  }
  return { kind: 'home' };
}

export default function App() {
  const [view, setView] = useState<AppView>(() => parseHashRoute(window.location.hash));

  // Sync browser back/forward navigation
  useEffect(() => {
    const onHashChange = () => {
      setView(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update SEO document title & meta description per active view
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (view.kind === 'country') {
      const country = getCountryBySlug(view.slug);
      if (country) {
        document.title = `${country.name} Recruitment & Workforce Sourcing | HaloPay Talent Resource`;
        metaDesc?.setAttribute(
          'content',
          `Explore target industries, language expectations, work permit considerations, and Indian candidate preparation for ${country.name} with HaloPay Talent Resource.`
        );
      }
    } else if (view.kind === 'legal') {
      const doc = LEGAL_DOCUMENTS[view.slug];
      document.title = `${doc.title} | HaloPay Talent Resource`;
      metaDesc?.setAttribute('content', doc.subtitle);
    } else {
      document.title = 'HaloPay Talent Resource | International Recruitment & Overseas Staffing';
      metaDesc?.setAttribute(
        'content',
        'HaloPay Talent Resource connects Indian candidates with international employers and recruitment partners across Germany, Czech Republic, Serbia, Italy, and Malta.'
      );
    }
  }, [view]);

  const navigateHome = (sectionId?: string) => {
    if (view.kind !== 'home') {
      window.history.pushState(null, '', sectionId ? `#${sectionId}` : '#/');
      setView({ kind: 'home' });
      requestAnimationFrame(() => {
        setTimeout(() => {
          if (sectionId && sectionId !== 'home') {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 40);
      });
    } else if (sectionId && sectionId !== 'home') {
      window.history.replaceState(null, '', `#${sectionId}`);
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.history.replaceState(null, '', '#/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openCountry = (slug: CountrySlug) => {
    window.location.hash = `/countries/${slug}`;
    setView({ kind: 'country', slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLegal = (slug: LegalSlug) => {
    window.location.hash = `/legal/${slug}`;
    setView({ kind: 'legal', slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeCountry = view.kind === 'country' ? getCountryBySlug(view.slug) : undefined;
  const activeLegal = view.kind === 'legal' ? LEGAL_DOCUMENTS[view.slug] : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar onNavigateHome={navigateHome} />

      <div className="flex-1">
        {view.kind === 'country' && activeCountry ? (
          <CountryDetailView
            country={activeCountry}
            onSelectCountry={openCountry}
            onNavigateHome={navigateHome}
          />
        ) : view.kind === 'legal' && activeLegal ? (
          <LegalDocumentView
            document={activeLegal}
            onSelectLegal={openLegal}
            onNavigateHome={() => navigateHome('home')}
          />
        ) : (
          <main>
            <HeroSection onNavigateSection={navigateHome} />
            <CountriesSection onSelectCountry={openCountry} />
            <IndustriesSection />
            <WhyChooseUsSection />
            <ProcessSection />
            <PreparationSection />
            <EmployersSection />
            <CandidatesSection onOpenLegal={openLegal} />
            <AboutSection />
            <FaqSection />
            <PartnershipCtaSection onNavigateSection={navigateHome} />
            <ContactSection onNavigateSection={navigateHome} onOpenLegal={openLegal} />
          </main>
        )}
      </div>

      <Footer
        onNavigateHome={navigateHome}
        onSelectCountry={openCountry}
        onOpenLegal={openLegal}
      />
    </div>
  );
}
