import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Mail, Moon, Send, Sun } from 'lucide-react';
import { ThemeMode } from '../App';
import { Language, SiteContent } from '../data/content';
import { BrandMark } from './BrandMark';
import { LegalDocType } from './LegalModal';

interface FooterProps {
  language: Language;
  theme: ThemeMode;
  content: SiteContent;
  onChangeLanguage: (lang: Language) => void;
  onToggleTheme: () => void;
  onOpenLegal: (doc: LegalDocType) => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  theme,
  content,
  onChangeLanguage,
  onToggleTheme,
  onOpenLegal,
}) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 560);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#services', label: content.nav.services },
    { href: '#process', label: content.nav.process },
    { href: '#about', label: content.nav.about },
    { href: '#testimonials', label: content.nav.testimonials },
    { href: '#contacts', label: content.nav.contact },
  ];

  const themeLabel = theme === 'dark' ? content.nav.switchToLight : content.nav.switchToDark;

  return (
    <>
      <footer className="bg-[#0A1329] dark:bg-[#040812] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
            <div className="md:col-span-5">
              <a href="#top" className="inline-block">
                <BrandMark theme="light" className="h-12 sm:h-13" />
              </a>
              <p className="mt-4 text-[14px] leading-[1.7] text-slate-300 max-w-sm">
                {content.footer.description}
              </p>
              <div className="mt-5 flex items-center gap-2.5">
                <div className="inline-flex items-center rounded-full border border-white/15 bg-white/5 p-0.5">
                  {(['en', 'ru'] as const).map((lang) => {
                    const active = language === lang;
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => onChangeLanguage(lang)}
                        aria-pressed={active}
                        className={`px-3.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                          active ? 'bg-white text-[#0A1329]' : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {lang.toUpperCase()}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={themeLabel}
                  title={themeLabel}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
                >
                  {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="md:col-span-3">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9EB2FF]">
                {content.footer.navigationTitle}
              </div>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[14px] text-slate-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9EB2FF]">
                {content.footer.contactTitle}
              </div>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href={`mailto:${content.brand.email}`}
                    className="inline-flex items-center gap-2 text-[14px] text-slate-200 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#9EB2FF]" />
                    <span>{content.brand.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={content.brand.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[14px] text-slate-200 hover:text-white transition-colors"
                  >
                    <Send className="w-4 h-4 text-[#9EB2FF]" />
                    <span>Telegram {content.brand.telegramHandle}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12.5px] text-slate-400">
            <span>{content.footer.copyright}</span>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {content.legal.privacyLabel}
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {content.legal.termsLabel}
              </button>
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showBackToTop && (
          <motion.a
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            href="#top"
            aria-label={content.footer.backToTop}
            className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 dark:border-white/15 bg-white dark:bg-[#10192D] text-[#0A1329] dark:text-white shadow-lg shadow-slate-900/15 dark:shadow-black/40 hover:bg-[#2B46B0] dark:hover:bg-[#3B5BDB] hover:text-white hover:border-[#2B46B0] transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
};
