import React from 'react';
import { motion } from 'framer-motion';

interface UkRelocationIllustrationProps {
  alt: string;
}

export const UkRelocationIllustration: React.FC<UkRelocationIllustrationProps> = ({ alt }) => {
  return (
    <div className="relative w-full aspect-[4/3] lg:max-h-[380px] overflow-hidden bg-gradient-to-b from-[#EFF4FE] via-[#F7FAFF] to-[#E1EBFA] dark:from-[#0E1832] dark:via-[#121F3F] dark:to-[#182850]">
      <svg
        viewBox="0 0 640 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={alt}
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="skyTower" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2B46B0" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#2B46B0" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="dossierGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#132145" />
            <stop offset="100%" stopColor="#0A1329" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E6B95C" />
            <stop offset="100%" stopColor="#C9922F" />
          </linearGradient>
        </defs>

        {/* Subtle London Skyline Silhouette (Big Ben + London Eye) */}
        <g opacity="0.75">
          {/* London Eye wheel */}
          <circle cx="486" cy="142" r="56" stroke="url(#skyTower)" strokeWidth="2.5" />
          <circle cx="486" cy="142" r="44" stroke="url(#skyTower)" strokeWidth="1" strokeDasharray="4 6" />
          <path d="M460 198 L486 142 L512 198" stroke="url(#skyTower)" strokeWidth="2.5" />

          {/* Big Ben silhouette */}
          <path
            d="M112 220 L112 118 L122 92 L127 72 L132 92 L142 118 L142 220 Z"
            fill="url(#skyTower)"
          />
          <circle cx="127" cy="132" r="7" fill="#FFFFFF" fillOpacity="0.65" />

          {/* Soft Cloud Layers */}
          <path
            d="M0 320 Q90 270 185 300 Q265 255 360 295 Q460 245 555 288 Q610 265 640 285 L640 480 L0 480 Z"
            fill="#DCE6FB"
            className="dark:fill-[#1A2B54]"
            fillOpacity="0.55"
          />
          <path
            d="M0 365 Q120 330 230 355 Q340 320 450 352 Q560 325 640 350 L640 480 L0 480 Z"
            fill="#CBD9F8"
            className="dark:fill-[#1F3363]"
            fillOpacity="0.45"
          />
        </g>

        {/* Curved Dotted Route Lines linking Dossier to 3 Relocation Milestones */}
        <motion.path
          d="M238 190 C305 118, 355 102, 412 104"
          stroke="#2B46B0"
          className="dark:stroke-[#7A95FF]"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeDasharray="5 6"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
        />
        <motion.path
          d="M250 248 C320 244, 360 240, 412 240"
          stroke="#2B46B0"
          className="dark:stroke-[#7A95FF]"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeDasharray="5 6"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
        />
        <motion.path
          d="M238 308 C305 372, 355 376, 412 374"
          stroke="#2B46B0"
          className="dark:stroke-[#7A95FF]"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeDasharray="5 6"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 }}
        />

        {/* Upper Flight Arc + Origami Plane */}
        <path
          d="M168 128 C230 58, 325 42, 392 62"
          stroke="#0A1329"
          className="dark:stroke-slate-300"
          strokeOpacity="0.35"
          strokeWidth="1.6"
          strokeDasharray="4 6"
        />
        <g transform="translate(372, 42) rotate(12)">
          <motion.g
            animate={{ x: [0, 5, 0], y: [0, -3, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <polygon points="0,12 30,2 18,22" fill="#E6B95C" />
            <polygon points="0,12 30,2 14,15" fill="#F6E2B3" />
            <polygon points="14,15 18,22 21,13" fill="#B57E22" />
          </motion.g>
        </g>

        {/* Left Focal Point: Sleek UK Visa Dossier + Gold Seal */}
        <g transform="translate(68, 134)">
          <motion.g
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Soft drop shadow */}
            <ellipse cx="90" cy="222" rx="82" ry="12" fill="#0A1329" fillOpacity="0.14" />

            {/* Back document page */}
            <rect
              x="22"
              y="-14"
              width="142"
              height="196"
              rx="12"
              transform="rotate(5 90 90)"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />

            {/* Main Navy Dossier Cover */}
            <rect
              x="8"
              y="6"
              width="156"
              height="204"
              rx="14"
              transform="rotate(-4 86 108)"
              fill="url(#dossierGrad)"
            />
            {/* Subtle spine highlight */}
            <rect
              x="16"
              y="14"
              width="6"
              height="188"
              rx="3"
              transform="rotate(-4 86 108)"
              fill="#2B46B0"
              fillOpacity="0.5"
            />

            {/* Abstract Crest Emblem on Dossier */}
            <g transform="translate(86, 86) rotate(-4)">
              <circle cx="0" cy="0" r="28" stroke="#9EB2FF" strokeOpacity="0.45" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="19" stroke="#9EB2FF" strokeOpacity="0.7" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="10" fill="#2B46B0" />
              <line x1="-26" y1="46" x2="26" y2="46" stroke="#9EB2FF" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
              <line x1="-18" y1="56" x2="18" y2="56" stroke="#9EB2FF" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />
              {/* Mini Gold Globe Emblem */}
              <circle cx="0" cy="78" r="7" stroke="#E6B95C" strokeWidth="1.3" />
              <ellipse cx="0" cy="78" rx="3.2" ry="7" stroke="#E6B95C" strokeWidth="1" />
              <line x1="-7" y1="78" x2="7" y2="78" stroke="#E6B95C" strokeWidth="1" />
            </g>

            {/* Gold & Cobalt Approval Seal */}
            <g transform="translate(154, 174)">
              <motion.g
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Ribbon tails */}
                <polygon points="-12,18 -18,46 -6,38 2,46 0,18" fill="#2B46B0" />
                <polygon points="0,18 -2,46 6,38 18,46 12,18" fill="#1E358F" />
                {/* Seal outer badge */}
                <circle cx="0" cy="0" r="28" fill="url(#goldGrad)" />
                <circle cx="0" cy="0" r="22" fill="#2B46B0" />
                <circle cx="0" cy="0" r="18" fill="#E6B95C" />
                <path
                  d="M-7 0.5 L-2 5.5 L8 -5.5"
                  stroke="#0A1329"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.g>
            </g>
          </motion.g>
        </g>

        {/* Right Node 1: Property Rental & Buying (Georgian Door + Key) */}
        <motion.g
          whileHover={{ x: -4 }}
          transition={{ duration: 0.2 }}
          transform="translate(416, 62)"
        >
          <rect
            x="0"
            y="0"
            width="160"
            height="84"
            rx="18"
            fill="#FFFFFF"
            className="dark:fill-[#10192D]"
            stroke="#DCE4F5"
            strokeOpacity="0.9"
            strokeWidth="1.5"
          />
          {/* Door Icon */}
          <rect x="18" y="16" width="44" height="52" rx="6" fill="#EEF2FF" className="dark:fill-[#1B2B52]" />
          <path
            d="M28 62 V34 C28 27 33 23 40 23 C47 23 52 27 52 34 V62"
            fill="#2B46B0"
          />
          <circle cx="46" cy="46" r="2.2" fill="#E6B95C" />
          {/* Key & abstract bars */}
          <circle cx="88" cy="34" r="7" stroke="#C9922F" strokeWidth="2.2" />
          <path d="M95 34 H114 M108 34 V40 M113 34 V39" stroke="#C9922F" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="80" y="52" width="60" height="6" rx="3" fill="#CBD5E1" className="dark:fill-slate-600" />
          <rect x="80" y="63" width="42" height="5" rx="2.5" fill="#E2E8F0" className="dark:fill-slate-700" />
        </motion.g>

        {/* Right Node 2: UK Banking (Classical Pillars + Card) */}
        <motion.g
          whileHover={{ x: -4 }}
          transition={{ duration: 0.2 }}
          transform="translate(416, 198)"
        >
          <rect
            x="0"
            y="0"
            width="160"
            height="84"
            rx="18"
            fill="#FFFFFF"
            className="dark:fill-[#10192D]"
            stroke="#DCE4F5"
            strokeOpacity="0.9"
            strokeWidth="1.5"
          />
          <rect x="18" y="16" width="44" height="52" rx="6" fill="#EEF2FF" className="dark:fill-[#1B2B52]" />
          {/* Bank facade */}
          <polygon points="40,24 56,33 24,33" fill="#2B46B0" />
          <rect x="28" y="36" width="4" height="17" rx="1" fill="#2B46B0" />
          <rect x="38" y="36" width="4" height="17" rx="1" fill="#2B46B0" />
          <rect x="48" y="36" width="4" height="17" rx="1" fill="#2B46B0" />
          <rect x="24" y="55" width="32" height="4" rx="1.5" fill="#0A1329" className="dark:fill-slate-300" />
          {/* Card chip + abstract bars */}
          <rect x="80" y="22" width="34" height="22" rx="4" fill="#2B46B0" />
          <rect x="85" y="28" width="8" height="6" rx="1.5" fill="#E6B95C" />
          <rect x="80" y="52" width="62" height="6" rx="3" fill="#CBD5E1" className="dark:fill-slate-600" />
          <rect x="80" y="63" width="46" height="5" rx="2.5" fill="#E2E8F0" className="dark:fill-slate-700" />
        </motion.g>

        {/* Right Node 3: UK Education (University Arch / Graduation Cap) */}
        <motion.g
          whileHover={{ x: -4 }}
          transition={{ duration: 0.2 }}
          transform="translate(416, 332)"
        >
          <rect
            x="0"
            y="0"
            width="160"
            height="84"
            rx="18"
            fill="#FFFFFF"
            className="dark:fill-[#10192D]"
            stroke="#DCE4F5"
            strokeOpacity="0.9"
            strokeWidth="1.5"
          />
          <rect x="18" y="16" width="44" height="52" rx="6" fill="#EEF2FF" className="dark:fill-[#1B2B52]" />
          {/* Graduation cap */}
          <polygon points="40,26 57,34 40,42 23,34" fill="#0A1329" className="dark:fill-[#6D8BFF]" />
          <path d="M30 38 V48 C30 51 34 54 40 54 C46 54 50 51 50 48 V38" fill="#2B46B0" />
          <line x1="54" y1="35" x2="54" y2="50" stroke="#E6B95C" strokeWidth="2" strokeLinecap="round" />
          <circle cx="54" cy="52" r="2.2" fill="#E6B95C" />
          {/* Abstract bars */}
          <rect x="80" y="25" width="48" height="7" rx="3.5" fill="#2B46B0" fillOpacity="0.75" />
          <rect x="80" y="42" width="62" height="6" rx="3" fill="#CBD5E1" className="dark:fill-slate-600" />
          <rect x="80" y="54" width="44" height="5" rx="2.5" fill="#E2E8F0" className="dark:fill-slate-700" />
        </motion.g>
      </svg>
    </div>
  );
};
