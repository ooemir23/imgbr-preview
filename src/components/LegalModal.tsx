import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { SiteContent } from '../data/content';
import { EASE_OUT_EXPO } from './MotionPrimitives';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  content: SiteContent;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ docType, content, onClose }) => {
  useEffect(() => {
    if (!docType) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onEsc);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onEsc);
    };
  }, [docType, onClose]);

  const isPrivacy = docType === 'privacy';
  const title = isPrivacy ? content.legal.privacyTitle : content.legal.termsTitle;
  const sections = isPrivacy ? content.legal.privacySections : content.legal.termsSections;

  return (
    <AnimatePresence>
      {docType && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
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
            className="relative z-10 w-full max-w-lg rounded-3xl bg-white dark:bg-[#10192D] border border-slate-200 dark:border-white/12 shadow-2xl max-h-[85vh] overflow-y-auto p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-white/10">
              <h2 id="legal-modal-title" className="font-display text-[24px] font-bold text-[#0A1329] dark:text-white">
                {title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={content.legal.closeLabel}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0A1329] dark:bg-white/12 text-white hover:bg-[#2B46B0] dark:hover:bg-[#3B5BDB] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="text-[14px] font-semibold text-[#0A1329] dark:text-white">{section.heading}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.65] text-slate-600 dark:text-slate-300">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
