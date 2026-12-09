import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Search, X } from 'lucide-react';
import { PracticePillar, SiteContent, VisaCategory } from '../data/content';
import { EASE_OUT_EXPO, FadeUp } from './MotionPrimitives';

interface ServicesExplorerProps {
  content: SiteContent;
  onSelectService: (serviceTitle: string) => void;
}

type ActiveTab = 'visas' | 'immigration' | 'relocation';

export const ServicesExplorer: React.FC<ServicesExplorerProps> = ({ content, onSelectService }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('visas');
  const [visaCategory, setVisaCategory] = useState<VisaCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVisas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return content.services.visas.filter((visa) => {
      const matchesCategory = visaCategory === 'all' || visa.category === visaCategory;
      const matchesQuery =
        !q || visa.title.toLowerCase().includes(q) || visa.summary.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [content.services.visas, visaCategory, searchQuery]);

  const tabItems: { key: ActiveTab; label: string }[] = [
    { key: 'visas', label: content.services.tabs.visas },
    { key: 'immigration', label: content.services.tabs.immigration },
    { key: 'relocation', label: content.services.tabs.relocation },
  ];

  const categoryKeys: VisaCategory[] = ['work', 'family', 'study', 'visit'];

  const renderPillarGrid = (intro: string, pillars: PracticePillar[]) => (
    <motion.div
      key={activeTab}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
    >
      <p className="text-[15.5px] leading-[1.7] text-slate-600 dark:text-slate-300 max-w-2xl mb-8">{intro}</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {pillars.map((pillar, idx) => (
          <motion.article
            key={pillar.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#10192D] p-5 shadow-xs hover:shadow-xl hover:shadow-[#2B46B0]/8 dark:hover:shadow-black/40 hover:border-[#2B46B0]/30 dark:hover:border-[#6D8BFF]/40 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#EEF2FF] dark:bg-[#2B46B0]/30 text-[#2B46B0] dark:text-[#9EB2FF] font-display text-xs font-bold mb-3">
                0{idx + 1}
              </div>
              <h3 className="font-display text-[19px] font-bold leading-snug text-[#0A1329] dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-slate-600 dark:text-slate-300">
                {pillar.description}
              </p>
              <ul className="mt-4 pt-4 border-t border-slate-100 dark:border-white/10 space-y-2">
                {pillar.bullets.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-2 text-[13px] leading-[1.5] text-[#0A1329] dark:text-slate-200"
                  >
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#EEF2FF] dark:bg-[#2B46B0]/30 text-[#2B46B0] dark:text-[#9EB2FF] shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5" />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/10">
              <button
                type="button"
                onClick={() => onSelectService(pillar.title)}
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#2B46B0] dark:text-[#9EB2FF] hover:text-[#1E358F] dark:hover:text-white transition-colors cursor-pointer group"
              >
                <span>{content.services.requestSupport}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section
      id="services"
      className="border-b border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#060B17]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <FadeUp className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-slate-200/80 dark:border-white/10">
          <div className="min-w-0">
            <span className="inline-flex items-center rounded-full bg-[#EEF2FF] dark:bg-[#2B46B0]/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2B46B0] dark:text-[#9EB2FF] mb-2.5">
              {content.services.eyebrow}
            </span>
            <h2 className="font-display text-[24px] sm:text-[28px] lg:text-[23px] xl:text-[27px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0A1329] dark:text-white lg:whitespace-nowrap">
              {content.services.title}
            </h2>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-slate-600 dark:text-slate-300">
              {content.services.subtitle}
            </p>
          </div>

          <div
            className="inline-flex flex-wrap rounded-full border border-slate-200 dark:border-white/12 bg-[#F6F8FC] dark:bg-[#10192D] p-1 self-start lg:self-auto shrink-0"
            role="tablist"
            aria-label={content.services.eyebrow}
          >
            {tabItems.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative px-4 py-2 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0A1329] dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="services-tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0A1329] dark:bg-[#3B5BDB] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </FadeUp>

        <div className="pt-5">
          <AnimatePresence mode="wait">
            {activeTab === 'visas' && (
              <motion.div
                key="visas"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
              >
                <p className="text-[14.5px] leading-[1.6] text-slate-600 dark:text-slate-300 max-w-2xl mb-4">
                  {content.services.visasIntro}
                </p>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
                  <div className="flex flex-wrap gap-2">
                    {categoryKeys.map((cat) => {
                      const active = visaCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setVisaCategory(active ? 'all' : cat)}
                          aria-pressed={active}
                          className={`relative px-3.5 py-1.5 rounded-full text-[12.5px] font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#2B46B0] dark:border-[#3B5BDB] bg-[#2B46B0] dark:bg-[#3B5BDB] text-white shadow-xs'
                              : 'border-slate-200 dark:border-white/12 bg-[#F6F8FC] dark:bg-[#10192D] text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/25 hover:text-[#0A1329] dark:hover:text-white'
                          }`}
                        >
                          {content.services.visaFilters[cat]}
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative w-full md:w-80">
                    <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={content.services.searchPlaceholder}
                      className="w-full pl-9 pr-9 py-2.5 text-[13.5px] rounded-xl border border-slate-200 dark:border-white/12 bg-[#F6F8FC] dark:bg-[#10192D] text-[#0A1329] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:bg-white dark:focus:bg-[#15203A] focus:border-[#2B46B0] dark:focus:border-[#6D8BFF] focus:ring-3 focus:ring-[#2B46B0]/10 dark:focus:ring-[#5E7EFF]/20 transition-all"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label={content.services.resetSearch}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#0A1329] dark:hover:text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {filteredVisas.length === 0 ? (
                  <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-[#F6F8FC] dark:bg-[#10192D] p-10 text-center">
                    <p className="text-[15px] text-slate-600 dark:text-slate-300">
                      {content.services.emptySearch}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setVisaCategory('all');
                        setSearchQuery('');
                      }}
                      className="mt-4 px-5 py-2 rounded-full text-[13px] font-semibold border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0B1222] text-[#0A1329] dark:text-white hover:border-[#2B46B0] dark:hover:border-[#6D8BFF] transition-colors cursor-pointer"
                    >
                      {content.services.resetSearch}
                    </button>
                  </div>
                ) : (
                  <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    <AnimatePresence>
                      {filteredVisas.map((visa) => (
                        <motion.article
                          layout
                          key={visa.id}
                          initial={{ opacity: 0, scale: 0.97 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                          whileHover={{ y: -3 }}
                          className="rounded-2xl border border-slate-200/85 dark:border-white/10 bg-white dark:bg-[#10192D] p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-xs hover:shadow-xl hover:shadow-[#2B46B0]/8 dark:hover:shadow-black/40 hover:border-[#2B46B0]/35 dark:hover:border-[#6D8BFF]/40 transition-all group"
                        >
                          <div>
                            <span className="inline-flex items-center rounded-full bg-[#EEF2FF] dark:bg-[#2B46B0]/25 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#2B46B0] dark:text-[#9EB2FF]">
                              {content.services.visaFilters[visa.category]}
                            </span>
                            <h3 className="mt-2 font-display text-[17px] font-bold leading-snug text-[#0A1329] dark:text-white">
                              {visa.title}
                            </h3>
                            <p className="mt-1.5 text-[13px] leading-[1.55] text-slate-600 dark:text-slate-300">
                              {visa.summary}
                            </p>
                          </div>
                          <div className="pt-2 border-t border-slate-100 dark:border-white/10">
                            <button
                              type="button"
                              onClick={() => onSelectService(visa.title)}
                              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#2B46B0] dark:text-[#9EB2FF] hover:text-[#1E358F] dark:hover:text-white transition-colors cursor-pointer"
                            >
                              <span>{content.services.discussRoute}</span>
                              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                            </button>
                          </div>
                        </motion.article>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                )}
              </motion.div>
            )}

            {activeTab === 'immigration' &&
              renderPillarGrid(content.services.immigrationIntro, content.services.immigrationPillars)}

            {activeTab === 'relocation' &&
              renderPillarGrid(content.services.relocationIntro, content.services.relocationPillars)}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
