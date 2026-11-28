import { LOCALE_EXTRA } from './localesExtra';

export type Language = 'en' | 'tr' | 'it' | 'fr' | 'ru';

export interface LanguageOption {
  code: Language;
  shortLabel: string;
  nativeName: string;
  defaultCountryIso: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English', defaultCountryIso: 'GB' },
  { code: 'tr', shortLabel: 'TR', nativeName: 'Türkçe', defaultCountryIso: 'TR' },
  { code: 'it', shortLabel: 'IT', nativeName: 'Italiano', defaultCountryIso: 'IT' },
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français', defaultCountryIso: 'FR' },
  { code: 'ru', shortLabel: 'RU', nativeName: 'Русский', defaultCountryIso: 'RU' },
];

export type VisaCategory = 'all' | 'work' | 'family' | 'study' | 'visit';

export interface VisaRoute {
  id: string;
  title: string;
  category: Exclude<VisaCategory, 'all'>;
  summary: string;
}

export interface PracticePillar {
  id: string;
  title: string;
  description: string;
  bullets: string[];
}

export interface TestimonialItem {
  id: string;
  author: string;
  visaType: string;
  quote: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    tagline: string;
    email: string;
    telegramUrl: string;
    telegramHandle: string;
  };
  nav: {
    about: string;
    services: string;
    process: string;
    testimonials: string;
    contact: string;
    consultationCta: string;
    openMenu: string;
    closeMenu: string;
    switchToDark: string;
    switchToLight: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    emailPlaceholder: string;
    ctaButton: string;
    directNote: string;
    imageAlt: string;
    scopeBar: string[];
    exploreRoutesCta: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    imageAlt: string;
    caption: string;
    highlights: string[];
  };
  process: {
    eyebrow: string;
    title: string;
    steps: ProcessStep[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      visas: string;
      immigration: string;
      relocation: string;
    };
    visaFilters: Record<VisaCategory, string>;
    searchPlaceholder: string;
    emptySearch: string;
    resetSearch: string;
    discussRoute: string;
    visasIntro: string;
    visas: VisaRoute[];
    immigrationIntro: string;
    immigrationPillars: PracticePillar[];
    relocationIntro: string;
    relocationPillars: PracticePillar[];
    requestSupport: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    leaveReviewCta: string;
    verifiedTag: string;
    pendingNotice: string;
    prevLabel: string;
    nextLabel: string;
    items: TestimonialItem[];
  };
  consultationSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    telegramLabel: string;
    telegramCta: string;
    expectTitle: string;
    expectItems: string[];
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      interestLabel: string;
      interestPlaceholder: string;
      notesLabel: string;
      notesPlaceholder: string;
      submitButton: string;
      requiredError: string;
      emailError: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
    };
  };
  consultationModal: {
    eyebrow: string;
    title: string;
    subtitle: string;
    selectedRoutePrefix: string;
    closeLabel: string;
    submitButton: string;
  };
  reviewModal: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ratingLabel: string;
    ratingScale: [string, string];
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    visaLabel: string;
    visaPlaceholder: string;
    reviewLabel: string;
    reviewPlaceholder: string;
    submitButton: string;
    closeLabel: string;
    requiredError: string;
    successTitle: string;
    successBody: string;
    doneButton: string;
  };
  homeOffice: {
    eyebrow: string;
    title: string;
    subtitle: string;
    liveBadge: string;
    loadingText: string;
    errorFallbackText: string;
    viewOnGovUk: string;
    quickLinksTitle: string;
    quickLinks: { label: string; href: string }[];
  };
  legal: {
    privacyLabel: string;
    termsLabel: string;
    closeLabel: string;
    privacyTitle: string;
    privacySections: { heading: string; body: string }[];
    termsTitle: string;
    termsSections: { heading: string; body: string }[];
  };
  footer: {
    description: string;
    navigationTitle: string;
    contactTitle: string;
    copyright: string;
    backToTop: string;
  };
  phoneInput: {
    selectCountry: string;
    searchCountry: string;
    noResults: string;
  };
}

export const SITE_CONTENT: Record<Language, SiteContent> = {
  en: {
    meta: {
      title: 'ImmiGreatBritain — UK Visas, Immigration & Relocation Advisory',
      description:
        'Comprehensive UK visa, immigration, and relocation support. Personalised strategy from initial application to settlement and British citizenship.',
    },
    brand: {
      name: 'ImmiGreatBritain',
      tagline: 'UK Visas · Immigration · Relocation',
      email: 'info@imgbr.co.uk',
      telegramUrl: 'https://t.me/immigreatbritain',
      telegramHandle: '@immigreatbritain',
    },
    nav: {
      about: 'About',
      services: 'Services',
      process: 'Process',
      testimonials: 'Testimonials',
      contact: 'Contact',
      consultationCta: 'Consultation',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchToDark: 'Switch to dark mode',
      switchToLight: 'Switch to light mode',
    },
    hero: {
      eyebrow: 'United Kingdom · Advisory & Relocation',
      title: 'Visas and immigration to the UK',
      subtitle:
        'Comprehensive legal support at all stages of immigration to the UK — from obtaining and extending visas to applying for permanent residence and citizenship.',
      emailPlaceholder: 'name@example.com',
      ctaButton: 'Request Consultation',
      directNote: 'Direct enquiries via info@imgbr.co.uk or Telegram.',
      imageAlt: 'Editorial illustration of a UK passport, approval seal, flight route, and London skyline',
      scopeBar: ['Visas', 'Immigration', 'Relocation'],
      exploreRoutesCta: 'Explore UK visa routes',
    },
    about: {
      eyebrow: 'The Practice',
      title: 'About us',
      paragraphs: [
        'We are a UK-based firm meeting all your immigration and relocation needs. We collaborate with you to develop a personalised immigration strategy tailored to your plans.',
        'Our attentive specialists handle the preparation and submission of immigration applications from start to finish. Additionally, we offer post-application support to ensure a seamless relocation to the UK, including accommodation and education consulting.',
        'Our clients trust us to deliver a smooth process that helps you achieve your goals and make your relocation a success.',
      ],
      imageAlt: 'Editorial illustration of UK immigration dossier connected to housing, banking, and education',
      caption: 'Tailored legal strategy paired with practical settlement support in the United Kingdom.',
      highlights: ['Personalised Strategy', 'End-to-End Applications', 'UK Relocation Support'],
    },
    process: {
      eyebrow: 'How We Work',
      title: 'Structured clarity at every stage',
      steps: [
        {
          number: '01',
          title: 'Consultation & Strategy',
          description:
            'We assess your circumstances, timeline, and eligibility to design a personalised UK immigration pathway.',
        },
        {
          number: '02',
          title: 'Document Preparation',
          description:
            'Thorough drafting, organisation, and verification of every supporting document before submission.',
        },
        {
          number: '03',
          title: 'Submission & Representation',
          description:
            'End-to-end management of your visa, Sponsor Licence, Indefinite Leave to Remain, or citizenship filing.',
        },
        {
          number: '04',
          title: 'Arrival & UK Settlement',
          description:
            'Practical relocation support covering property search, UK bank account opening, and school or university placement.',
        },
      ],
    },
    services: {
      eyebrow: 'Our Services',
      title: 'Legal precision across visas, settlement & relocation',
      subtitle:
        'Explore individual visa routes, corporate sponsor compliance, or practical post-arrival assistance.',
      tabs: {
        visas: 'UK Visas',
        immigration: 'Immigration & Settlement',
        relocation: 'Additional Relocation',
      },
      visaFilters: {
        all: 'All routes',
        work: 'Work & Business',
        family: 'Family & Ancestry',
        study: 'Study & Youth',
        visit: 'Visit & Returning',
      },
      searchPlaceholder: 'Search visas (e.g. Skilled, Partner)…',
      emptySearch: 'No visa routes match your filter.',
      resetSearch: 'Reset filters',
      discussRoute: 'Discuss this route',
      visasIntro:
        'We offer comprehensive support with preparing visa applications for different purposes. Our team of professionals provides everything required to obtain your visa and move to the UK.',
      visas: [
        {
          id: 'skilled-worker',
          title: 'Skilled Worker Visa',
          category: 'work',
          summary: 'Employer-sponsored UK work route for eligible skilled roles with a licensed sponsor.',
        },
        {
          id: 'global-talent',
          title: 'Global Talent Visa',
          category: 'work',
          summary: 'For leaders and emerging talents across academia, research, arts, culture, and digital technology.',
        },
        {
          id: 'innovator-founder',
          title: 'Innovator Founder Visa',
          category: 'work',
          summary: 'For entrepreneurs establishing an innovative, viable, and scalable business in the UK.',
        },
        {
          id: 'government-authorised-exchange',
          title: 'Government Authorised Exchange (Temporary Work)',
          category: 'work',
          summary: 'Short-term approved exchange schemes for work experience, training, research, or fellowships.',
        },
        {
          id: 'overseas-domestic-worker',
          title: 'Overseas Domestic Worker Visa',
          category: 'work',
          summary: 'Support for eligible private household staff accompanying employers on UK visits.',
        },
        {
          id: 'investor-extensions',
          title: 'Tier 1 (Investor) Extensions & ILR',
          category: 'work',
          summary: 'Ongoing extension and settlement support for existing Tier 1 (Investor) visa holders.',
        },
        {
          id: 'family-visas',
          title: 'Family & Spouse / Partner Visas',
          category: 'family',
          summary: 'Join or remain with a British or settled spouse, fiancé(e), partner, or family member in the UK.',
        },
        {
          id: 'uk-ancestry',
          title: 'UK Ancestry Visa',
          category: 'family',
          summary: 'Five-year route to work and settle for eligible Commonwealth citizens with a UK-born grandparent.',
        },
        {
          id: 'parent-child-student',
          title: 'Parent of a Child Student Visa',
          category: 'family',
          summary: 'Allows a parent to live in the UK while caring for a child attending an independent fee-paying school.',
        },
        {
          id: 'student-visa',
          title: 'Student Visa',
          category: 'study',
          summary: 'Full application preparation for university degrees and accredited academic programmes in the UK.',
        },
        {
          id: 'graduate-visa',
          title: 'Graduate Visa',
          category: 'study',
          summary: 'Post-study work permission for eligible international graduates completing a UK degree.',
        },
        {
          id: 'youth-mobility',
          title: 'Youth Mobility Scheme Visa',
          category: 'study',
          summary: 'Two-year cultural and work exchange route for eligible young adults from participating countries.',
        },
        {
          id: 'returning-resident',
          title: 'Returning Resident Visa',
          category: 'visit',
          summary: 'For former UK indefinite leave holders returning to settle permanently after extended time abroad.',
        },
        {
          id: 'visitor-visa',
          title: 'Visitor Visa',
          category: 'visit',
          summary: 'Tourism, family visits, and short-term permitted business engagements in the United Kingdom.',
        },
      ],
      immigrationIntro:
        'We offer a wide range of services to assist you with immigration to the UK, providing attentive professional support at every stage of the process.',
      immigrationPillars: [
        {
          id: 'sponsor-licence',
          title: 'Sponsor Licences & Compliance',
          description: 'End-to-end corporate advisory for UK employers hiring international talent.',
          bullets: [
            'Conduct a sponsor duties compliance audit before and after licensing',
            'Prepare and submit Sponsor Licence applications',
            'Ongoing guidance on Home Office sponsorship record-keeping',
          ],
        },
        {
          id: 'work-visas',
          title: 'Corporate & Work Visas',
          description: 'Structured sponsorship and work-route filings for individuals and teams.',
          bullets: [
            'Skilled Worker visa applications and renewals',
            'Global Business Mobility visas for overseas transfers',
            'Health and Care Worker visa filings',
          ],
        },
        {
          id: 'settlement-citizenship',
          title: 'Settlement & Citizenship',
          description: 'Long-term residence security and naturalisation in the United Kingdom.',
          bullets: [
            'Indefinite Leave to Remain (ILR) preparation and submission',
            'British citizenship applications',
            'EU Settlement Scheme (EUSS) applications and support',
          ],
        },
      ],
      relocationIntro:
        'We offer practical post-application services to facilitate your move to the UK and help you settle into your new home with confidence.',
      relocationPillars: [
        {
          id: 'property-relocation',
          title: 'Property Rental & Buying',
          description: 'Dedicated support to secure the right residential property in the UK.',
          bullets: [
            'Professional property search matched to your household criteria',
            'Arranging and coordinating property viewings',
            'Negotiations with agents/landlords and lease or purchase paperwork',
          ],
        },
        {
          id: 'uk-banking',
          title: 'Opening Bank Accounts in the UK',
          description: 'Guided onboarding with UK retail and private banking institutions.',
          bullets: [
            'Consultations on selecting an appropriate UK bank',
            'Preparation and verification of required KYC and address documents',
            'Personal accompaniment to your bank appointment',
          ],
        },
        {
          id: 'education-consulting',
          title: 'Educational Consultations',
          description: 'Thoughtful academic placement planning for families and students.',
          bullets: [
            'Selecting suitable UK schools, colleges, or universities',
            'Managing the admissions and application timeline',
            'Preparing supporting academic and guardian documentation',
          ],
        },
      ],
      requestSupport: 'Request Support',
    },
    testimonials: {
      eyebrow: 'Client Perspectives',
      title: 'Testimonials',
      subtitle: 'Feedback shared by clients across Skilled Worker, Partner, Spouse, and Parent visa matters.',
      leaveReviewCta: 'Leave a review',
      verifiedTag: 'Client Review',
      pendingNotice: 'Thank you — your review has been recorded and queued for publication.',
      prevLabel: 'Previous testimonial',
      nextLabel: 'Next testimonial',
      items: [
        {
          id: 'graeme',
          author: 'Graeme',
          visaType: 'Partner visa',
          quote:
            'Daria helped write, organise and proof all required documentation for my fiancee’s UK visa application. She maintained a patient and professional attitude, plus answered my queries quickly and effectively which put my mind at ease. I can’t recommend her enough.',
        },
        {
          id: 'dan',
          author: 'Dan',
          visaType: 'Skilled Worker visa',
          quote:
            'Just wanted to say you have made this whole process so easy and been so efficient, I will be recommending you to other clients as you’ve done an amazing job.',
        },
        {
          id: 'julia',
          author: 'Julia',
          visaType: 'Parent visa',
          quote:
            'Thank you so much for sorting out my visa so quickly. You made my life much easier. It’s a pleasure to work with someone highly professional and who knows what they are doing. I will definitely recommend you to everyone.',
        },
        {
          id: 'ferenc',
          author: 'Ferenc',
          visaType: 'Partner visa',
          quote: 'Dasha, thank you very much for your assistance with the application! Wishing you all the best.',
        },
        {
          id: 'evelin',
          author: 'Evelin',
          visaType: 'Spouse visa',
          quote:
            'Hi Dasha, we are very happy to read the good news!!! :) Thank you for all the help you have provided us during the whole process.',
        },
      ],
    },
    consultationSection: {
      eyebrow: 'Private Consultation',
      title: 'Sign up for a consultation',
      subtitle:
        'Share a few details about your plans in the United Kingdom and our specialists will respond with clear next steps.',
      emailLabel: 'Direct Email',
      copyEmail: 'Copy',
      copiedEmail: 'Copied',
      telegramLabel: 'Telegram Channel & Direct Desk',
      telegramCta: 'Message on Telegram',
      expectTitle: 'What happens next',
      expectItems: [
        'Initial review of your preferred visa or relocation objective',
        'Clear outline of eligibility requirements and required documentation',
        'Tailored timeline from submission to UK arrival',
      ],
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Your full name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'name@example.com',
        phoneLabel: 'Phone Number',
        interestLabel: 'Service or Visa Route',
        interestPlaceholder: 'General UK immigration consultation',
        notesLabel: 'Brief Context (optional)',
        notesPlaceholder: 'Target move date, current location, or questions…',
        submitButton: 'Request Consultation',
        requiredError: 'Please complete your name, email address, and phone number.',
        emailError: 'Please enter a valid email address.',
        successTitle: 'Consultation request received',
        successBody:
          'Thank you. We have recorded your enquiry and will respond via email or phone shortly. For immediate messaging, you may also reach us on Telegram or at info@imgbr.co.uk.',
        sendAnother: 'Submit another enquiry',
      },
    },
    consultationModal: {
      eyebrow: 'Book a Consultation',
      title: 'Speak with an advisor',
      subtitle: 'Leave your contact details and our team will follow up regarding your UK immigration plans.',
      selectedRoutePrefix: 'Selected route:',
      closeLabel: 'Close consultation dialog',
      submitButton: 'Submit Request',
    },
    reviewModal: {
      eyebrow: 'Client Feedback',
      title: 'Leave a review',
      subtitle: 'Share your experience working with ImmiGreatBritain on your visa or relocation.',
      ratingLabel: 'Overall experience',
      ratingScale: ['Needs improvement', 'Excellent'],
      nameLabel: 'Your Name',
      namePlaceholder: 'First name or initials',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@example.com',
      visaLabel: 'Visa or Service Type',
      visaPlaceholder: 'e.g. Skilled Worker visa, Partner visa',
      reviewLabel: 'Your Review',
      reviewPlaceholder: 'Tell us how our team supported your application or move…',
      submitButton: 'Submit Review',
      closeLabel: 'Close review dialog',
      requiredError: 'Please select a rating and fill in your name, email, and review.',
      successTitle: 'Thank you for your feedback',
      successBody: 'Your review has been submitted. We appreciate you taking the time to share your experience.',
      doneButton: 'Close',
    },
    homeOffice: {
      eyebrow: 'Official UKVI / GOV.UK Feed',
      title: 'Live Home Office updates',
      subtitle:
        'Latest official UK Visas and Immigration publications pulled live from GOV.UK.',
      liveBadge: 'GOV.UK Live',
      loadingText: 'Fetching official GOV.UK updates…',
      errorFallbackText: 'Live feed temporarily unavailable — open official GOV.UK resources directly.',
      viewOnGovUk: 'View on GOV.UK',
      quickLinksTitle: 'Direct Home Office Tools',
      quickLinks: [
        {
          label: 'Visa Processing Times',
          href: 'https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk',
        },
        {
          label: 'Licensed Sponsor Register',
          href: 'https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers',
        },
        {
          label: 'Visa Fees & IHS',
          href: 'https://www.gov.uk/visa-fees',
        },
        {
          label: 'Immigration Rules',
          href: 'https://www.gov.uk/guidance/immigration-rules',
        },
      ],
    },
    legal: {
      privacyLabel: 'Privacy Notice',
      termsLabel: 'Terms of Service',
      closeLabel: 'Close legal notice',
      privacyTitle: 'Privacy Notice',
      privacySections: [
        {
          heading: 'Information We Collect',
          body: 'When you submit a consultation enquiry or client review on ImmiGreatBritain, we collect the contact details and case context you voluntarily provide (such as your name, email address, phone number, and selected immigration service).',
        },
        {
          heading: 'How We Use Your Details',
          body: 'Your details are used solely to respond to your consultation request, evaluate your UK visa or relocation enquiry, and communicate with you regarding our advisory services.',
        },
        {
          heading: 'Contact & Data Requests',
          body: 'To request access, correction, or deletion of any enquiry details you have shared with us, please write to info@imgbr.co.uk.',
        },
      ],
      termsTitle: 'Terms of Service',
      termsSections: [
        {
          heading: 'Informational Purpose',
          body: 'Materials published on imgbr.co.uk provide an overview of UK visa, immigration, and relocation services offered by ImmiGreatBritain and do not constitute formal legal advice prior to an agreed client engagement.',
        },
        {
          heading: 'Consultations & Engagements',
          body: 'Formal representation and application preparation begin only after an individual assessment and confirmed scope of work between you and our specialists.',
        },
        {
          heading: 'Contact',
          body: 'For any questions regarding these terms or our services, please contact info@imgbr.co.uk.',
        },
      ],
    },
    footer: {
      description: 'Personalised UK visa, immigration, and relocation support from initial strategy to settlement.',
      navigationTitle: 'Practice',
      contactTitle: 'Contact',
      copyright: '© 2026 ImmiGreatBritain. All rights reserved.',
      backToTop: 'Back to top',
    },
    phoneInput: {
      selectCountry: 'Select country dial code',
      searchCountry: 'Search country or code…',
      noResults: 'No matching countries',
    },
  },

  ru: {
    meta: {
      title: 'ImmiGreatBritain — Визы, иммиграция и переезд в Великобританию',
      description:
        'Комплексная юридическая поддержка на всех этапах иммиграции в Великобританию — от получения визы до подачи на ПМЖ и гражданство.',
    },
    brand: {
      name: 'ImmiGreatBritain',
      tagline: 'Визы · Иммиграция · Переезд в Великобританию',
      email: 'info@imgbr.co.uk',
      telegramUrl: 'https://t.me/immigreatbritain',
      telegramHandle: '@immigreatbritain',
    },
    nav: {
      about: 'О компании',
      services: 'Услуги',
      process: 'Этапы работы',
      testimonials: 'Отзывы',
      contact: 'Контакты',
      consultationCta: 'Консультация',
      openMenu: 'Открыть меню навигации',
      closeMenu: 'Закрыть меню навигации',
      switchToDark: 'Включить тёмную тему',
      switchToLight: 'Включить светлую тему',
    },
    hero: {
      eyebrow: 'Великобритания · Иммиграция и релокация',
      title: 'Визы и иммиграция в Великобританию',
      subtitle:
        'Комплексная юридическая поддержка на всех этапах иммиграции в Великобританию — от получения визы и её продления до подачи на ПМЖ и гражданство.',
      emailPlaceholder: 'name@example.com',
      ctaButton: 'Оставить заявку',
      directNote: 'Прямая связь: info@imgbr.co.uk или Telegram.',
      imageAlt: 'Иллюстрация с паспортом, визовой отметкой, маршрутом перелёта и силуэтом Лондона',
      scopeBar: ['Визы', 'Иммиграция', 'Релокация'],
      exploreRoutesCta: 'Смотреть все визы',
    },
    about: {
      eyebrow: 'О практике',
      title: 'О компании',
      paragraphs: [
        'Мы — британская компания, предоставляющая все услуги по иммиграции и переезду. Мы разрабатываем персонализированную иммиграционную стратегию, исходя из ваших планов.',
        'Наши внимательные специалисты занимаются подготовкой и подачей иммиграционных документов под ключ. Мы также предлагаем поддержку после получения визы, чтобы обеспечить легкий переезд в Великобританию, включая консультации по вопросам проживания и образования.',
        'Клиенты доверяют нам выстраивание предсказуемого и спокойного процесса, который помогает уверенно достичь поставленных целей.',
      ],
      imageAlt: 'Иллюстрация стратегии переезда в Великобританию: документы, жильё, банк и образование',
      caption: 'Индивидуальная иммиграционная стратегия и практическая поддержка при переезде в Великобританию.',
      highlights: ['Индивидуальная стратегия', 'Подача под ключ', 'Поддержка при переезде'],
    },
    process: {
      eyebrow: 'Порядок работы',
      title: 'Прозрачность на каждом этапе',
      steps: [
        {
          number: '01',
          title: 'Консультация и стратегия',
          description:
            'Анализируем вашу ситуацию, сроки и цели, чтобы выстроить оптимальную иммиграционную стратегию.',
        },
        {
          number: '02',
          title: 'Подготовка документов',
          description:
            'Тщательно готовим, структурируем и проверяем весь пакет документов до подачи заявления.',
        },
        {
          number: '03',
          title: 'Подача и сопровождение',
          description:
            'Ведём процесс оформления визы, спонсорской лицензии, ПМЖ или британского гражданства под ключ.',
        },
        {
          number: '04',
          title: 'Переезд и обустройство',
          description:
            'Помогаем с подбором недвижимости, открытием счёта в британском банке и выбором учебного заведения.',
        },
      ],
    },
    services: {
      eyebrow: 'Услуги',
      title: 'Сопровождение виз, иммиграции и релокации',
      subtitle:
        'Выберите нужное визовое направление, корпоративную поддержку для работодателей или дополнительные услуги по переезду.',
      tabs: {
        visas: 'Визы',
        immigration: 'Иммиграция',
        relocation: 'Доп. услуги по переезду',
      },
      visaFilters: {
        all: 'Все категории',
        work: 'Работа и бизнес',
        family: 'Семья и происхождение',
        study: 'Учёба и молодёжь',
        visit: 'Поездки и ОАЭ',
      },
      searchPlaceholder: 'Поиск по визам (рабочая, семейная)…',
      emptySearch: 'По вашему запросу визы не найдены.',
      resetSearch: 'Сбросить фильтры',
      discussRoute: 'Обсудить визу',
      visasIntro:
        'Мы предлагаем комплексную помощь в оформлении виз для различных целей и категорий. Наша команда профессионалов обеспечит вас всем необходимым для успешного получения визы и переезда в Великобританию.',
      visas: [
        {
          id: 'skilled-worker',
          title: 'Рабочая виза (Skilled Worker)',
          category: 'work',
          summary: 'Оформление рабочей визы при наличии предложения от лицензированного британского работодателя.',
        },
        {
          id: 'global-talent',
          title: 'Виза талантов (Global Talent)',
          category: 'work',
          summary: 'Для признанных и перспективных специалистов в сфере науки, технологий, искусства и культуры.',
        },
        {
          id: 'innovator-founder',
          title: 'Виза основателя (Innovator Founder)',
          category: 'work',
          summary: 'Для предпринимателей, запускающих инновационный и масштабируемый бизнес в Великобритании.',
        },
        {
          id: 'government-authorised-exchange',
          title: 'Виза по государственной программе обмена (временная работа)',
          category: 'work',
          summary: 'Временные программы стажировок, исследований и профессионального обмена.',
        },
        {
          id: 'overseas-domestic-worker',
          title: 'Виза для домашних работников за рубежом',
          category: 'work',
          summary: 'Сопровождение домашнего персонала, сопровождающего работодателя во время пребывания в Великобритании.',
        },
        {
          id: 'investor-extensions',
          title: 'Виза инвестора (продление и ПМЖ)',
          category: 'work',
          summary: 'Юридическое сопровождение действующих обладателей визы инвестора при продлении и подаче на ПМЖ.',
        },
        {
          id: 'family-visas',
          title: 'Семейные визы',
          category: 'family',
          summary: 'Воссоединение с супругом, партнёром или членами семьи в Великобритании.',
        },
        {
          id: 'uk-ancestry',
          title: 'Виза для потомков граждан Великобритании',
          category: 'family',
          summary: 'Пятилетняя виза с правом работы для граждан стран Содружества с британскими корнями.',
        },
        {
          id: 'parent-child-student',
          title: 'Виза для родителя студента',
          category: 'family',
          summary: 'Позволяет родителю проживать в Великобритании во время обучения ребёнка в частной школе.',
        },
        {
          id: 'student-visa',
          title: 'Студенческая виза',
          category: 'study',
          summary: 'Подготовка документов для обучения в британских школах, колледжах и университетах.',
        },
        {
          id: 'graduate-visa',
          title: 'Виза для выпускников (Graduate)',
          category: 'study',
          summary: 'Возможность остаться и работать в Великобритании после завершения британского диплома.',
        },
        {
          id: 'youth-mobility',
          title: 'Виза по программе мобильности молодёжи',
          category: 'study',
          summary: 'Двухлетняя программа культурного и трудового обмена для граждан стран-участниц.',
        },
        {
          id: 'returning-resident',
          title: 'Виза для возвращающихся резидентов',
          category: 'visit',
          summary: 'Восстановление статуса постоянного резидента после длительного отсутствия в Великобритании.',
        },
        {
          id: 'visitor-visa',
          title: 'Туристическая виза',
          category: 'visit',
          summary: 'Туристические, гостевые и краткосрочные деловые поездки в Великобританию.',
        },
        {
          id: 'uae-visas',
          title: 'Визы в ОАЭ',
          category: 'visit',
          summary: 'Консультационная поддержка и подготовка документов для оформления виз в ОАЭ.',
        },
      ],
      immigrationIntro:
        'Мы предоставляем широкий спектр услуг, чтобы помочь вам с иммиграцией в Великобританию, и оказываем профессиональную поддержку на каждом этапе процесса.',
      immigrationPillars: [
        {
          id: 'sponsor-licence',
          title: 'Спонсорская лицензия и аудит',
          description: 'Комплексная правовая поддержка британских компаний при найме иностранных сотрудников.',
          bullets: [
            'Провести аудит обязанностей спонсора',
            'Подготовить и оформить спонсорскую лицензию',
            'Сопровождение соблюдения требований Home Office',
          ],
        },
        {
          id: 'work-visas',
          title: 'Рабочие визы различных типов',
          description: 'Индивидуальное и корпоративное оформление разрешений на работу.',
          bullets: [
            'Оформить рабочую визу разных типов (Skilled Worker, Global Business Mobility и др.)',
            'Подготовка документов для продления статуса',
            'Сопровождение переезда ключевых специалистов',
          ],
        },
        {
          id: 'settlement-citizenship',
          title: 'ПМЖ, EUSS и гражданство',
          description: 'Долгосрочное закрепление иммиграционного статуса в Великобритании.',
          bullets: [
            'Получить документы по программе EU Settlement Scheme',
            'Оформление постоянного вида на жительство (ПМЖ / ILR)',
            'Получение британского гражданства',
          ],
        },
      ],
      relocationIntro:
        'Мы предлагаем дополнительные услуги, чтобы облегчить ваш переезд в Великобританию и помочь уверенно обустроиться на новом месте.',
      relocationPillars: [
        {
          id: 'property-relocation',
          title: 'Аренда и покупка недвижимости',
          description: 'Полное сопровождение подбора жилья с учётом ваших требований.',
          bullets: [
            'Профессиональный поиск объектов недвижимости',
            'Организация и проведение просмотров',
            'Переговоры и оформление договоров аренды или покупки',
          ],
        },
        {
          id: 'uk-banking',
          title: 'Открытие банковских счетов в Великобритании',
          description: 'Практическая помощь на всех этапах взаимодействия с британскими банками.',
          bullets: [
            'Консультации по выбору подходящего банка',
            'Подготовка и проверка необходимого пакета документов',
            'Личное сопровождение на встрече с банком',
          ],
        },
        {
          id: 'education-consulting',
          title: 'Консультации по вопросам образования',
          description: 'Стратегический подбор учебного заведения для детей и студентов.',
          bullets: [
            'Выбор подходящей школы, колледжа или университета',
            'Сопровождение процесса подачи заявлений',
            'Подготовка комплекта вступительных документов',
          ],
        },
      ],
      requestSupport: 'Оставить заявку',
    },
    testimonials: {
      eyebrow: 'Опыт клиентов',
      title: 'Отзывы',
      subtitle: 'Впечатления клиентов, прошедших путь получения рабочих, партнёрских и семейных виз.',
      leaveReviewCta: 'Оставить отзыв',
      verifiedTag: 'Отзыв клиента',
      pendingNotice: 'Спасибо! Ваш отзыв сохранён и передан на публикацию.',
      prevLabel: 'Предыдущий отзыв',
      nextLabel: 'Следующий отзыв',
      items: [
        {
          id: 'graeme-ru',
          author: 'Грэм',
          visaType: 'Виза партнера',
          quote:
            'Дарья помогла подготовить все необходимые документы для визы моей невесты в Великобританию. Она была очень терпелива и профессиональна, быстро отвечала на мои вопросы, что значительно улучшило весь процесс.',
        },
        {
          id: 'dan-ru',
          author: 'Дэн',
          visaType: 'Рабочая виза',
          quote:
            'Просто хотел сказать, что вы сделали весь процесс таким легким и были настолько быстрыми, что я буду рекомендовать вас другим клиентам, так как вы проделали потрясающую работу.',
        },
        {
          id: 'julia-ru',
          author: 'Юлия',
          visaType: 'Виза для родителей',
          quote:
            'Большое спасибо за то, что так быстро оформили мою визу. Вы значительно облегчили мне жизнь. Приятно работать с таким профессиональным человеком, который знает, что делает. Я обязательно буду вас всем рекомендовать.',
        },
      ],
    },
    consultationSection: {
      eyebrow: 'Консультация',
      title: 'Оставить заявку',
      subtitle: 'Расскажите о ваших планах по переезду или оформлению визы, и наши специалисты свяжутся с вами.',
      emailLabel: 'Электронная почта',
      copyEmail: 'Копировать',
      copiedEmail: 'Скопировано',
      telegramLabel: 'Telegram-канал и связь',
      telegramCta: 'Написать в Telegram',
      expectTitle: 'Как проходит обращение',
      expectItems: [
        'Первичная оценка вашей иммиграционной задачи',
        'Понятный перечень требований и необходимых документов',
        'План дальнейших шагов по подаче и переезду',
      ],
      form: {
        nameLabel: 'Имя',
        namePlaceholder: 'Ваше имя и фамилия',
        emailLabel: 'Почта',
        emailPlaceholder: 'name@example.com',
        phoneLabel: 'Номер телефона',
        interestLabel: 'Услуга или тип визы',
        interestPlaceholder: 'Общая консультация по иммиграции в Великобританию',
        notesLabel: 'Комментарий (необязательно)',
        notesPlaceholder: 'Планируемые сроки переезда или вопросы…',
        submitButton: 'Оставить заявку',
        requiredError: 'Пожалуйста, укажите имя, почту и номер телефона.',
        emailError: 'Пожалуйста, введите корректный адрес электронной почты.',
        successTitle: 'Заявка отправлена',
        successBody:
          'Спасибо! Мы получили ваш запрос и свяжемся с вами в ближайшее время. Также вы можете написать нам на info@imgbr.co.uk или в Telegram.',
        sendAnother: 'Отправить ещё одну заявку',
      },
    },
    consultationModal: {
      eyebrow: 'Запись на консультацию',
      title: 'Оставить заявку',
      subtitle: 'Укажите ваши контакты, и наши специалисты свяжутся с вами для обсуждения деталей.',
      selectedRoutePrefix: 'Выбранное направление:',
      closeLabel: 'Закрыть окно заявки',
      submitButton: 'Оставить заявку',
    },
    reviewModal: {
      eyebrow: 'Обратная связь',
      title: 'Оставить отзыв о нашей работе',
      subtitle: 'Поделитесь впечатлением о сотрудничестве с ImmiGreatBritain.',
      ratingLabel: 'Общая оценка',
      ratingScale: ['Плохо', 'Отлично'],
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Имя',
      emailLabel: 'Почта',
      emailPlaceholder: 'name@example.com',
      visaLabel: 'Тип визы или услуги',
      visaPlaceholder: 'Например: Рабочая виза, Виза партнера',
      reviewLabel: 'Текст отзыва',
      reviewPlaceholder: 'Напишите отзыв',
      submitButton: 'Отправить отзыв',
      closeLabel: 'Закрыть окно отзыва',
      requiredError: 'Пожалуйста, выберите оценку и заполните имя, почту и текст отзыва.',
      successTitle: 'Спасибо за ваш отзыв',
      successBody: 'Мы получили ваш отзыв и благодарим за уделённое время.',
      doneButton: 'Закрыть',
    },
    homeOffice: {
      eyebrow: 'Официальная лента UKVI / GOV.UK',
      title: 'Обновления Home Office в реальном времени',
      subtitle:
        'Свежие официальные публикации UK Visas and Immigration напрямую с портала GOV.UK.',
      liveBadge: 'GOV.UK Live',
      loadingText: 'Загрузка официальных обновлений GOV.UK…',
      errorFallbackText: 'Прямая лента временно недоступна — откройте официальные разделы GOV.UK.',
      viewOnGovUk: 'Открыть на GOV.UK',
      quickLinksTitle: 'Прямые ресурсы Home Office',
      quickLinks: [
        {
          label: 'Сроки рассмотрения виз',
          href: 'https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk',
        },
        {
          label: 'Реестр лицензированных спонсоров',
          href: 'https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers',
        },
        {
          label: 'Визовые сборы и IHS',
          href: 'https://www.gov.uk/visa-fees',
        },
        {
          label: 'Иммиграционные правила',
          href: 'https://www.gov.uk/guidance/immigration-rules',
        },
      ],
    },
    legal: {
      privacyLabel: 'Политика конфиденциальности',
      termsLabel: 'Условия использования',
      closeLabel: 'Закрыть правовую информацию',
      privacyTitle: 'Политика конфиденциальности',
      privacySections: [
        {
          heading: 'Какие данные мы получаем',
          body: 'При отправке заявки на консультацию или отзыва на сайте ImmiGreatBritain мы получаем контактные данные и описание запроса, которые вы добровольно указываете в форме (имя, адрес электронной почты, телефон и выбранную услугу).',
        },
        {
          heading: 'Цель обработки',
          body: 'Предоставленные сведения используются исключительно для ответа на ваше обращение, оценки визового или релокационного запроса и связи с вами по вопросам консультации.',
        },
        {
          heading: 'Вопросы по данным',
          body: 'По всем вопросам обновления или удаления переданной информации вы можете написать на info@imgbr.co.uk.',
        },
      ],
      termsTitle: 'Условия использования',
      termsSections: [
        {
          heading: 'Информационный характер',
          body: 'Материалы сайта imgbr.co.uk носят ознакомительный характер и описывают направления работы ImmiGreatBritain без создания официальных юридических обязательств до заключения индивидуального соглашения.',
        },
        {
          heading: 'Начало сопровождения',
          body: 'Индивидуальная работа по подготовке документов начинается после консультации и согласования объёма услуг со специалистами компании.',
        },
        {
          heading: 'Контакты',
          body: 'По всем вопросам обращайтесь по адресу info@imgbr.co.uk.',
        },
      ],
    },
    footer: {
      description:
        'Персонализированная юридическая поддержка по визам, иммиграции и переезду в Великобританию.',
      navigationTitle: 'Разделы',
      contactTitle: 'Контакты',
      copyright: '© 2026 ImmiGreatBritain. Все права защищены.',
      backToTop: 'Наверх',
    },
    phoneInput: {
      selectCountry: 'Выбрать код страны',
      searchCountry: 'Поиск страны или кода…',
      noResults: 'Страна не найдена',
    },
  },
  ...LOCALE_EXTRA,
};
