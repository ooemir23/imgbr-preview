import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Star, X } from 'lucide-react';
import { SiteContent } from '../data/content';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface ReviewModalProps {
  open: boolean;
  content: SiteContent;
  onClose: () => void;
  onSubmitted: () => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ open, content, onClose, onSubmitted }) => {
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [visa, setVisa] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setRating(5);
      setHoveredRating(0);
      setName('');
      setEmail('');
      setVisa('');
      setReviewText('');
      setError('');
      setSubmitted(false);
    }
  }, [open]);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating < 1 || !name.trim() || !email.trim() || !reviewText.trim()) {
      setError(content.reviewModal.requiredError);
      return;
    }
    setError('');
    setSubmitted(true);
    onSubmitted();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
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
                  {content.reviewModal.eyebrow}
                </span>
                <h2
                  id="review-modal-title"
                  className="mt-2 font-display text-[26px] leading-tight font-bold text-[#0A1329] dark:text-white"
                >
                  {content.reviewModal.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={content.reviewModal.closeLabel}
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
                  {content.reviewModal.successTitle}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-slate-600 dark:text-slate-300">
                  {content.reviewModal.successBody}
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
                  {content.reviewModal.subtitle}
                </p>

                <div>
                  <span className="block text-[12px] font-semibold text-[#0A1329] dark:text-slate-200 mb-2">
                    {content.reviewModal.ratingLabel}
                  </span>
                  <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-white/12 bg-[#F6F8FC] dark:bg-[#0A1120] px-4 py-3">
                    <span className="text-[11.5px] text-slate-500 dark:text-slate-400">
                      {content.reviewModal.ratingScale[0]}
                    </span>
                    <div
                      className="flex items-center gap-1.5"
                      role="radiogroup"
                      aria-label={content.reviewModal.ratingLabel}
                    >
                      {[1, 2, 3, 4, 5].map((star) => {
                        const active = star <= (hoveredRating || rating);
                        return (
                          <motion.button
                            key={star}
                            type="button"
                            role="radio"
                            aria-checked={rating === star}
                            aria-label={`${star} / 5`}
                            whileHover={{ scale: 1.18 }}
                            whileTap={{ scale: 0.9 }}
                            onMouseEnter={() => setHoveredRating(star)}
                            onMouseLeave={() => setHoveredRating(0)}
                            onClick={() => setRating(star)}
                            className="p-1 cursor-pointer"
                          >
                            <Star
                              className={`w-5 h-5 transition-colors ${
                                active
                                  ? 'fill-[#2B46B0] text-[#2B46B0] dark:fill-[#6D8BFF] dark:text-[#6D8BFF]'
                                  : 'text-slate-300 dark:text-slate-600'
                              }`}
                            />
                          </motion.button>
                        );
                      })}
                    </div>
                    <span className="text-[11.5px] text-slate-500 dark:text-slate-400">
                      {content.reviewModal.ratingScale[1]}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="review-name"
                      className="block text-[12px] font-semibold text-[#0A1329] dark:text-slate-200 mb-1.5"
                    >
                      {content.reviewModal.nameLabel} *
                    </label>
                    <input
                      id="review-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={content.reviewModal.namePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0A1120] text-[#0A1329] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#2B46B0] dark:focus:border-[#6D8BFF] focus:ring-3 focus:ring-[#2B46B0]/10 dark:focus:ring-[#5E7EFF]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="review-email"
                      className="block text-[12px] font-semibold text-[#0A1329] dark:text-slate-200 mb-1.5"
                    >
                      {content.reviewModal.emailLabel} *
                    </label>
                    <input
                      id="review-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={content.reviewModal.emailPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0A1120] text-[#0A1329] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#2B46B0] dark:focus:border-[#6D8BFF] focus:ring-3 focus:ring-[#2B46B0]/10 dark:focus:ring-[#5E7EFF]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-visa"
                    className="block text-[12px] font-semibold text-[#0A1329] dark:text-slate-200 mb-1.5"
                  >
                    {content.reviewModal.visaLabel}
                  </label>
                  <input
                    id="review-visa"
                    type="text"
                    value={visa}
                    onChange={(e) => setVisa(e.target.value)}
                    placeholder={content.reviewModal.visaPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0A1120] text-[#0A1329] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#2B46B0] dark:focus:border-[#6D8BFF] focus:ring-3 focus:ring-[#2B46B0]/10 dark:focus:ring-[#5E7EFF]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-body"
                    className="block text-[12px] font-semibold text-[#0A1329] dark:text-slate-200 mb-1.5"
                  >
                    {content.reviewModal.reviewLabel} *
                  </label>
                  <textarea
                    id="review-body"
                    rows={4}
                    required
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder={content.reviewModal.reviewPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0A1120] text-[#0A1329] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#2B46B0] dark:focus:border-[#6D8BFF] focus:ring-3 focus:ring-[#2B46B0]/10 dark:focus:ring-[#5E7EFF]/20 resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-[13px] text-red-600 dark:text-red-400 font-medium">
                    {error}
                  </p>
                )}

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#2B46B0] dark:bg-[#3B5BDB] text-white text-[14px] font-semibold hover:bg-[#1E358F] dark:hover:bg-[#4C6EF5] shadow-sm shadow-[#2B46B0]/20 transition-colors cursor-pointer"
                >
                  {content.reviewModal.submitButton}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
