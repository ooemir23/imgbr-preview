import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { SiteContent } from '../data/content';
import { EASE_OUT_EXPO, FadeUp, StaggerContainer, StaggerItem } from './MotionPrimitives';

interface AboutAndProcessProps {
  content: SiteContent;
}

export const AboutAndProcess: React.FC<AboutAndProcessProps> = ({ content }) => {
  const aboutRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  });
  const officeY = useTransform(scrollYProgress, [0, 1], [-20, 24]);

  return (
    <>
      <section
        id="process"
        className="border-b border-slate-200/80 dark:border-white/10 bg-[#F6F8FC] dark:bg-[#0B1222]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <FadeUp className="max-w-2xl mb-7">
            <span className="inline-flex items-center rounded-full bg-[#EEF2FF] dark:bg-[#2B46B0]/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2B46B0] dark:text-[#9EB2FF] mb-2.5">
              {content.process.eyebrow}
            </span>
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0A1329] dark:text-white">
              {content.process.title}
            </h2>
          </FadeUp>

          <div className="relative">
            {/* Scroll-triggered connecting progress track on desktop */}
            <div className="hidden lg:block absolute top-10 left-12 right-12 h-[2px] bg-slate-200 dark:bg-white/12 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
                style={{ transformOrigin: '0% 50%' }}
                className="h-full bg-[#2B46B0] dark:bg-[#5E7EFF]"
              />
            </div>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
              {content.process.steps.map((step) => (
                <StaggerItem key={step.number}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="h-full rounded-2xl border border-slate-200/85 dark:border-white/10 bg-white dark:bg-[#10192D] p-5 shadow-xs hover:shadow-xl hover:shadow-[#2B46B0]/8 dark:hover:shadow-black/40 hover:border-[#2B46B0]/30 dark:hover:border-[#6D8BFF]/40 transition-all"
                  >
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0A1329] dark:bg-[#3B5BDB] text-white font-display text-sm font-bold tabular-nums shadow-sm">
                      {step.number}
                    </div>
                    <h3 className="mt-4 font-display text-[17px] font-bold text-[#0A1329] dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-slate-600 dark:text-slate-300">
                      {step.description}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      <section
        id="about"
        ref={aboutRef}
        className="border-b border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#060B17] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <FadeUp className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative rounded-[24px] overflow-hidden border border-slate-200/80 dark:border-white/12 shadow-xl shadow-[#0A1329]/8 dark:shadow-black/50 bg-[#F6F8FC] dark:bg-[#10192D]">
                <div className="aspect-[4/3] lg:max-h-[380px] overflow-hidden">
                  <motion.img
                    style={{ y: officeY }}
                    src={`${import.meta.env.BASE_URL}images/london-office.jpg`}
                    alt={content.about.imageAlt}
                    className="w-full h-[112%] -mt-[6%] object-cover object-center"
                  />
                </div>
                <div className="bg-white/95 dark:bg-[#10192D]/95 backdrop-blur-md border-t border-slate-200/80 dark:border-white/10 px-4 py-3">
                  <p className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">
                    {content.about.caption}
                  </p>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-6 order-1 lg:order-2">
              <span className="inline-flex items-center rounded-full bg-[#EEF2FF] dark:bg-[#2B46B0]/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2B46B0] dark:text-[#9EB2FF] mb-2.5">
                {content.about.eyebrow}
              </span>

              <h2 className="font-display text-[28px] sm:text-[34px] font-bold leading-[1.14] tracking-[-0.025em] text-[#0A1329] dark:text-white">
                {content.about.title}
              </h2>

              <div className="mt-4 space-y-3 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-slate-600 dark:text-slate-300">
                {content.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {content.about.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/12 bg-[#F6F8FC] dark:bg-[#10192D] px-4 py-2 text-[13px] font-medium text-[#0A1329] dark:text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2B46B0] dark:text-[#7A95FF]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
};
