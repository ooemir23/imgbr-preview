import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Mail, Plane, Send } from 'lucide-react';
import { SiteContent } from '../data/content';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface HeroProps {
  content: SiteContent;
  onStartConsultation: (prefilledEmail: string) => void;
  onSelectMarqueeRoute: (routeTitle: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  content,
  onStartConsultation,
  onSelectMarqueeRoute,
}) => {
  const [email, setEmail] = useState('');
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartConsultation(email.trim());
  };

  const marqueeRoutes = [
    ...content.services.visas.slice(0, 8).map((v) => v.title),
    ...content.services.immigrationPillars.map((p) => p.title),
  ];

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FD] via-white to-white dark:from-[#0C152B] dark:via-[#060B17] dark:to-[#060B17] border-b border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-8 sm:pt-8 sm:pb-10 lg:pt-9 lg:pb-11">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2 rounded-full bg-[#EEF2FF] dark:bg-[#2B46B0]/25 border border-[#2B46B0]/15 dark:border-[#6D8BFF]/30 px-3 py-1 mb-4"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2B46B0] dark:bg-[#7A95FF] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2B46B0] dark:bg-[#7A95FF]" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2B46B0] dark:text-[#A9BCFF]">
                {content.hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
              className={`font-display font-bold leading-[1.08] tracking-[-0.03em] text-[#0A1329] dark:text-white lg:whitespace-nowrap ${
                content.hero.title.length > 32
                  ? 'text-[30px] sm:text-[36px] lg:text-[28px] xl:text-[34px]'
                  : 'text-[32px] sm:text-[38px] lg:text-[35px] xl:text-[42px] 2xl:text-[44px]'
              }`}
            >
              {content.hero.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="mt-3.5 text-[15.5px] sm:text-[17px] leading-[1.6] text-slate-600 dark:text-slate-300 max-w-xl"
            >
              {content.hero.subtitle}
            </motion.p>

            <motion.form
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT_EXPO }}
              onSubmit={handleSubmit}
              className="mt-6 max-w-xl rounded-2xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#10192D] p-1.5 shadow-lg shadow-slate-900/5 dark:shadow-black/30 flex flex-col sm:flex-row gap-2 focus-within:border-[#2B46B0] dark:focus-within:border-[#6D8BFF] focus-within:ring-4 focus-within:ring-[#2B46B0]/10 dark:focus-within:ring-[#5E7EFF]/20 transition-all"
            >
              <label htmlFor="hero-email" className="sr-only">
                {content.consultationSection.form.emailLabel}
              </label>
              <input
                id="hero-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={content.hero.emailPlaceholder}
                className="flex-1 px-4 py-2.5 text-[14.5px] text-[#0A1329] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 bg-transparent focus:outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2B46B0] dark:bg-[#3B5BDB] text-white text-[13.5px] font-semibold hover:bg-[#1E358F] dark:hover:bg-[#4C6EF5] shadow-sm shadow-[#2B46B0]/25 transition-colors shrink-0 cursor-pointer group"
              >
                <span>{content.hero.ctaButton}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </motion.form>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-slate-500 dark:text-slate-400"
            >
              <a
                href={`mailto:${content.brand.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#2B46B0] dark:hover:text-[#9EB2FF] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#2B46B0] dark:text-[#7A95FF]" />
                <span>{content.brand.email}</span>
              </a>
              <a
                href={content.brand.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#2B46B0] dark:hover:text-[#9EB2FF] transition-colors"
              >
                <Send className="w-4 h-4 text-[#2B46B0] dark:text-[#7A95FF]" />
                <span>Telegram {content.brand.telegramHandle}</span>
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="relative"
            >
              <div className="relative rounded-[24px] overflow-hidden border border-slate-200/80 dark:border-white/12 shadow-2xl shadow-[#0A1329]/10 dark:shadow-black/50 bg-[#EEF4FE] dark:bg-[#10192D] aspect-[4/4.3] lg:max-h-[450px]">
                <motion.img
                  style={{ y: imageY }}
                  src={`${import.meta.env.BASE_URL}images/uk-visa-hero.jpg`}
                  alt={content.hero.imageAlt}
                  className="w-full h-[106%] -mt-[3%] object-cover object-center"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A1329]/20 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.45, ease: EASE_OUT_EXPO }}
                  className="absolute top-4 left-4 right-4 sm:right-auto inline-flex items-center gap-2 rounded-full bg-white/92 dark:bg-[#0B1222]/88 backdrop-blur-md border border-white/60 dark:border-white/12 px-3.5 py-2 shadow-lg shadow-slate-900/10 dark:shadow-black/40"
                >
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#2B46B0] dark:bg-[#3B5BDB] text-white shrink-0">
                    <Plane className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[11.5px] font-semibold tracking-wide text-[#0A1329] dark:text-slate-100 truncate">
                    {content.hero.scopeBar.join(' · ')}
                  </span>
                </motion.div>

                <motion.a
                  href="#services"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.45, ease: EASE_OUT_EXPO }}
                  whileHover={{ y: -2 }}
                  className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/94 dark:bg-[#0B1222]/90 backdrop-blur-md border border-white/70 dark:border-white/12 px-4 py-3.5 shadow-xl shadow-slate-900/12 dark:shadow-black/50 flex items-center justify-between gap-3 group"
                >
                  <span className="text-[13.5px] font-semibold text-[#0A1329] dark:text-white">
                    {content.hero.exploreRoutesCta}
                  </span>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#EEF2FF] dark:bg-[#3B5BDB]/30 text-[#2B46B0] dark:text-[#9EB2FF] group-hover:bg-[#2B46B0] dark:group-hover:bg-[#3B5BDB] group-hover:text-white transition-colors shrink-0">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Smooth interactive visa marquee */}
      <div className="marquee-wrapper border-t border-slate-200/80 dark:border-white/10 bg-[#F6F8FC] dark:bg-[#0B1222] py-2.5 overflow-hidden">
        <div className="animate-marquee items-center gap-3">
          {[...marqueeRoutes, ...marqueeRoutes].map((route, idx) => (
            <button
              key={`${route}-${idx}`}
              type="button"
              onClick={() => onSelectMarqueeRoute(route)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#10192D] px-4 py-1.5 text-[12.5px] font-medium text-slate-700 dark:text-slate-200 hover:border-[#2B46B0]/50 dark:hover:border-[#6D8BFF]/50 hover:text-[#2B46B0] dark:hover:text-[#9EB2FF] hover:bg-[#EEF2FF]/60 dark:hover:bg-[#18243E] transition-colors whitespace-nowrap cursor-pointer shrink-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#2B46B0] dark:bg-[#7A95FF]" aria-hidden="true" />
              <span>{route}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
