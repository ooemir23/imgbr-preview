import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, Globe, Menu, Moon, Send, Sun, X } from 'lucide-react';
import { ThemeMode } from '../App';
import { Language, SiteContent, SUPPORTED_LANGUAGES } from '../data/content';
import { BrandMark } from './BrandMark';
import { EASE_OUT_EXPO, ScrollProgressBar } from './MotionPrimitives';

interface HeaderProps {
  language: Language;
  theme: ThemeMode;
  content: SiteContent;
  activeSection: string;
  onChangeLanguage: (lang: Language) => void;
  onToggleTheme: () => void;
  onOpenConsultation: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  theme,
  content,
  activeSection,
  onChangeLanguage,
  onToggleTheme,
  onOpenConsultation,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const desktopLangRef = useRef<HTMLDivElement>(null);
  const mobileLangRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { id: 'services', label: content.nav.services },
    { id: 'process', label: content.nav.process },
    { id: 'about', label: content.nav.about },
    { id: 'contacts', label: content.nav.contact },
    { id: 'testimonials', label: content.nav.testimonials },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!langOpen) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const inDesktop = desktopLangRef.current?.contains(target);
      const inMobile = mobileLangRef.current?.contains(target);
      if (!inDesktop && !inMobile) {
        setLangOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [langOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onEsc);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onEsc);
    };
  }, [mobileOpen]);

  const themeLabel = theme === 'dark' ? content.nav.switchToLight : content.nav.switchToDark;
  const activeLangMeta =
    SUPPORTED_LANGUAGES.find((item) => item.code === language) ?? SUPPORTED_LANGUAGES[0];

  const renderThemeToggle = () => (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.94 }}
      type="button"
      onClick={onToggleTheme}
      aria-label={themeLabel}
      title={themeLabel}
      className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 dark:border-white/15 bg-white dark:bg-[#10192D] text-[#0A1329] dark:text-amber-300 hover:border-[#2B46B0]/40 dark:hover:border-[#6D8BFF]/50 hover:bg-[#EEF2FF]/60 dark:hover:bg-[#18243E] transition-colors cursor-pointer"
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === 'dark' ? (
          <motion.span
            key="sun"
            initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
            transition={{ duration: 0.18 }}
          >
            <Sun className="w-4 h-4" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ opacity: 0, rotate: 45, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -45, scale: 0.7 }}
            transition={{ duration: 0.18 }}
          >
            <Moon className="w-4 h-4" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );

  const renderLangDropdown = (containerRef: React.RefObject<HTMLDivElement | null>) => (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setLangOpen((prev) => !prev)}
        aria-expanded={langOpen}
        aria-haspopup="listbox"
        aria-label="Language switcher"
        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-slate-200 dark:border-white/15 bg-[#F6F8FC] dark:bg-[#10192D] text-[12px] font-semibold text-[#0A1329] dark:text-slate-100 hover:border-[#2B46B0]/40 dark:hover:border-[#6D8BFF]/50 transition-colors cursor-pointer"
      >
        <Globe className="w-3.5 h-3.5 text-[#2B46B0] dark:text-[#9EB2FF]" />
        <span>{activeLangMeta.shortLabel}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-500 dark:text-slate-400 transition-transform ${
            langOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {langOpen && (
          <motion.ul
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            role="listbox"
            aria-label="Select language"
            className="absolute right-0 mt-2 w-44 rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#10192D] p-1.5 shadow-xl shadow-slate-900/12 dark:shadow-black/50 z-50"
          >
            {SUPPORTED_LANGUAGES.map((item) => {
              const active = item.code === language;
              return (
                <li key={item.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onChangeLanguage(item.code);
                      setLangOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[12.5px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#EEF2FF] dark:bg-[#2B46B0]/30 text-[#2B46B0] dark:text-[#9EB2FF] font-semibold'
                        : 'text-[#0A1329] dark:text-slate-200 hover:bg-[#F6F8FC] dark:hover:bg-white/6'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-[11px] font-bold tracking-wider uppercase w-5 text-slate-400 dark:text-slate-400">
                        {item.shortLabel}
                      </span>
                      <span>{item.nativeName}</span>
                    </span>
                    {active && <Check className="w-3.5 h-3.5" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-[76px] sm:h-[88px] transition-shadow duration-200 ${
          scrolled
            ? 'bg-white/88 dark:bg-[#060B17]/88 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/10 shadow-xs'
            : 'bg-white/75 dark:bg-[#060B17]/75 backdrop-blur-md border-b border-slate-200/50 dark:border-white/8'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-4">
          <a href="#top" className="shrink-0 py-1">
            <BrandMark theme="auto" />
          </a>

          <nav
            className="hidden lg:flex items-center gap-1 rounded-full bg-[#F6F8FC] dark:bg-white/6 border border-slate-200/80 dark:border-white/10 p-1"
            aria-label="Primary"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#0A1329] dark:text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0A1329] dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="header-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white dark:bg-[#18243E] shadow-xs border border-slate-200/70 dark:border-white/12"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            {renderThemeToggle()}
            {renderLangDropdown(desktopLangRef)}

            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              href={content.brand.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Telegram ${content.brand.telegramHandle}`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 dark:border-white/15 bg-white dark:bg-[#10192D] text-[#0A1329] dark:text-slate-200 hover:border-[#2B46B0]/40 dark:hover:border-[#6D8BFF]/50 hover:text-[#2B46B0] dark:hover:text-[#9EB2FF] hover:bg-[#EEF2FF]/60 dark:hover:bg-[#18243E] transition-colors"
            >
              <Send className="w-4 h-4" />
            </motion.a>

            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold bg-[#2B46B0] dark:bg-[#3B5BDB] text-white hover:bg-[#1E358F] dark:hover:bg-[#4C6EF5] shadow-sm shadow-[#2B46B0]/20 transition-colors cursor-pointer group"
            >
              <span>{content.nav.consultationCta}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            {renderThemeToggle()}
            {renderLangDropdown(mobileLangRef)}

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={content.nav.openMenu}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 dark:border-white/15 bg-white dark:bg-[#10192D] text-[#0A1329] dark:text-white hover:bg-[#F6F8FC] dark:hover:bg-[#18243E] transition-colors cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>

        <ScrollProgressBar />
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-[#0A1329]/55 dark:bg-black/75 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
              className="relative ml-auto w-full max-w-sm h-full bg-white dark:bg-[#0B1222] border-l border-slate-200 dark:border-white/10 flex flex-col justify-between p-6 overflow-y-auto shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-slate-200 dark:border-white/10">
                  <BrandMark theme="auto" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label={content.nav.closeMenu}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 dark:border-white/15 bg-[#0A1329] dark:bg-white/10 text-white hover:bg-[#2B46B0] dark:hover:bg-[#3B5BDB] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-5 flex flex-col gap-1" aria-label="Mobile navigation">
                  {navItems.map((item, idx) => (
                    <motion.a
                      key={item.id}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + idx * 0.04, duration: 0.28 }}
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className="px-3 py-3 rounded-xl font-display text-lg font-semibold text-[#0A1329] dark:text-slate-100 hover:bg-[#F6F8FC] dark:hover:bg-white/6 hover:text-[#2B46B0] dark:hover:text-[#9EB2FF] transition-colors"
                    >
                      {item.label}
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="pt-5 border-t border-slate-200 dark:border-white/10 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenConsultation();
                  }}
                  className="w-full py-3 rounded-full text-sm font-semibold bg-[#2B46B0] dark:bg-[#3B5BDB] text-white hover:bg-[#1E358F] dark:hover:bg-[#4C6EF5] transition-colors cursor-pointer"
                >
                  {content.nav.consultationCta}
                </button>
                <a
                  href={content.brand.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-medium border border-slate-200 dark:border-white/12 bg-[#F6F8FC] dark:bg-[#10192D] text-[#0A1329] dark:text-slate-100 hover:border-[#2B46B0] transition-colors"
                >
                  <Send className="w-4 h-4 text-[#2B46B0] dark:text-[#9EB2FF]" />
                  <span>{content.brand.telegramHandle}</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
