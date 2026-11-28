import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Language, SITE_CONTENT, SUPPORTED_LANGUAGES } from './data/content';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutAndProcess } from './components/AboutAndProcess';
import { ServicesExplorer } from './components/ServicesExplorer';
import { Testimonials } from './components/Testimonials';
import { ConsultationSection } from './components/ConsultationSection';
import { HomeOfficeFeed } from './components/HomeOfficeFeed';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { ReviewModal } from './components/ReviewModal';
import { LegalDocType, LegalModal } from './components/LegalModal';

export type ThemeMode = 'light' | 'dark';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const paramLang = params.get('lang') as Language | null;
  if (paramLang && SUPPORTED_LANGUAGES.some((item) => item.code === paramLang)) {
    return paramLang;
  }
  if (window.location.pathname.endsWith('/rus')) {
    return 'ru';
  }
  return 'en';
}

function getInitialTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeSection, setActiveSection] = useState('services');
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [modalEmail, setModalEmail] = useState('');
  const [modalService, setModalService] = useState('');
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewNotice, setReviewNotice] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const content = SITE_CONTENT[language];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('imgbr-theme', theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = content.meta.title;
    const url = new URL(window.location.href);
    url.searchParams.set('lang', language);
    window.history.replaceState({}, '', url.toString());
  }, [language, content.meta.title]);

  useEffect(() => {
    const sectionIds = ['services', 'process', 'about', 'contacts', 'testimonials'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const openConsultationModal = (prefilledEmail = '', selectedService = '') => {
    setModalEmail(prefilledEmail);
    setModalService(selectedService);
    setConsultationOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white dark:bg-[#060B17] text-[#0A1329] dark:text-slate-100">
        <Header
          language={language}
          theme={theme}
          content={content}
          activeSection={activeSection}
          onChangeLanguage={setLanguage}
          onToggleTheme={toggleTheme}
          onOpenConsultation={() => openConsultationModal('', '')}
        />

        <main className="flex-1">
          <Hero
            content={content}
            onStartConsultation={(email) => openConsultationModal(email, '')}
            onSelectMarqueeRoute={(routeTitle) => openConsultationModal('', routeTitle)}
          />
          <ServicesExplorer
            content={content}
            onSelectService={(serviceTitle) => openConsultationModal('', serviceTitle)}
          />
          <AboutAndProcess content={content} />
          <ConsultationSection language={language} content={content} />
          <Testimonials
            content={content}
            submittedNotice={reviewNotice}
            onOpenReviewModal={() => setReviewOpen(true)}
          />
          <HomeOfficeFeed language={language} content={content} />
        </main>

        <Footer
          language={language}
          theme={theme}
          content={content}
          onChangeLanguage={setLanguage}
          onToggleTheme={toggleTheme}
          onOpenLegal={setLegalDoc}
        />

        <ConsultationModal
          open={consultationOpen}
          language={language}
          content={content}
          initialEmail={modalEmail}
          initialService={modalService}
          onClose={() => setConsultationOpen(false)}
        />

        <ReviewModal
          open={reviewOpen}
          content={content}
          onClose={() => setReviewOpen(false)}
          onSubmitted={() => setReviewNotice(true)}
        />

        <LegalModal docType={legalDoc} content={content} onClose={() => setLegalDoc(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
