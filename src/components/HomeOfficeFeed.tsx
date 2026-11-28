import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Landmark } from 'lucide-react';
import { Language, SiteContent } from '../data/content';
import { FadeUp } from './MotionPrimitives';

interface GovUkResult {
  title: string;
  description?: string;
  public_timestamp?: string;
  link: string;
}

interface HomeOfficeFeedProps {
  language: Language;
  content: SiteContent;
}

const UKVI_SEARCH_URL =
  'https://www.gov.uk/api/search.json?filter_organisations=uk-visas-and-immigration&order=-public_timestamp&count=4';

export const HomeOfficeFeed: React.FC<HomeOfficeFeedProps> = ({ language, content }) => {
  const [items, setItems] = useState<GovUkResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUpdates() {
      try {
        setLoading(true);
        setHasError(false);
        const res = await fetch(UKVI_SEARCH_URL, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as { results?: GovUkResult[] };
        if (Array.isArray(data.results) && data.results.length > 0) {
          setItems(data.results.slice(0, 4));
        } else {
          setHasError(true);
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setHasError(true);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchUpdates();
    return () => controller.abort();
  }, []);

  const formatDate = (iso?: string) => {
    if (!iso) return '';
    try {
      return new Intl.DateTimeFormat(language, { dateStyle: 'medium' }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  return (
    <section
      id="updates"
      className="border-b border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#060B17]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-white/10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF2FF] dark:bg-[#2B46B0]/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2B46B0] dark:text-[#9EB2FF] mb-2.5">
              <Landmark className="w-3.5 h-3.5" />
              <span>{content.homeOffice.eyebrow}</span>
            </span>
            <h2 className="font-display text-[26px] sm:text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0A1329] dark:text-white">
              {content.homeOffice.title}
            </h2>
            <p className="mt-1.5 text-[14.5px] leading-[1.6] text-slate-600 dark:text-slate-300">
              {content.homeOffice.subtitle}
            </p>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1 text-[11.5px] font-semibold text-emerald-700 dark:text-emerald-300 self-start md:self-auto shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
            <span>{content.homeOffice.liveBadge}</span>
          </span>
        </FadeUp>

        <div className="mt-6">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  aria-label={content.homeOffice.loadingText}
                  className="h-36 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-[#F6F8FC] dark:bg-[#10192D] animate-pulse p-4"
                />
              ))}
            </div>
          ) : hasError ? (
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-[#F6F8FC] dark:bg-[#10192D] p-5 text-[14px] text-slate-600 dark:text-slate-300">
              {content.homeOffice.errorFallbackText}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {items.map((item) => (
                <a
                  key={item.link}
                  href={`https://www.gov.uk${item.link}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-slate-200/85 dark:border-white/10 bg-[#F6F8FC]/65 dark:bg-[#10192D] p-4 flex flex-col justify-between gap-3 hover:bg-white dark:hover:bg-[#15203A] hover:border-[#2B46B0]/35 dark:hover:border-[#6D8BFF]/40 hover:shadow-md transition-all group"
                >
                  <div>
                    <div className="text-[11px] font-semibold text-[#2B46B0] dark:text-[#9EB2FF] tabular-nums">
                      {formatDate(item.public_timestamp)}
                    </div>
                    <h3 className="mt-1.5 font-display text-[14.5px] font-bold leading-snug text-[#0A1329] dark:text-white line-clamp-2 group-hover:text-[#2B46B0] dark:group-hover:text-[#9EB2FF] transition-colors">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-1.5 text-[12.5px] leading-[1.5] text-slate-600 dark:text-slate-400 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#2B46B0] dark:text-[#9EB2FF]">
                    <span>{content.homeOffice.viewOnGovUk}</span>
                    <ExternalLink className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center gap-2.5">
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400 mr-1">
            {content.homeOffice.quickLinksTitle}:
          </span>
          {content.homeOffice.quickLinks.map((qLink) => (
            <a
              key={qLink.href}
              href={qLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/12 bg-[#F6F8FC] dark:bg-[#10192D] px-3.5 py-1.5 text-[12.5px] font-medium text-[#0A1329] dark:text-slate-200 hover:border-[#2B46B0]/40 dark:hover:border-[#6D8BFF]/40 hover:text-[#2B46B0] dark:hover:text-[#9EB2FF] transition-colors"
            >
              <span>{qLink.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#2B46B0] dark:text-[#9EB2FF]" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
