import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Search } from 'lucide-react';
import { COUNTRY_DIAL_CODES, CountryDialCode } from '../data/countries';
import { Language } from '../data/content';

interface PhoneInputProps {
  id: string;
  language: Language;
  value: string;
  countryIso: string;
  onChangeValue: (val: string) => void;
  onChangeCountry: (country: CountryDialCode) => void;
  labels: {
    selectCountry: string;
    searchCountry: string;
    noResults: string;
  };
}

export const PhoneInput: React.FC<PhoneInputProps> = ({
  id,
  language,
  value,
  countryIso,
  onChangeValue,
  onChangeCountry,
  labels,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const displayNames = useMemo(() => {
    try {
      return new Intl.DisplayNames([language], { type: 'region' });
    } catch {
      return null;
    }
  }, [language]);

  const getCountryName = (country: CountryDialCode): string => {
    if (language === 'ru') return country.nameRu;
    if (language === 'en') return country.nameEn;
    try {
      return displayNames?.of(country.iso) ?? country.nameEn;
    } catch {
      return country.nameEn;
    }
  };

  const selectedCountry = useMemo(
    () => COUNTRY_DIAL_CODES.find((c) => c.iso === countryIso) ?? COUNTRY_DIAL_CODES[0],
    [countryIso],
  );

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRY_DIAL_CODES;
    return COUNTRY_DIAL_CODES.filter((country) => {
      const localized = getCountryName(country).toLowerCase();
      return (
        localized.includes(q) ||
        country.nameEn.toLowerCase().includes(q) ||
        country.nameRu.toLowerCase().includes(q) ||
        country.dialCode.includes(q) ||
        country.iso.toLowerCase().includes(q)
      );
    });
  }, [query, language, displayNames]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => searchRef.current?.focus(), 20);

    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative">
      <div className="flex items-stretch rounded-xl overflow-hidden border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0A1120] focus-within:border-[#2B46B0] dark:focus-within:border-[#6D8BFF] focus-within:ring-3 focus-within:ring-[#2B46B0]/10 dark:focus-within:ring-[#5E7EFF]/20 transition-all">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={labels.selectCountry}
          aria-expanded={open}
          className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm text-[#0A1329] dark:text-slate-100 border-r border-slate-200 dark:border-white/12 bg-[#F6F8FC] dark:bg-[#10192D] hover:bg-[#EEF2FF] dark:hover:bg-[#18243E] transition-colors shrink-0 cursor-pointer"
        >
          <span className="text-[11px] font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
            {selectedCountry.iso}
          </span>
          <span className="font-medium tabular-nums">{selectedCountry.dialCode}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-500 dark:text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
          />
        </button>

        <input
          id={id}
          type="tel"
          inputMode="tel"
          value={value}
          onChange={(e) => onChangeValue(e.target.value)}
          placeholder={selectedCountry.placeholder}
          className="w-full px-3.5 py-2.5 text-sm text-[#0A1329] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 bg-transparent focus:outline-none tabular-nums"
        />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="absolute left-0 right-0 z-40 mt-1.5 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/15 bg-white dark:bg-[#10192D] shadow-xl shadow-slate-900/10 dark:shadow-black/50"
          >
            <div className="flex items-center gap-2 px-3 py-2.5 border-b border-slate-100 dark:border-white/10 bg-[#F6F8FC] dark:bg-[#0B1222]">
              <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={labels.searchCountry}
                className="w-full text-xs text-[#0A1329] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 bg-transparent focus:outline-none"
              />
            </div>
            <ul className="max-h-56 overflow-y-auto divide-y divide-slate-100 dark:divide-white/8" role="listbox">
              {filteredCountries.length === 0 ? (
                <li className="px-3.5 py-3 text-xs text-slate-500 dark:text-slate-400">{labels.noResults}</li>
              ) : (
                filteredCountries.map((country) => {
                  const isSelected = country.iso === selectedCountry.iso;
                  const label = getCountryName(country);
                  return (
                    <li key={`${country.iso}-${country.dialCode}`}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          onChangeCountry(country);
                          setOpen(false);
                          setQuery('');
                        }}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#EEF2FF] dark:bg-[#2B46B0]/30 text-[#2B46B0] dark:text-[#9EB2FF] font-semibold'
                            : 'text-[#0A1329] dark:text-slate-200 hover:bg-[#F6F8FC] dark:hover:bg-white/6'
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span className="w-6 text-[10px] font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase shrink-0">
                            {country.iso}
                          </span>
                          <span className="truncate">{label}</span>
                        </span>
                        <span className="tabular-nums text-slate-500 dark:text-slate-400 ml-2 shrink-0">
                          {country.dialCode}
                        </span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
