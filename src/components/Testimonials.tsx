import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MessageSquarePlus, Quote } from 'lucide-react';
import { SiteContent } from '../data/content';
import { EASE_OUT_EXPO, FadeUp } from './MotionPrimitives';

interface TestimonialsProps {
  content: SiteContent;
  submittedNotice: boolean;
  onOpenReviewModal: () => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({
  content,
  submittedNotice,
  onOpenReviewModal,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = content.testimonials.items;

  useEffect(() => {
    setActiveIndex(0);
  }, [items.length]);

  const current = items[activeIndex] ?? items[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      id="testimonials"
      className="border-b border-slate-200/80 dark:border-white/10 bg-[#F6F8FC] dark:bg-[#0B1222]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <FadeUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-white/10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#EEF2FF] dark:bg-[#2B46B0]/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2B46B0] dark:text-[#9EB2FF] mb-2.5">
              {content.testimonials.eyebrow}
            </span>
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0A1329] dark:text-white">
              {content.testimonials.title}
            </h2>
            <p className="mt-1.5 text-[14.5px] leading-[1.6] text-slate-600 dark:text-slate-300">
              {content.testimonials.subtitle}
            </p>
          </div>

          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={onOpenReviewModal}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-slate-200 dark:border-white/15 bg-white dark:bg-[#10192D] text-[13.5px] font-semibold text-[#0A1329] dark:text-white shadow-xs hover:border-[#2B46B0]/40 dark:hover:border-[#6D8BFF]/50 hover:text-[#2B46B0] dark:hover:text-[#9EB2FF] transition-colors self-start sm:self-auto cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4 text-[#2B46B0] dark:text-[#7A95FF]" />
            <span>{content.testimonials.leaveReviewCta}</span>
          </motion.button>
        </FadeUp>

        {submittedNotice && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
            className="mt-6 rounded-2xl border border-[#2B46B0]/30 dark:border-[#6D8BFF]/40 bg-white dark:bg-[#10192D] px-5 py-3.5 text-[13.5px] font-medium text-[#0A1329] dark:text-slate-100 shadow-xs"
          >
            {content.testimonials.pendingNotice}
          </motion.div>
        )}

        {current && (
          <div className="mt-6 space-y-4">
            {/* Animated Spotlight Card */}
            <div className="rounded-3xl border border-slate-200/85 dark:border-white/10 bg-white dark:bg-[#10192D] p-5 sm:p-7 shadow-sm dark:shadow-black/30">
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF2FF] dark:bg-[#2B46B0]/25 px-3.5 py-1 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#2B46B0] dark:text-[#9EB2FF]">
                  <Quote className="w-3.5 h-3.5" />
                  <span>{current.visaType}</span>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={content.testimonials.prevLabel}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 dark:border-white/15 bg-[#F6F8FC] dark:bg-[#0B1222] text-[#0A1329] dark:text-slate-200 hover:border-[#2B46B0] dark:hover:border-[#6D8BFF] hover:text-[#2B46B0] dark:hover:text-[#9EB2FF] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums px-1">
                    {activeIndex + 1} / {items.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={content.testimonials.nextLabel}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 dark:border-white/15 bg-[#F6F8FC] dark:bg-[#0B1222] text-[#0A1329] dark:text-slate-200 hover:border-[#2B46B0] dark:hover:border-[#6D8BFF] hover:text-[#2B46B0] dark:hover:text-[#9EB2FF] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                >
                  <blockquote className="font-display text-[18px] sm:text-[22px] font-medium leading-[1.45] text-[#0A1329] dark:text-white max-w-4xl">
                    “{current.quote}”
                  </blockquote>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#2B46B0] dark:bg-[#3B5BDB] text-white text-sm font-bold uppercase">
                      {current.author.slice(0, 1)}
                    </span>
                    <div>
                      <div className="text-[15px] font-semibold text-[#0A1329] dark:text-white">
                        {current.author}
                      </div>
                      <div className="text-[12.5px] text-slate-500 dark:text-slate-400">
                        {content.testimonials.verifiedTag} · {current.visaType}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Selector Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {items.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#2B46B0] dark:border-[#6D8BFF] bg-white dark:bg-[#15223E] shadow-md shadow-[#2B46B0]/10 dark:shadow-black/30 ring-2 ring-[#2B46B0]/15 dark:ring-[#6D8BFF]/25'
                        : 'border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-[#10192D]/70 hover:bg-white dark:hover:bg-[#10192D] hover:border-slate-300 dark:hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-[11px] font-bold uppercase shrink-0 ${
                          isSelected
                            ? 'bg-[#2B46B0] dark:bg-[#3B5BDB] text-white'
                            : 'bg-[#EEF2FF] dark:bg-[#2B46B0]/25 text-[#2B46B0] dark:text-[#9EB2FF]'
                        }`}
                      >
                        {item.author.slice(0, 1)}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-semibold text-[#0A1329] dark:text-white truncate">
                          {item.author}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {item.visaType}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
