import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { CountryDialCode } from '../data/countries';
import { Language, SiteContent, SUPPORTED_LANGUAGES } from '../data/content';
import { EASE_OUT_EXPO } from './MotionPrimitives';
import { PhoneInput } from './PhoneInput';
import { submitLead } from '../data/submitLead';

interface ConsultationModalProps {
  open: boolean;
  language: Language;
  content: SiteContent;
  initialEmail?: string;
  initialService?: string;
  onClose: () => void;
}

function defaultCountryFor(language: Language): string {
  return SUPPORTED_LANGUAGES.find((item) => item.code === language)?.defaultCountryIso ?? 'GB';
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  open,
  language,
  content,
  initialEmail = '',
  initialService = '',
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState(initialEmail);
  const [phone, setPhone] = useState('');
  const [countryIso, setCountryIso] = useState(defaultCountryFor(language));
  const [service, setService] = useState(initialService);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (open) {
      setEmail(initialEmail);
      setService(initialService);
      setCountryIso(defaultCountryFor(language));
      setError('');
      setSubmitted(false);
    }
  }, [open, initialEmail, initialService, language]);

  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onEsc);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onEsc);
    };
  }, [open, onClose]);

  const serviceOptions = [
    ...content.services.visas.map((v) => v.title),
    ...content.services.immigrationPillars.map((p) => p.title),
    ...content.services.relocationPillars.map((p) => p.title),
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError(content.consultationSection.form.requiredError);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(content.consultationSection.form.emailError);
      return;
    }
    setError('');
    setSending(true);
    const ok = await submitLead({ name, email, phone, countryIso, service, source: 'Consultation popup' });
    setSending(false);
    if (ok) setSubmitted(true);
    else setError(content.consultationSection.form.sendError);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultation-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-[#0A1329]/60 dark:bg-black/75 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-white dark:bg-[#10192D] border border-slate-200 dark:border-white/12 shadow-2xl max-h-[92vh] overflow-y-auto p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100 dark:border-white/10">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#EEF2FF] dark:bg-[#2B46B0]/30 px-3 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#2B46B0] dark:text-[#9EB2FF]">
                  {content.consultationModal.eyebrow}
                </span>
                <h2
                  id="consultation-modal-title"
                  className="mt-2 font-display text-[26px] leading-tight font-bold text-[#0A1329] dark:text-white"
                >
                  {content.consultationModal.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={content.consultationModal.closeLabel}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0A1329] dark:bg-white/12 text-white hover:bg-[#2B46B0] dark:hover:bg-[#3B5BDB] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#EEF2FF] dark:bg-[#2B46B0]/30 text-[#2B46B0] dark:text-[#9EB2FF]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="mt-4 font-display text-[22px] font-bold text-[#0A1329] dark:text-white">
                  {content.consultationSection.form.successTitle}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-slate-600 dark:text-slate-300">
                  {content.consultationSection.form.successBody}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 px-6 py-2.5 rounded-full bg-[#0A1329] dark:bg-[#3B5BDB] text-white text-[13.5px] font-semibold hover:bg-[#2B46B0] dark:hover:bg-[#4C6EF5] transition-colors cursor-pointer"
                >
                  {content.reviewModal.doneButton}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <p className="text-[14px] leading-[1.6] text-slate-600 dark:text-slate-300">
                  {content.consultationModal.subtitle}
                </p>

                {service && (
                  <div className="rounded-xl px-3.5 py-2.5 border border-[#2B46B0]/25 dark:border-[#6D8BFF]/35 bg-[#EEF2FF]/60 dark:bg-[#2B46B0]/20 text-[13px] text-[#0A1329] dark:text-slate-200">
                    <span className="text-slate-500 dark:text-slate-400 mr-1.5">
                      {content.consultationModal.selectedRoutePrefix}
                    </span>
                    <span className="font-semibold text-[#2B46B0] dark:text-[#9EB2FF]">{service}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-[12px] font-semibold text-[#0A1329] dark:text-slate-200 mb-1.5"
                  >
                    {content.consultationSection.form.nameLabel} *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={content.consultationSection.form.namePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0A1120] text-[#0A1329] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#2B46B0] dark:focus:border-[#6D8BFF] focus:ring-3 focus:ring-[#2B46B0]/10 dark:focus:ring-[#5E7EFF]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-[12px] font-semibold text-[#0A1329] dark:text-slate-200 mb-1.5"
                  >
                    {content.consultationSection.form.emailLabel} *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={content.consultationSection.form.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0A1120] text-[#0A1329] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#2B46B0] dark:focus:border-[#6D8BFF] focus:ring-3 focus:ring-[#2B46B0]/10 dark:focus:ring-[#5E7EFF]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-[12px] font-semibold text-[#0A1329] dark:text-slate-200 mb-1.5"
                  >
                    {content.consultationSection.form.phoneLabel} *
                  </label>
                  <PhoneInput
                    id="modal-phone"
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
                    htmlFor="modal-service"
                    className="block text-[12px] font-semibold text-[#0A1329] dark:text-slate-200 mb-1.5"
                  >
                    {content.consultationSection.form.interestLabel}
                  </label>
                  <select
                    id="modal-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0A1120] text-[#0A1329] dark:text-white focus:outline-none focus:border-[#2B46B0] dark:focus:border-[#6D8BFF] focus:ring-3 focus:ring-[#2B46B0]/10 dark:focus:ring-[#5E7EFF]/20"
                  >
                    <option value="">{content.consultationSection.form.interestPlaceholder}</option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <p role="alert" className="text-[13px] text-red-600 dark:text-red-400 font-medium">
                    {error}
                  </p>
                )}

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={sending}
                  aria-busy={sending}
                  className="disabled:opacity-60 disabled:cursor-wait w-full py-3 rounded-full bg-[#2B46B0] dark:bg-[#3B5BDB] text-white text-[14px] font-semibold hover:bg-[#1E358F] dark:hover:bg-[#4C6EF5] shadow-sm shadow-[#2B46B0]/20 transition-colors cursor-pointer"
                >
                  {content.consultationModal.submitButton}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
