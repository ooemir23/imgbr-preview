import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, CheckCircle2, Copy, Mail } from 'lucide-react';
import { CountryDialCode } from '../data/countries';
import { Language, SiteContent, SUPPORTED_LANGUAGES } from '../data/content';
import { FadeUp } from './MotionPrimitives';
import { PhoneInput } from './PhoneInput';
import { TelegramIcon } from './TelegramIcon';

interface ConsultationSectionProps {
  language: Language;
  content: SiteContent;
}

function defaultCountryFor(language: Language): string {
  return SUPPORTED_LANGUAGES.find((item) => item.code === language)?.defaultCountryIso ?? 'GB';
}

export const ConsultationSection: React.FC<ConsultationSectionProps> = ({ language, content }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [countryIso, setCountryIso] = useState(defaultCountryFor(language));
  const [interest, setInterest] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCountryIso(defaultCountryFor(language));
  }, [language]);

  const serviceOptions = [
    ...content.services.visas.map((v) => v.title),
    ...content.services.immigrationPillars.map((p) => p.title),
    ...content.services.relocationPillars.map((p) => p.title),
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.brand.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard permission denied
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError(content.consultationSection.form.requiredError);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(content.consultationSection.form.emailError);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section id="contacts" className="border-b border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#060B17] py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <FadeUp className="rounded-[28px] bg-[#0A1329] dark:bg-[#0D162B] dark:border dark:border-white/10 p-5 sm:p-7 lg:p-9 shadow-2xl shadow-[#0A1329]/15 dark:shadow-black/50">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
            <div className="lg:col-span-5 text-white">
              <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9EB2FF] mb-3">
                {content.consultationSection.eyebrow}
              </span>

              <h2 className="font-display text-[28px] sm:text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                {content.consultationSection.title}
              </h2>

              <p className="mt-3 text-[14.5px] leading-[1.6] text-slate-300">
                {content.consultationSection.subtitle}
              </p>

              <div className="mt-6 border-t border-white/12 pt-5 space-y-4">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    {content.consultationSection.emailLabel}
                  </div>
                  <div className="mt-2 flex items-center gap-3 flex-wrap">
                    <a
                      href={`mailto:${content.brand.email}`}
                      className="inline-flex items-center gap-2 text-[16px] font-semibold text-white hover:text-[#9EB2FF] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#9EB2FF]" />
                      <span>{content.brand.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-medium border border-white/18 bg-white/8 text-slate-200 hover:bg-white/15 transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
                      <span>
                        {copied
                          ? content.consultationSection.copiedEmail
                          : content.consultationSection.copyEmail}
                      </span>
                    </button>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    {content.consultationSection.telegramLabel}
                  </div>
                  <div className="mt-2">
                    <a
                      href={content.brand.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/18 bg-white/8 text-[13.5px] font-medium text-white hover:bg-white/15 transition-colors"
                    >
                      <TelegramIcon className="w-4 h-4 text-[#229ED9]" />
                      <span>
                        {content.consultationSection.telegramCta} ({content.brand.telegramHandle})
                      </span>
                    </a>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/12">
                  <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#9EB2FF]">
                    {content.consultationSection.expectTitle}
                  </div>
                  <ul className="mt-3.5 space-y-2.5">
                    {content.consultationSection.expectItems.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-[14px] text-slate-300">
                        <span className="font-display text-[#9EB2FF] font-bold tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white dark:bg-[#121D36] dark:border dark:border-white/10 p-5 sm:p-6 shadow-xl">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 text-center max-w-md mx-auto"
                  >
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#EEF2FF] dark:bg-[#2B46B0]/30 text-[#2B46B0] dark:text-[#9EB2FF]">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="mt-4 font-display text-[24px] font-bold text-[#0A1329] dark:text-white">
                      {content.consultationSection.form.successTitle}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[1.65] text-slate-600 dark:text-slate-300">
                      {content.consultationSection.form.successBody}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setPhone('');
                        setInterest('');
                        setNotes('');
                      }}
                      className="mt-6 px-5 py-2.5 rounded-full border border-slate-200 dark:border-white/15 text-[13.5px] font-semibold text-[#0A1329] dark:text-white hover:border-[#2B46B0] dark:hover:border-[#6D8BFF] hover:text-[#2B46B0] dark:hover:text-[#9EB2FF] transition-colors cursor-pointer"
                    >
                      {content.consultationSection.form.sendAnother}
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="inline-name"
                          className="block text-[12px] font-semibold text-[#0A1329] dark:text-slate-200 mb-1.5"
                        >
                          {content.consultationSection.form.nameLabel} *
                        </label>
                        <input
                          id="inline-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={content.consultationSection.form.namePlaceholder}
                          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0A1120] text-[#0A1329] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#2B46B0] dark:focus:border-[#6D8BFF] focus:ring-3 focus:ring-[#2B46B0]/10 dark:focus:ring-[#5E7EFF]/20 transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inline-email"
                          className="block text-[12px] font-semibold text-[#0A1329] dark:text-slate-200 mb-1.5"
                        >
                          {content.consultationSection.form.emailLabel} *
                        </label>
                        <input
                          id="inline-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={content.consultationSection.form.emailPlaceholder}
                          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0A1120] text-[#0A1329] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#2B46B0] dark:focus:border-[#6D8BFF] focus:ring-3 focus:ring-[#2B46B0]/10 dark:focus:ring-[#5E7EFF]/20 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="inline-phone"
                          className="block text-[12px] font-semibold text-[#0A1329] dark:text-slate-200 mb-1.5"
                        >
                          {content.consultationSection.form.phoneLabel} *
                        </label>
                        <PhoneInput
                          id="inline-phone"
                          language={language}
                          value={phone}
                          countryIso={countryIso}
                          onChangeValue={setPhone}
                          onChangeCountry={(country: CountryDialCode) => setCountryIso(country.iso)}
                          labels={content.phoneInput}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inline-interest"
                          className="block text-[12px] font-semibold text-[#0A1329] dark:text-slate-200 mb-1.5"
                        >
                          {content.consultationSection.form.interestLabel}
                        </label>
                        <select
                          id="inline-interest"
                          value={interest}
                          onChange={(e) => setInterest(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0A1120] text-[#0A1329] dark:text-white focus:outline-none focus:border-[#2B46B0] dark:focus:border-[#6D8BFF] focus:ring-3 focus:ring-[#2B46B0]/10 dark:focus:ring-[#5E7EFF]/20 transition-all"
                        >
                          <option value="">{content.consultationSection.form.interestPlaceholder}</option>
                          {serviceOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inline-notes"
                        className="block text-[12px] font-semibold text-[#0A1329] dark:text-slate-200 mb-1.5"
                      >
                        {content.consultationSection.form.notesLabel}
                      </label>
                      <textarea
                        id="inline-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={content.consultationSection.form.notesPlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0A1120] text-[#0A1329] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#2B46B0] dark:focus:border-[#6D8BFF] focus:ring-3 focus:ring-[#2B46B0]/10 dark:focus:ring-[#5E7EFF]/20 transition-all resize-y"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-[13px] text-red-600 dark:text-red-400 font-medium">
                        {error}
                      </p>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#2B46B0] dark:bg-[#3B5BDB] text-white text-[14px] font-semibold hover:bg-[#1E358F] dark:hover:bg-[#4C6EF5] shadow-sm shadow-[#2B46B0]/25 transition-colors cursor-pointer group"
                      >
                        <span>{content.consultationSection.form.submitButton}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </motion.button>
                      <span className="text-[12px] text-slate-500 dark:text-slate-400">{content.brand.email}</span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};
