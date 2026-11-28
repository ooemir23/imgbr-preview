import type { SiteContent } from './content';

export const LOCALE_EXTRA: Record<'tr' | 'it' | 'fr', SiteContent> = {
  tr: {
    meta: {
      title: 'ImmiGreatBritain — Birleşik Krallık Vize, Göçmenlik ve Yerleşim Danışmanlığı',
      description:
        'İlk vize başvurusundan süresiz oturum (ILR) ve İngiliz vatandaşlığına kadar tüm süreçlerde kişiselleştirilmiş hukuki destek.',
    },
    brand: {
      name: 'ImmiGreatBritain',
      tagline: 'Vizeler · Göçmenlik · Birleşik Krallık Yerleşimi',
      email: 'info@imgbr.co.uk',
      telegramUrl: 'https://t.me/immigreatbritain',
      telegramHandle: '@immigreatbritain',
    },
    nav: {
      about: 'Hakkımızda',
      services: 'Hizmetler',
      process: 'Süreç',
      testimonials: 'Yorumlar',
      contact: 'İletişim',
      consultationCta: 'Danışmanlık',
      openMenu: 'Navigasyon menüsünü aç',
      closeMenu: 'Navigasyon menüsünü kapat',
      switchToDark: 'Koyu moda geç',
      switchToLight: 'Açık moda geç',
    },
    hero: {
      eyebrow: 'Birleşik Krallık · Vize ve Yerleşim Danışmanlığı',
      title: 'Birleşik Krallık vize ve göçmenlik',
      subtitle:
        'Vize alımı ve uzatılmasından kalıcı oturum (ILR) ve vatandaşlık başvurularına kadar Birleşik Krallık göçmenlik sürecinin her aşamasında kapsamlı hukuki destek.',
      emailPlaceholder: 'ad@ornek.com',
      ctaButton: 'Danışmanlık Alın',
      directNote: 'Doğrudan iletişim: info@imgbr.co.uk veya Telegram.',
      imageAlt: 'Pasaport, vize onayı, uçuş rotası ve Londra siluetini gösteren editoryal çizim',
      scopeBar: ['Vizeler', 'Göçmenlik', 'Yerleşim'],
      exploreRoutesCta: 'Birleşik Krallık vize türlerini inceleyin',
    },
    about: {
      eyebrow: 'Kurumumuz',
      title: 'Hakkımızda',
      paragraphs: [
        'Birleşik Krallık merkezli bir danışmanlık firması olarak tüm göçmenlik ve taşınma ihtiyaçlarınızı karşılıyor, planlarınıza özel kişiselleştirilmiş bir göçmenlik stratejisi geliştiriyoruz.',
        'Dikkatli uzmanlarımız başvuruların hazırlanmasından sunulmasına kadar tüm aşamaları baştan sona yönetir. Ayrıca vize sonrasında konaklama ve eğitim danışmanlığı dahil sorunsuz yerleşim desteği sunarız.',
        'Müvekkillerimiz, hedeflerinize ulaşmanızı ve Birleşik Krallık taşınma sürecinizin başarıyla tamamlanmasını sağlayan düzenli ve şeffaf işleyişimize güvenir.',
      ],
      imageAlt: 'Birleşik Krallık vize dosyası ile konut, banka ve eğitim danışmanlığını bağlayan çizim',
      caption: 'Kişiye özel göçmenlik stratejisi ve Birleşik Krallık’ta pratik yerleşim desteği.',
      highlights: ['Kişiselleştirilmiş Strateji', 'Uçtan Uca Başvuru', 'Yerleşim ve Eğitim Desteği'],
    },
    process: {
      eyebrow: 'Çalışma Şeklimiz',
      title: 'Her aşamada yapılandırılmış netlik',
      steps: [
        {
          number: '01',
          title: 'Ön Görüşme ve Strateji',
          description:
            'Durumunuzu, zaman planınızı ve uygunluk şartlarını değerlendirerek size en uygun Birleşik Krallık rotasını tasarlıyoruz.',
        },
        {
          number: '02',
          title: 'Belge Hazırlığı',
          description:
            'Başvuru öncesinde tüm destekleyici belgeleri eksiksiz hazırlıyor, düzenliyor ve doğruluyoruz.',
        },
        {
          number: '03',
          title: 'Başvuru ve Temsil',
          description:
            'Vize, Sponsor Lisansı, Süresiz Oturum (ILR) veya vatandaşlık başvurunuzun tüm sürecini uçtan uca yönetiyoruz.',
        },
        {
          number: '04',
          title: 'Varış ve Yerleşim',
          description:
            'Ev kiralama/satın alma, Birleşik Krallık banka hesabı açılışı ve okul/üniversite yerleştirme desteği sağlıyoruz.',
        },
      ],
    },
    services: {
      eyebrow: 'Hizmetlerimiz',
      title: 'Vizeler, oturum ve yerleşimde hukuki hassasiyet',
      subtitle:
        'Bireysel vize türlerini, kurumsal sponsorluk uyumluluğunu veya varış sonrası yerleşim hizmetlerimizi inceleyin.',
      tabs: {
        visas: 'BK Vizeleri',
        immigration: 'Göçmenlik ve Oturum',
        relocation: 'Ek Yerleşim Hizmetleri',
      },
      visaFilters: {
        all: 'Tüm vizeler',
        work: 'Çalışma ve İş',
        family: 'Aile ve Soy',
        study: 'Eğitim ve Gençlik',
        visit: 'Ziyaret ve Dönüş',
      },
      searchPlaceholder: 'Vize ara (örn. Skilled, Partner)…',
      emptySearch: 'Filtrenizle eşleşen vize türü bulunamadı.',
      resetSearch: 'Filtreleri sıfırla',
      discussRoute: 'Bu rotayı görüşün',
      visasIntro:
        'Farklı amaçlara yönelik vize başvurularının hazırlanmasında kapsamlı destek sunuyoruz. Uzman ekibimiz Birleşik Krallık’a taşınmanız için gereken tüm adımları planlar.',
      visas: [
        {
          id: 'skilled-worker',
          title: 'Skilled Worker Vizesi',
          category: 'work',
          summary: 'Lisanslı bir Birleşik Krallık işvereninin sponsorluğunda nitelikli çalışanlar için çalışma vizesi.',
        },
        {
          id: 'global-talent',
          title: 'Global Talent Vizesi',
          category: 'work',
          summary: 'Akademi, araştırma, sanat, kültür ve dijital teknoloji alanlarındaki lider ve yetenekler için.',
        },
        {
          id: 'innovator-founder',
          title: 'Innovator Founder Vizesi',
          category: 'work',
          summary: 'Birleşik Krallık’ta yenilikçi, uygulanabilir ve ölçeklenebilir iş kuran girişimciler için.',
        },
        {
          id: 'government-authorised-exchange',
          title: 'Devlet Onaylı Değişim (Geçici Çalışma)',
          category: 'work',
          summary: 'İş deneyimi, eğitim, araştırma veya burs programları için onaylı kısa süreli değişim vizeleri.',
        },
        {
          id: 'overseas-domestic-worker',
          title: 'Yurt Dışı Ev İşçisi Vizesi',
          category: 'work',
          summary: 'İşverenine Birleşik Krallık ziyaretlerinde eşlik eden özel hane çalışanları için başvuru desteği.',
        },
        {
          id: 'investor-extensions',
          title: 'Tier 1 (Yatırımcı) Uzatma ve ILR',
          category: 'work',
          summary: 'Mevcut Tier 1 (Investor) vize sahipleri için uzatma ve süresiz oturum (ILR) başvuru desteği.',
        },
        {
          id: 'family-visas',
          title: 'Aile ve Eş / Partner Vizeleri',
          category: 'family',
          summary: 'Birleşik Krallık vatandaşı veya yerleşik eş/partner ile birleşme ve oturum hakkı başvuruları.',
        },
        {
          id: 'uk-ancestry',
          title: 'UK Ancestry (Soy) Vizesi',
          category: 'family',
          summary: 'Birleşik Krallık doğumlu büyük ebeveyne sahip uygun Commonwealth vatandaşları için 5 yıllık vize.',
        },
        {
          id: 'parent-child-student',
          title: 'Öğrenci Çocuğun Ebeveyni Vizesi',
          category: 'family',
          summary: 'Bağımsız ücretli okulda eğitim gören çocuğa Birleşik Krallık’ta eşlik edecek ebeveynler için.',
        },
        {
          id: 'student-visa',
          title: 'Öğrenci Vizesi (Student)',
          category: 'study',
          summary: 'Birleşik Krallık’taki üniversite ve akredite akademik programlar için eksiksiz vize hazırlığı.',
        },
        {
          id: 'graduate-visa',
          title: 'Mezun Vizesi (Graduate)',
          category: 'study',
          summary: 'Birleşik Krallık’ta lisans veya yüksek lisansını tamamlayan mezunlara çalışma izni.',
        },
        {
          id: 'youth-mobility',
          title: 'Gençlik Hareketliliği (Youth Mobility)',
          category: 'study',
          summary: 'Katılımcı ülke vatandaşı genç yetişkinler için iki yıllık kültürel ve çalışma değişim programı.',
        },
        {
          id: 'returning-resident',
          title: 'Geri Dönen Yerleşik (Returning Resident)',
          category: 'visit',
          summary: 'Uzun süre yurt dışında kaldıktan sonra süresiz oturumuna geri dönmek isteyen eski sakinler için.',
        },
        {
          id: 'visitor-visa',
          title: 'Ziyaretçi Vizesi (Visitor)',
          category: 'visit',
          summary: 'Birleşik Krallık’a turizm, aile ziyareti ve kısa süreli izinli iş seyahatleri için.',
        },
      ],
      immigrationIntro:
        'Birleşik Krallık göçmenlik sürecinizin her aşamasında profesyonel destek sunarak kurumsal ve bireysel başvurularınızı güvence altına alıyoruz.',
      immigrationPillars: [
        {
          id: 'sponsor-licence',
          title: 'Sponsor Lisansı ve Uyumluluk',
          description: 'Yabancı yetenek istihdam eden Birleşik Krallık şirketleri için uçtan uca kurumsal danışmanlık.',
          bullets: [
            'Lisans öncesi ve sonrası sponsorluk yükümlülükleri uyumluluk denetimi',
            'Sponsor Lisansı başvurularının hazırlanması ve sunulması',
            'Home Office kayıt tutma ve raporlama kuralları konusunda sürekli rehberlik',
          ],
        },
        {
          id: 'work-visas',
          title: 'Kurumsal ve Çalışma Vizeleri',
          description: 'Bireyler ve şirket ekipleri için yapılandırılmış çalışma izni başvuruları.',
          bullets: [
            'Skilled Worker vize başvuruları ve uzatma işlemleri',
            'Şirket içi transferler için Global Business Mobility vizeleri',
            'Health and Care Worker (Sağlık ve Bakım Çalışanı) vize başvuruları',
          ],
        },
        {
          id: 'settlement-citizenship',
          title: 'Kalıcı Oturum ve Vatandaşlık',
          description: 'Birleşik Krallık’ta uzun vadeli oturum güvencesi ve vatandaşlığa geçiş.',
          bullets: [
            'Süresiz Oturum İzni (Indefinite Leave to Remain — ILR) hazırlık ve başvuru',
            'İngiliz vatandaşlığı (British Citizenship) başvuruları',
            'EU Settlement Scheme (EUSS) başvuruları ve danışmanlığı',
          ],
        },
      ],
      relocationIntro:
        'Vize sonrasında Birleşik Krallık’a taşınmanızı kolaylaştırmak ve yeni düzeninizi güvenle kurmanız için pratik yerleşim hizmetleri sunuyoruz.',
      relocationPillars: [
        {
          id: 'property-relocation',
          title: 'Ev Kiralama ve Satın Alma',
          description: 'Birleşik Krallık’ta doğru konutu bulmanız için özel emlak ve sözleşme desteği.',
          bullets: [
            'Aile kriterlerinize uygun profesyonel mülk araştırması',
            'Ev gösterimlerinin planlanması ve koordine edilmesi',
            'Acenteler/ev sahipleri ile müzakereler ve kira/satış evrak süreçleri',
          ],
        },
        {
          id: 'uk-banking',
          title: 'BK Banka Hesabı Açılışı',
          description: 'Birleşik Krallık bireysel ve özel bankalarında rehberli hesap açılış süreci.',
          bullets: [
            'İhtiyacınıza en uygun İngiliz bankasının seçimi konusunda danışmanlık',
            'Gerekli KYC ve adres belgelerinin hazırlanıp doğrulanması',
            'Banka randevunuza birebir eşlik edilmesi',
          ],
        },
        {
          id: 'education-consulting',
          title: 'Eğitim Danışmanlığı',
          description: 'Aileler ve öğrenciler için kapsamlı okul ve üniversite yerleştirme planlaması.',
          bullets: [
            'Uygun Birleşik Krallık okulları, kolejleri veya üniversitelerinin seçimi',
            'Kabul ve başvuru takviminin yönetilmesi',
            'Destekleyici akademik ve vasi belgelerinin hazırlanması',
          ],
        },
      ],
      requestSupport: 'Destek Talep Edin',
    },
    testimonials: {
      eyebrow: 'Müvekkil Deneyimleri',
      title: 'Yorumlar',
      subtitle: 'Skilled Worker, Partner, Eş ve Ebeveyn vizesi süreçlerini tamamlayan müvekkillerimizin görüşleri.',
      leaveReviewCta: 'Yorum bırakın',
      verifiedTag: 'Müvekkil Yorumu',
      pendingNotice: 'Teşekkürler — yorumunuz kaydedildi ve yayınlanmak üzere sıraya alındı.',
      prevLabel: 'Önceki yorum',
      nextLabel: 'Sonraki yorum',
      items: [
        {
          id: 'graeme',
          author: 'Graeme',
          visaType: 'Partner vizesi',
          quote:
            'Daria, nişanlımın Birleşik Krallık vize başvurusu için gereken tüm belgeleri yazmamıza, düzenlememize ve kontrol etmemize yardımcı oldu. Sabırlı ve profesyonel tutumunu korudu, sorularımızı hızla yanıtladı. Kesinlikle tavsiye ederim.',
        },
        {
          id: 'dan',
          author: 'Dan',
          visaType: 'Skilled Worker vizesi',
          quote:
            'Tüm bu süreci bu kadar kolay ve verimli hale getirdiğiniz için teşekkür etmek istedim; harika bir iş çıkardığınız için sizi diğer müvekkillere de mutlaka önereceğim.',
        },
        {
          id: 'julia',
          author: 'Julia',
          visaType: 'Ebeveyn vizesi',
          quote:
            'Vizemi bu kadar hızlı çözdüğünüz için çok teşekkür ederim. Hayatımı çok kolaylaştırdınız. İşini gerçekten bilen son derece profesyonel biriyle çalışmak büyük bir keyif.',
        },
        {
          id: 'ferenc',
          author: 'Ferenc',
          visaType: 'Partner vizesi',
          quote: 'Dasha, başvurudaki yardımın için çok teşekkürler! En iyi dileklerimle.',
        },
        {
          id: 'evelin',
          author: 'Evelin',
          visaType: 'Eş vizesi',
          quote:
            'Merhaba Dasha, güzel haberi okuduğumuz için çok mutluyuz!!! Tüm süreç boyunca sağladığınız destek için teşekkür ederiz.',
        },
      ],
    },
    consultationSection: {
      eyebrow: 'Özel Danışmanlık',
      title: 'Danışmanlık için kayıt olun',
      subtitle:
        'Birleşik Krallık planlarınız hakkında kısaca bilgi paylaşın; uzmanlarımız net sonraki adımlarla size dönüş yapsın.',
      emailLabel: 'Doğrudan E-posta',
      copyEmail: 'Kopyala',
      copiedEmail: 'Kopyalandı',
      telegramLabel: 'Telegram Kanalı ve Doğrudan Hat',
      telegramCta: 'Telegram üzerinden yazın',
      expectTitle: 'Sonraki adımlar',
      expectItems: [
        'Hedeflediğiniz vize veya yerleşim planının ön değerlendirmesi',
        'Uygunluk şartları ve gerekli belgelerin net özeti',
        'Başvurudan Birleşik Krallık’a varışa kadar size özel zaman planı',
      ],
      form: {
        nameLabel: 'Ad Soyad',
        namePlaceholder: 'Adınız ve soyadınız',
        emailLabel: 'E-posta Adresi',
        emailPlaceholder: 'ad@ornek.com',
        phoneLabel: 'Telefon Numarası',
        interestLabel: 'Hizmet veya Vize Türü',
        interestPlaceholder: 'Genel BK göçmenlik danışmanlığı',
        notesLabel: 'Kısa Not (isteğe bağlı)',
        notesPlaceholder: 'Planlanan taşınma tarihi, mevcut konumunuz veya sorularınız…',
        submitButton: 'Danışmanlık Talep Et',
        requiredError: 'Lütfen adınızı, e-posta adresinizi ve telefon numaranızı doldurun.',
        emailError: 'Lütfen geçerli bir e-posta adresi girin.',
        successTitle: 'Danışmanlık talebiniz alındı',
        successBody:
          'Teşekkürler. Talebinizi kaydettik; en kısa sürede e-posta veya telefon ile dönüş yapacağız. Acil mesajlar için Telegram veya info@imgbr.co.uk üzerinden de ulaşabilirsiniz.',
        sendAnother: 'Yeni talep gönder',
      },
    },
    consultationModal: {
      eyebrow: 'Danışmanlık Randevusu',
      title: 'Uzmanla görüşün',
      subtitle: 'İletişim bilgilerinizi bırakın; ekibimiz BK göçmenlik planlarınız için sizinle iletişime geçsin.',
      selectedRoutePrefix: 'Seçilen rota:',
      closeLabel: 'Danışmanlık penceresini kapat',
      submitButton: 'Talebi Gönder',
    },
    reviewModal: {
      eyebrow: 'Müvekkil Geri Bildirimi',
      title: 'Yorum bırakın',
      subtitle: 'Vize veya yerleşim sürecinizde ImmiGreatBritain ile çalışırken edindiğiniz deneyimi paylaşın.',
      ratingLabel: 'Genel değerlendirme',
      ratingScale: ['Geliştirilmeli', 'Mükemmel'],
      nameLabel: 'Adınız',
      namePlaceholder: 'Adınız veya baş harfleriniz',
      emailLabel: 'E-posta Adresi',
      emailPlaceholder: 'ad@ornek.com',
      visaLabel: 'Vize veya Hizmet Türü',
      visaPlaceholder: 'Örn. Skilled Worker vizesi, Partner vizesi',
      reviewLabel: 'Yorumunuz',
      reviewPlaceholder: 'Ekibimizin başvurunuza veya taşınmanıza nasıl destek olduğunu anlatın…',
      submitButton: 'Yorumu Gönder',
      closeLabel: 'Yorum penceresini kapat',
      requiredError: 'Lütfen bir puan seçin ve adınızı, e-postanızı ve yorumunuzu yazın.',
      successTitle: 'Geri bildiriminiz için teşekkürler',
      successBody: 'Yorumunuz kaydedildi. Deneyiminizi paylaşmak için zaman ayırdığınız için teşekkür ederiz.',
      doneButton: 'Kapat',
    },
    homeOffice: {
      eyebrow: 'Resmî UKVI / GOV.UK Akışı',
      title: 'Canlı Home Office güncellemeleri',
      subtitle:
        'Birleşik Krallık Vize ve Göçmenlik (UKVI) biriminden doğrudan çekilen en güncel resmî duyuru ve kılavuzlar.',
      liveBadge: 'GOV.UK Canlı',
      loadingText: 'Resmî GOV.UK güncellemeleri yükleniyor…',
      errorFallbackText: 'Canlı akış geçici olarak kullanılamıyor — doğrudan resmî GOV.UK kaynaklarına geçebilirsiniz.',
      viewOnGovUk: 'GOV.UK üzerinde oku',
      quickLinksTitle: 'Doğrudan Resmî Home Office Kaynakları',
      quickLinks: [
        {
          label: 'Vize İşlem Süreleri',
          href: 'https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk',
        },
        {
          label: 'Lisanslı Sponsor Listesi',
          href: 'https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers',
        },
        {
          label: 'Vize Ücretleri ve IHS',
          href: 'https://www.gov.uk/visa-fees',
        },
        {
          label: 'Göçmenlik Kuralları',
          href: 'https://www.gov.uk/guidance/immigration-rules',
        },
      ],
    },
    legal: {
      privacyLabel: 'Gizlilik Bildirimi',
      termsLabel: 'Kullanım Şartları',
      closeLabel: 'Yasal bildirimi kapat',
      privacyTitle: 'Gizlilik Bildirimi',
      privacySections: [
        {
          heading: 'Topladığımız Bilgiler',
          body: 'ImmiGreatBritain üzerinden danışmanlık talebi veya yorum gönderdiğinizde gönüllü olarak paylaştığınız iletişim bilgilerini (ad, e-posta, telefon ve seçilen hizmet) işleriz.',
        },
        {
          heading: 'Bilgilerin Kullanım Amacı',
          body: 'Bilgileriniz yalnızca danışmanlık talebinize yanıt vermek, vize veya yerleşim başvurunuzu değerlendirmek ve sizinle iletişim kurmak amacıyla kullanılır.',
        },
        {
          heading: 'Veri Talepleri',
          body: 'Paylaştığınız bilgilere erişim, düzeltme veya silme talebi için info@imgbr.co.uk adresine yazabilirsiniz.',
        },
      ],
      termsTitle: 'Kullanım Şartları',
      termsSections: [
        {
          heading: 'Bilgilendirme Amacı',
          body: 'imgbr.co.uk adresindeki içerikler sunulan vize, göçmenlik ve yerleşim hizmetleri hakkında genel bilgi sağlar; yazılı anlaşma öncesinde resmî hukuki tavsiye yerine geçmez.',
        },
        {
          heading: 'Danışmanlık ve Temsil',
          body: 'Resmî başvuru hazırlığı ve temsil süreci, ön değerlendirme sonrası hizmet kapsamının karşılıklı onaylanmasıyla başlar.',
        },
        {
          heading: 'İletişim',
          body: 'Bu şartlarla ilgili sorularınız için info@imgbr.co.uk adresinden bize ulaşabilirsiniz.',
        },
      ],
    },
    footer: {
      description: 'İlk stratejiden yerleşime kadar kişiselleştirilmiş Birleşik Krallık vize, göçmenlik ve yerleşim desteği.',
      navigationTitle: 'Bölümler',
      contactTitle: 'İletişim',
      copyright: '© 2026 ImmiGreatBritain. Tüm hakları saklıdır.',
      backToTop: 'Yukarı çık',
    },
    phoneInput: {
      selectCountry: 'Ülke alan kodunu seçin',
      searchCountry: 'Ülke veya kod ara…',
      noResults: 'Eşleşen ülke yok',
    },
  },

  it: {
    meta: {
      title: 'ImmiGreatBritain — Visti, Immigrazione e Trasferimento nel Regno Unito',
      description:
        'Supporto legale completo per visti, immigrazione e trasferimento nel Regno Unito, dalla prima domanda fino al permesso permanente e alla cittadinanza.',
    },
    brand: {
      name: 'ImmiGreatBritain',
      tagline: 'Visti · Immigrazione · Trasferimento UK',
      email: 'info@imgbr.co.uk',
      telegramUrl: 'https://t.me/immigreatbritain',
      telegramHandle: '@immigreatbritain',
    },
    nav: {
      about: 'Chi siamo',
      services: 'Servizi',
      process: 'Metodo',
      testimonials: 'Recensioni',
      contact: 'Contatti',
      consultationCta: 'Consulenza',
      openMenu: 'Apri menu di navigazione',
      closeMenu: 'Chiudi menu di navigazione',
      switchToDark: 'Attiva tema scuro',
      switchToLight: 'Attiva tema chiaro',
    },
    hero: {
      eyebrow: 'Regno Unito · Consulenza e Trasferimento',
      title: 'Visti e immigrazione nel Regno Unito',
      subtitle:
        'Assistenza legale completa in ogni fase dell’immigrazione nel Regno Unito — dall’ottenimento e rinnovo dei visti fino al permesso permanente (ILR) e alla cittadinanza.',
      emailPlaceholder: 'nome@esempio.com',
      ctaButton: 'Richiedi Consulenza',
      directNote: 'Contatto diretto: info@imgbr.co.uk o Telegram.',
      imageAlt: 'Illustrazione editoriale con passaporto, timbro visto, rotta aerea e skyline di Londra',
      scopeBar: ['Visti', 'Immigrazione', 'Trasferimento'],
      exploreRoutesCta: 'Esplora i visti per il Regno Unito',
    },
    about: {
      eyebrow: 'Lo Studio',
      title: 'Chi siamo',
      paragraphs: [
        'Siamo una società con sede nel Regno Unito dedicata a tutte le esigenze di immigrazione e trasferimento. Collaboriamo con voi per costruire una strategia personalizzata in base ai vostri piani.',
        'I nostri specialisti seguono con attenzione la preparazione e l’invio delle pratiche dall’inizio alla fine, offrendo anche supporto post-visto per alloggio e consulenza scolastica.',
        'I nostri clienti si affidano a noi per un percorso fluido e trasparente che permette di raggiungere gli obiettivi e rendere il trasferimento un successo.',
      ],
      imageAlt: 'Illustrazione editoriale su strategia migratoria, alloggio, conto bancario e istruzione nel Regno Unito',
      caption: 'Strategia legale su misura unita al supporto pratico per stabilirsi nel Regno Unito.',
      highlights: ['Strategia Su Misura', 'Pratiche Complete', 'Supporto Trasferimento UK'],
    },
    process: {
      eyebrow: 'Come Lavoriamo',
      title: 'Chiarezza strutturata in ogni fase',
      steps: [
        {
          number: '01',
          title: 'Consulenza e Strategia',
          description:
            'Analizziamo la vostra situazione, le tempistiche e i requisiti per definire il percorso migratorio più adatto nel Regno Unito.',
        },
        {
          number: '02',
          title: 'Preparazione Documenti',
          description:
            'Redazione, organizzazione e verifica accurata di tutta la documentazione di supporto prima dell’invio.',
        },
        {
          number: '03',
          title: 'Invio e Rappresentanza',
          description:
            'Gestione completa delle domande di visto, Sponsor Licence, Indefinite Leave to Remain o cittadinanza britannica.',
        },
        {
          number: '04',
          title: 'Arrivo e Inserimento',
          description:
            'Supporto pratico per ricerca casa, apertura conto bancario nel Regno Unito e iscrizione a scuole o università.',
        },
      ],
    },
    services: {
      eyebrow: 'I Nostri Servizi',
      title: 'Precisione legale per visti, residenza e trasferimento',
      subtitle:
        'Esplora i singoli visti britannici, la conformità per aziende sponsor o l’assistenza pratica dopo l’arrivo.',
      tabs: {
        visas: 'Visti UK',
        immigration: 'Immigrazione e Residenza',
        relocation: 'Servizi di Trasferimento',
      },
      visaFilters: {
        all: 'Tutti i visti',
        work: 'Lavoro e Business',
        family: 'Famiglia e Origini',
        study: 'Studio e Giovani',
        visit: 'Visita e Rientro',
      },
      searchPlaceholder: 'Cerca visto (es. Skilled, Partner)…',
      emptySearch: 'Nessun visto corrisponde ai criteri di ricerca.',
      resetSearch: 'Reimposta filtri',
      discussRoute: 'Approfondisci questo visto',
      visasIntro:
        'Offriamo assistenza completa nella preparazione delle domande di visto per diverse esigenze, fornendo tutto il necessario per ottenere il visto e trasferirsi nel Regno Unito.',
      visas: [
        {
          id: 'skilled-worker',
          title: 'Visto Skilled Worker',
          category: 'work',
          summary: 'Visto di lavoro sponsorizzato da un datore di lavoro britannico dotato di licenza.',
        },
        {
          id: 'global-talent',
          title: 'Visto Global Talent',
          category: 'work',
          summary: 'Per leader e talenti emergenti nei settori accademico, ricerca, arte, cultura e tecnologia digitale.',
        },
        {
          id: 'innovator-founder',
          title: 'Visto Innovator Founder',
          category: 'work',
          summary: 'Per imprenditori che avviano un’attività innovativa, sostenibile e scalabile nel Regno Unito.',
        },
        {
          id: 'government-authorised-exchange',
          title: 'Government Authorised Exchange (Lavoro Temporaneo)',
          category: 'work',
          summary: 'Programmi di scambio approvati a breve termine per tirocini, ricerca o borse di studio.',
        },
        {
          id: 'overseas-domestic-worker',
          title: 'Visto Overseas Domestic Worker',
          category: 'work',
          summary: 'Assistenza per personale domestico privato che accompagna il datore di lavoro in visita nel Regno Unito.',
        },
        {
          id: 'investor-extensions',
          title: 'Rinnovi Tier 1 (Investor) e ILR',
          category: 'work',
          summary: 'Supporto per rinnovi e residenza permanente per titolari attuali di visto Tier 1 (Investor).',
        },
        {
          id: 'family-visas',
          title: 'Visti Familiari e Coniuge / Partner',
          category: 'family',
          summary: 'Ricongiungimento con coniuge, fidanzato/a, partner o familiare residente o cittadino britannico.',
        },
        {
          id: 'uk-ancestry',
          title: 'Visto UK Ancestry',
          category: 'family',
          summary: 'Percorso quinquennale per cittadini del Commonwealth con almeno un nonno nato nel Regno Unito.',
        },
        {
          id: 'parent-child-student',
          title: 'Visto Genitore di Studente Minore',
          category: 'family',
          summary: 'Consente a un genitore di vivere nel Regno Unito mentre assiste un figlio iscritto a una scuola privata.',
        },
        {
          id: 'student-visa',
          title: 'Visto per Studio (Student)',
          category: 'study',
          summary: 'Preparazione completa della domanda per università e programmi accademici accreditati nel Regno Unito.',
        },
        {
          id: 'graduate-visa',
          title: 'Visto Graduate',
          category: 'study',
          summary: 'Permesso di lavoro post-laurea per studenti internazionali che completano un titolo nel Regno Unito.',
        },
        {
          id: 'youth-mobility',
          title: 'Visto Youth Mobility Scheme',
          category: 'study',
          summary: 'Programma biennale di scambio culturale e lavorativo per giovani adulti dei paesi aderenti.',
        },
        {
          id: 'returning-resident',
          title: 'Visto Returning Resident',
          category: 'visit',
          summary: 'Per ex titolari di residenza permanente che rientrano nel Regno Unito dopo un lungo periodo all’estero.',
        },
        {
          id: 'visitor-visa',
          title: 'Visto Turistico / Visitatore',
          category: 'visit',
          summary: 'Turismo, visite familiari e brevi impegni commerciali consentiti nel Regno Unito.',
        },
      ],
      immigrationIntro:
        'Forniamo un’ampia gamma di servizi per supportarvi nell’immigrazione nel Regno Unito con assistenza professionale in ogni fase.',
      immigrationPillars: [
        {
          id: 'sponsor-licence',
          title: 'Sponsor Licence e Conformità',
          description: 'Consulenza aziendale completa per datori di lavoro britannici che assumono talenti internazionali.',
          bullets: [
            'Audit di conformità degli obblighi dello sponsor pre e post licenza',
            'Preparazione e presentazione della domanda di Sponsor Licence',
            'Supporto continuo sugli obblighi di archiviazione Home Office',
          ],
        },
        {
          id: 'work-visas',
          title: 'Visti Aziendali e di Lavoro',
          description: 'Gestione strutturata di visti lavorativi per professionisti e team aziendali.',
          bullets: [
            'Domande e rinnovi per visto Skilled Worker',
            'Visti Global Business Mobility per trasferimenti internazionali',
            'Pratiche per visto Health and Care Worker',
          ],
        },
        {
          id: 'settlement-citizenship',
          title: 'Residenza Permanente e Cittadinanza',
          description: 'Stabilità di lungo periodo e naturalizzazione nel Regno Unito.',
          bullets: [
            'Preparazione e invio per Indefinite Leave to Remain (ILR)',
            'Domande di cittadinanza britannica',
            'Assistenza per EU Settlement Scheme (EUSS)',
          ],
        },
      ],
      relocationIntro:
        'Offriamo servizi pratici dopo l’ottenimento del visto per facilitare il trasferimento nel Regno Unito e l’ambientamento.',
      relocationPillars: [
        {
          id: 'property-relocation',
          title: 'Affitto e Acquisto Immobili',
          description: 'Assistenza dedicata per trovare la giusta abitazione nel Regno Unito.',
          bullets: [
            'Ricerca immobiliare mirata alle esigenze familiari',
            'Organizzazione e coordinamento delle visite',
            'Trattative con agenzie/proprietari e gestione contrattuale',
          ],
        },
        {
          id: 'uk-banking',
          title: 'Apertura Conto Bancario UK',
          description: 'Supporto guidato presso banche retail e private nel Regno Unito.',
          bullets: [
            'Consulenza sulla scelta della banca più adatta',
            'Preparazione e verifica dei documenti KYC e di indirizzo',
            'Accompagnamento personale all’appuntamento in filiale',
          ],
        },
        {
          id: 'education-consulting',
          title: 'Consulenza Scolastica e Universitaria',
          description: 'Pianificazione accademica su misura per famiglie e studenti.',
          bullets: [
            'Scelta di scuole, college o università nel Regno Unito',
            'Gestione del processo e delle scadenze di ammissione',
            'Preparazione della documentazione scolastica e di tutela',
          ],
        },
      ],
      requestSupport: 'Richiedi Supporto',
    },
    testimonials: {
      eyebrow: 'Esperienze dei Clienti',
      title: 'Recensioni',
      subtitle: 'Testimonianze di clienti assistiti per visti Skilled Worker, Partner, Coniuge e Genitore.',
      leaveReviewCta: 'Lascia una recensione',
      verifiedTag: 'Recensione Cliente',
      pendingNotice: 'Grazie — la tua recensione è stata registrata e messa in coda per la pubblicazione.',
      prevLabel: 'Recensione precedente',
      nextLabel: 'Recensione successiva',
      items: [
        {
          id: 'graeme',
          author: 'Graeme',
          visaType: 'Visto Partner',
          quote:
            'Daria ci ha aiutato a redigere, organizzare e verificare tutta la documentazione per il visto britannico della mia fidanzata. Paziente, professionale e rapida nel rispondere: la consiglio vivamente.',
        },
        {
          id: 'dan',
          author: 'Dan',
          visaType: 'Visto Skilled Worker',
          quote:
            'Volevo ringraziarvi per aver reso l’intero processo così semplice ed efficiente; vi consiglierò sicuramente ad altri clienti per lo splendido lavoro svolto.',
        },
        {
          id: 'julia',
          author: 'Julia',
          visaType: 'Visto Genitore',
          quote:
            'Grazie mille per aver risolto il mio visto così velocemente. Mi avete reso la vita molto più semplice. È un piacere lavorare con professionisti così preparati.',
        },
        {
          id: 'ferenc',
          author: 'Ferenc',
          visaType: 'Visto Partner',
          quote: 'Dasha, grazie mille per il tuo aiuto con la pratica! Ti auguro tutto il meglio.',
        },
        {
          id: 'evelin',
          author: 'Evelin',
          visaType: 'Visto Coniuge',
          quote:
            'Ciao Dasha, siamo felicissimi di leggere questa splendida notizia!!! Grazie per tutto l’aiuto ricevuto durante l’intero percorso.',
        },
      ],
    },
    consultationSection: {
      eyebrow: 'Consulenza Privata',
      title: 'Prenota una consulenza',
      subtitle:
        'Condividi qualche dettaglio sui tuoi progetti nel Regno Unito e i nostri specialisti ti risponderanno con i prossimi passi.',
      emailLabel: 'Email Diretta',
      copyEmail: 'Copia',
      copiedEmail: 'Copiato',
      telegramLabel: 'Canale e Contatto Telegram',
      telegramCta: 'Scrivi su Telegram',
      expectTitle: 'Come procediamo',
      expectItems: [
        'Valutazione iniziale del visto o obiettivo di trasferimento',
        'Quadro chiaro dei requisiti e dei documenti necessari',
        'Tempistica personalizzata dalla domanda all’arrivo nel Regno Unito',
      ],
      form: {
        nameLabel: 'Nome Completo',
        namePlaceholder: 'Il tuo nome e cognome',
        emailLabel: 'Indirizzo Email',
        emailPlaceholder: 'nome@esempio.com',
        phoneLabel: 'Numero di Telefono',
        interestLabel: 'Servizio o Tipo di Visto',
        interestPlaceholder: 'Consulenza generale immigrazione UK',
        notesLabel: 'Breve Contesto (opzionale)',
        notesPlaceholder: 'Data prevista di trasferimento, paese attuale o domande…',
        submitButton: 'Richiedi Consulenza',
        requiredError: 'Inserisci nome, indirizzo email e numero di telefono.',
        emailError: 'Inserisci un indirizzo email valido.',
        successTitle: 'Richiesta di consulenza ricevuta',
        successBody:
          'Grazie. Abbiamo registrato la tua richiesta e ti contatteremo a breve via email o telefono. Per urgenze puoi scriverci su Telegram o a info@imgbr.co.uk.',
        sendAnother: 'Invia un’altra richiesta',
      },
    },
    consultationModal: {
      eyebrow: 'Prenota Consulenza',
      title: 'Parla con un consulente',
      subtitle: 'Lascia i tuoi recapiti e il nostro team ti contatterà per il tuo progetto nel Regno Unito.',
      selectedRoutePrefix: 'Percorso selezionato:',
      closeLabel: 'Chiudi finestra consulenza',
      submitButton: 'Invia Richiesta',
    },
    reviewModal: {
      eyebrow: 'Opinione Cliente',
      title: 'Lascia una recensione',
      subtitle: 'Condividi la tua esperienza con ImmiGreatBritain per il tuo visto o trasferimento.',
      ratingLabel: 'Valutazione complessiva',
      ratingScale: ['Da migliorare', 'Eccellente'],
      nameLabel: 'Il tuo Nome',
      namePlaceholder: 'Nome o iniziali',
      emailLabel: 'Indirizzo Email',
      emailPlaceholder: 'nome@esempio.com',
      visaLabel: 'Tipo di Visto o Servizio',
      visaPlaceholder: 'Es. Visto Skilled Worker, Visto Partner',
      reviewLabel: 'La tua Recensione',
      reviewPlaceholder: 'Racconta come il nostro team ha supportato la tua pratica…',
      submitButton: 'Invia Recensione',
      closeLabel: 'Chiudi finestra recensione',
      requiredError: 'Seleziona un punteggio e compila nome, email e recensione.',
      successTitle: 'Grazie per la tua recensione',
      successBody: 'La tua recensione è stata inviata. Apprezziamo il tempo dedicato a condividere la tua esperienza.',
      doneButton: 'Chiudi',
    },
    homeOffice: {
      eyebrow: 'Feed Ufficiale UKVI / GOV.UK',
      title: 'Aggiornamenti live Home Office',
      subtitle:
        'Ultime pubblicazioni e linee guida ufficiali recuperate direttamente da UK Visas and Immigration (GOV.UK).',
      liveBadge: 'GOV.UK Live',
      loadingText: 'Caricamento aggiornamenti ufficiali GOV.UK…',
      errorFallbackText: 'Feed live temporaneamente non disponibile — accedi direttamente alle risorse ufficiali GOV.UK.',
      viewOnGovUk: 'Leggi su GOV.UK',
      quickLinksTitle: 'Strumenti Ufficiali Home Office',
      quickLinks: [
        {
          label: 'Tempi di Elaborazione Visti',
          href: 'https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk',
        },
        {
          label: 'Registro Sponsor Autorizzati',
          href: 'https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers',
        },
        {
          label: 'Tariffe Visti e IHS',
          href: 'https://www.gov.uk/visa-fees',
        },
        {
          label: 'Regole sull’Immigrazione',
          href: 'https://www.gov.uk/guidance/immigration-rules',
        },
      ],
    },
    legal: {
      privacyLabel: 'Informativa Privacy',
      termsLabel: 'Termini di Servizio',
      closeLabel: 'Chiudi informativa legale',
      privacyTitle: 'Informativa sulla Privacy',
      privacySections: [
        {
          heading: 'Dati Raccolti',
          body: 'Quando invii una richiesta di consulenza o una recensione su ImmiGreatBritain, raccogliamo i dati di contatto forniti volontariamente (nome, email, telefono e servizio selezionato).',
        },
        {
          heading: 'Finalità del Trattamento',
          body: 'I dati vengono utilizzati esclusivamente per rispondere alla tua richiesta, valutare la pratica di visto o trasferimento e comunicare con te.',
        },
        {
          heading: 'Richieste sui Dati',
          body: 'Per accedere, modificare o cancellare i dati inviati puoi scrivere a info@imgbr.co.uk.',
        },
      ],
      termsTitle: 'Termini di Servizio',
      termsSections: [
        {
          heading: 'Scopo Informativo',
          body: 'I contenuti pubblicati su imgbr.co.uk illustrano i servizi offerti da ImmiGreatBritain e non costituiscono consulenza legale formale prima di un incarico concordato.',
        },
        {
          heading: 'Incarico e Consulenza',
          body: 'La preparazione formale della domanda inizia solo dopo una valutazione individuale e la conferma dell’incarico.',
        },
        {
          heading: 'Contatti',
          body: 'Per qualsiasi domanda su questi termini scrivere a info@imgbr.co.uk.',
        },
      ],
    },
    footer: {
      description: 'Assistenza personalizzata per visti, immigrazione e trasferimento nel Regno Unito dalla strategia iniziale alla residenza.',
      navigationTitle: 'Sezioni',
      contactTitle: 'Contatti',
      copyright: '© 2026 ImmiGreatBritain. Tutti i diritti riservati.',
      backToTop: 'Torna su',
    },
    phoneInput: {
      selectCountry: 'Seleziona prefisso internazionale',
      searchCountry: 'Cerca paese o prefisso…',
      noResults: 'Nessun paese trovato',
    },
  },

  fr: {
    meta: {
      title: 'ImmiGreatBritain — Visas, Immigration et Relocalisation au Royaume-Uni',
      description:
        'Accompagnement juridique complet pour vos visas, votre immigration et votre installation au Royaume-Uni, de la demande initiale à la citoyenneté britannique.',
    },
    brand: {
      name: 'ImmiGreatBritain',
      tagline: 'Visas · Immigration · Relocalisation UK',
      email: 'info@imgbr.co.uk',
      telegramUrl: 'https://t.me/immigreatbritain',
      telegramHandle: '@immigreatbritain',
    },
    nav: {
      about: 'À propos',
      services: 'Services',
      process: 'Processus',
      testimonials: 'Avis',
      contact: 'Contact',
      consultationCta: 'Consultation',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
      switchToDark: 'Passer au mode sombre',
      switchToLight: 'Passer au mode clair',
    },
    hero: {
      eyebrow: 'Royaume-Uni · Conseil & Relocalisation',
      title: 'Visas et immigration au Royaume-Uni',
      subtitle:
        'Accompagnement juridique complet à chaque étape de votre immigration au Royaume-Uni — de l’obtention et du renouvellement de visa jusqu’à la résidence permanente et la citoyenneté.',
      emailPlaceholder: 'nom@exemple.com',
      ctaButton: 'Demander un Conseil',
      directNote: 'Contact direct : info@imgbr.co.uk ou Telegram.',
      imageAlt: 'Illustration éditoriale avec passeport, validation de visa, trajet aérien et silhouette de Londres',
      scopeBar: ['Visas', 'Immigration', 'Relocalisation'],
      exploreRoutesCta: 'Découvrir les visas britanniques',
    },
    about: {
      eyebrow: 'Le Cabinet',
      title: 'À propos',
      paragraphs: [
        'Basés au Royaume-Uni, nous répondons à l’ensemble de vos besoins en matière d’immigration et de relocalisation en élaborant une stratégie personnalisée adaptée à vos projets.',
        'Nos spécialistes attentifs prennent en charge la préparation et le dépôt de vos dossiers de bout en bout, avec un accompagnement post-visa pour le logement et la scolarité.',
        'Nos clients nous font confiance pour garantir un processus fluide et maîtrisé qui assure le succès de leur installation au Royaume-Uni.',
      ],
      imageAlt: 'Illustration éditoriale reliant dossier de visa britannique, logement, banque et éducation',
      caption: 'Stratégie juridique sur mesure alliée à un accompagnement pratique au Royaume-Uni.',
      highlights: ['Stratégie Personnalisée', 'Dossiers Clés en Main', 'Aide à l’Installation UK'],
    },
    process: {
      eyebrow: 'Notre Méthode',
      title: 'Une clarté structurée à chaque étape',
      steps: [
        {
          number: '01',
          title: 'Consultation & Stratégie',
          description:
            'Nous analysons votre situation, vos délais et votre éligibilité pour définir le parcours migratoire idéal au Royaume-Uni.',
        },
        {
          number: '02',
          title: 'Préparation du Dossier',
          description:
            'Rédaction, organisation et vérification rigoureuse de chaque pièce justificative avant le dépôt.',
        },
        {
          number: '03',
          title: 'Dépôt & Suivi',
          description:
            'Gestion complète de votre demande de visa, Sponsor Licence, Indefinite Leave to Remain ou naturalisation.',
        },
        {
          number: '04',
          title: 'Arrivée & Installation',
          description:
            'Accompagnement pratique pour la recherche de logement, l’ouverture de compte bancaire et la scolarisation.',
        },
      ],
    },
    services: {
      eyebrow: 'Nos Services',
      title: 'Précision juridique : visas, résidence et installation',
      subtitle:
        'Explorez chaque catégorie de visa britannique, la conformité des employeurs sponsors ou l’aide à l’installation.',
      tabs: {
        visas: 'Visas UK',
        immigration: 'Immigration & Résidence',
        relocation: 'Services d’Installation',
      },
      visaFilters: {
        all: 'Tous les visas',
        work: 'Travail & Entreprise',
        family: 'Famille & Ascendance',
        study: 'Études & Jeunes',
        visit: 'Visite & Retour',
      },
      searchPlaceholder: 'Filtrer (ex. Skilled, Partner)…',
      emptySearch: 'Aucun visa ne correspond à votre recherche.',
      resetSearch: 'Réinitialiser',
      discussRoute: 'Discuter de ce visa',
      visasIntro:
        'Nous vous accompagnons dans la préparation de vos demandes de visa selon votre objectif, avec tout le nécessaire pour réussir votre installation au Royaume-Uni.',
      visas: [
        {
          id: 'skilled-worker',
          title: 'Visa Skilled Worker',
          category: 'work',
          summary: 'Visa de travail sponsorisé par un employeur britannique titulaire d’une licence de sponsor.',
        },
        {
          id: 'global-talent',
          title: 'Visa Global Talent',
          category: 'work',
          summary: 'Pour les leaders et talents émergents en recherche, académie, arts, culture et tech numérique.',
        },
        {
          id: 'innovator-founder',
          title: 'Visa Innovator Founder',
          category: 'work',
          summary: 'Pour les entrepreneurs créant une entreprise innovante, viable et évolutive au Royaume-Uni.',
        },
        {
          id: 'government-authorised-exchange',
          title: 'Government Authorised Exchange (Travail Temporaire)',
          category: 'work',
          summary: 'Programmes d’échange agréés pour stages, formations, recherches ou bourses.',
        },
        {
          id: 'overseas-domestic-worker',
          title: 'Visa Overseas Domestic Worker',
          category: 'work',
          summary: 'Accompagnement du personnel de maison accompagnant son employeur lors de séjours au Royaume-Uni.',
        },
        {
          id: 'investor-extensions',
          title: 'Prolongations Tier 1 (Investor) & ILR',
          category: 'work',
          summary: 'Renouvellement et résidence permanente pour les détenteurs actuels du visa Tier 1 (Investor).',
        },
        {
          id: 'family-visas',
          title: 'Visas Famille & Conjoint / Partenaire',
          category: 'family',
          summary: 'Rejoindre un conjoint, fiancé(e), partenaire ou proche britannique ou résident permanent.',
        },
        {
          id: 'uk-ancestry',
          title: 'Visa UK Ancestry',
          category: 'family',
          summary: 'Parcours de cinq ans pour les citoyens du Commonwealth ayant un grand-parent né au Royaume-Uni.',
        },
        {
          id: 'parent-child-student',
          title: 'Visa Parent d’Enfant Étudiant',
          category: 'family',
          summary: 'Permet à un parent de résider au Royaume-Uni pour accompagner un enfant scolarisé en école privée.',
        },
        {
          id: 'student-visa',
          title: 'Visa Étudiant (Student)',
          category: 'study',
          summary: 'Préparation complète des dossiers pour universités et établissements accrédités au Royaume-Uni.',
        },
        {
          id: 'graduate-visa',
          title: 'Visa Graduate',
          category: 'study',
          summary: 'Autorisation de travail post-diplôme pour les diplômés internationaux d’universités britanniques.',
        },
        {
          id: 'youth-mobility',
          title: 'Visa Youth Mobility Scheme',
          category: 'study',
          summary: 'Programme d’échange culturel et professionnel de deux ans pour les jeunes des pays partenaires.',
        },
        {
          id: 'returning-resident',
          title: 'Visa Returning Resident',
          category: 'visit',
          summary: 'Pour les anciens résidents permanents souhaitant se réinstaller après un long séjour à l’étranger.',
        },
        {
          id: 'visitor-visa',
          title: 'Visa Visiteur / Tourisme',
          category: 'visit',
          summary: 'Tourisme, visites familiales et courts déplacements professionnels autorisés au Royaume-Uni.',
        },
      ],
      immigrationIntro:
        'Nous offrons un large éventail de services d’immigration avec un accompagnement professionnel à chaque étape.',
      immigrationPillars: [
        {
          id: 'sponsor-licence',
          title: 'Sponsor Licence & Conformité',
          description: 'Conseil complet aux employeurs britanniques recrutant des talents internationaux.',
          bullets: [
            'Audit de conformité des obligations de sponsor avant et après agrément',
            'Préparation et dépôt de la demande de Sponsor Licence',
            'Suivi des obligations d’archivage auprès du Home Office',
          ],
        },
        {
          id: 'work-visas',
          title: 'Visas Entreprise & Travail',
          description: 'Dossiers structurés de permis de travail pour particuliers et équipes.',
          bullets: [
            'Demandes et prolongations de visa Skilled Worker',
            'Visas Global Business Mobility pour mobilités intra-groupe',
            'Dossiers de visa Health and Care Worker',
          ],
        },
        {
          id: 'settlement-citizenship',
          title: 'Résidence Permanente & Citoyenneté',
          description: 'Sécurisation du statut à long terme et naturalisation britannique.',
          bullets: [
            'Préparation et dépôt d’Indefinite Leave to Remain (ILR)',
            'Demandes de citoyenneté britannique',
            'Accompagnement EU Settlement Scheme (EUSS)',
          ],
        },
      ],
      relocationIntro:
        'Nous proposons des services pratiques après l’obtention de votre visa pour faciliter votre installation au Royaume-Uni.',
      relocationPillars: [
        {
          id: 'property-relocation',
          title: 'Location & Achat Immobilier',
          description: 'Accompagnement dédié pour trouver le logement idéal au Royaume-Uni.',
          bullets: [
            'Recherche immobilière ciblée selon vos critères familiaux',
            'Organisation et coordination des visites',
            'Négociations avec agences/bailleurs et formalités de bail ou d’achat',
          ],
        },
        {
          id: 'uk-banking',
          title: 'Ouverture de Compte Bancaire UK',
          description: 'Assistance personnalisée auprès des banques britanniques.',
          bullets: [
            'Conseil dans le choix de l’établissement bancaire adapté',
            'Préparation et vérification des justificatifs KYC et de domicile',
            'Accompagnement physique lors du rendez-vous en banque',
          ],
        },
        {
          id: 'education-consulting',
          title: 'Conseil en Éducation',
          description: 'Orientation scolaire et universitaire pour familles et étudiants.',
          bullets: [
            'Sélection d’écoles, collèges ou universités britanniques adaptés',
            'Gestion du calendrier et du dossier d’admission',
            'Préparation des pièces académiques et de tutelle',
          ],
        },
      ],
      requestSupport: 'Demander un Accompagnement',
    },
    testimonials: {
      eyebrow: 'Retours Clients',
      title: 'Témoignages',
      subtitle: 'Témoignages de clients accompagnés pour des visas Skilled Worker, Partner, Conjoint et Parent.',
      leaveReviewCta: 'Laisser un avis',
      verifiedTag: 'Avis Client',
      pendingNotice: 'Merci — votre avis a bien été enregistré pour publication.',
      prevLabel: 'Avis précédent',
      nextLabel: 'Avis suivant',
      items: [
        {
          id: 'graeme',
          author: 'Graeme',
          visaType: 'Visa Partner',
          quote:
            'Daria a rédigé, organisé et vérifié toute la documentation requise pour le visa britannique de ma fiancée. Patiente, professionnelle et réactive, elle a su nous rassurer pleinement. Je la recommande sans réserve.',
        },
        {
          id: 'dan',
          author: 'Dan',
          visaType: 'Visa Skilled Worker',
          quote:
            'Je voulais simplement vous dire que vous avez rendu toute la démarche si simple et efficace que je vous recommanderai à d’autres clients.',
        },
        {
          id: 'julia',
          author: 'Julia',
          visaType: 'Visa Parent',
          quote:
            'Merci infiniment d’avoir réglé mon visa si rapidement. Vous m’avez grandement facilité la vie. C’est un vrai plaisir de travailler avec une équipe aussi compétente.',
        },
        {
          id: 'ferenc',
          author: 'Ferenc',
          visaType: 'Visa Partner',
          quote: 'Dasha, merci beaucoup pour ton aide précieuse sur le dossier ! Tous mes vœux.',
        },
        {
          id: 'evelin',
          author: 'Evelin',
          visaType: 'Visa Conjoint',
          quote:
            'Bonjour Dasha, nous sommes ravis de cette excellente nouvelle !!! Merci pour toute votre aide tout au long du processus.',
        },
      ],
    },
    consultationSection: {
      eyebrow: 'Consultation Privée',
      title: 'Planifier une consultation',
      subtitle:
        'Partagez quelques précisions sur votre projet au Royaume-Uni et nos spécialistes vous répondront avec des étapes claires.',
      emailLabel: 'Email Direct',
      copyEmail: 'Copier',
      copiedEmail: 'Copié',
      telegramLabel: 'Canal et Contact Telegram',
      telegramCta: 'Écrire sur Telegram',
      expectTitle: 'Les prochaines étapes',
      expectItems: [
        'Analyse initiale de votre objectif de visa ou de relocalisation',
        'Présentation claire des critères d’éligibilité et justificatifs',
        'Calendrier sur mesure jusqu’à votre arrivée au Royaume-Uni',
      ],
      form: {
        nameLabel: 'Nom Complet',
        namePlaceholder: 'Votre nom et prénom',
        emailLabel: 'Adresse Email',
        emailPlaceholder: 'nom@exemple.com',
        phoneLabel: 'Numéro de Téléphone',
        interestLabel: 'Service ou Visa Souhaité',
        interestPlaceholder: 'Consultation générale immigration UK',
        notesLabel: 'Précisions (facultatif)',
        notesPlaceholder: 'Date envisagée, pays actuel ou questions…',
        submitButton: 'Demander une Consultation',
        requiredError: 'Veuillez renseigner votre nom, votre email et votre numéro de téléphone.',
        emailError: 'Veuillez saisir une adresse email valide.',
        successTitle: 'Demande de consultation reçue',
        successBody:
          'Merci. Votre demande a bien été enregistrée et nous vous répondrons rapidement par email ou téléphone. Vous pouvez aussi nous joindre sur Telegram ou à info@imgbr.co.uk.',
        sendAnother: 'Envoyer une autre demande',
      },
    },
    consultationModal: {
      eyebrow: 'Prendre Rendez-vous',
      title: 'Échanger avec un conseiller',
      subtitle: 'Laissez vos coordonnées et notre équipe vous contactera au sujet de votre projet au Royaume-Uni.',
      selectedRoutePrefix: 'Parcours sélectionné :',
      closeLabel: 'Fermer la fenêtre de consultation',
      submitButton: 'Envoyer la Demande',
    },
    reviewModal: {
      eyebrow: 'Avis Client',
      title: 'Laisser un avis',
      subtitle: 'Partagez votre expérience avec ImmiGreatBritain lors de votre visa ou relocalisation.',
      ratingLabel: 'Évaluation globale',
      ratingScale: ['À améliorer', 'Excellent'],
      nameLabel: 'Votre Nom',
      namePlaceholder: 'Prénom ou initiales',
      emailLabel: 'Adresse Email',
      emailPlaceholder: 'nom@exemple.com',
      visaLabel: 'Type de Visa ou Service',
      visaPlaceholder: 'Ex. Visa Skilled Worker, Visa Partner',
      reviewLabel: 'Votre Avis',
      reviewPlaceholder: 'Expliquez comment notre équipe vous a accompagné…',
      submitButton: 'Publier l’Avis',
      closeLabel: 'Fermer la fenêtre d’avis',
      requiredError: 'Veuillez choisir une note et renseigner votre nom, email et avis.',
      successTitle: 'Merci pour votre avis',
      successBody: 'Votre témoignage a bien été enregistré. Nous vous remercions d’avoir partagé votre expérience.',
      doneButton: 'Fermer',
    },
    homeOffice: {
      eyebrow: 'Flux Officiel UKVI / GOV.UK',
      title: 'Actualités Home Office en direct',
      subtitle:
        'Dernières publications officielles récupérées en direct auprès de UK Visas and Immigration (GOV.UK).',
      liveBadge: 'GOV.UK Live',
      loadingText: 'Chargement des actualités officielles GOV.UK…',
      errorFallbackText: 'Flux en direct indisponible momentanément — accédez directement aux ressources officielles GOV.UK.',
      viewOnGovUk: 'Lire sur GOV.UK',
      quickLinksTitle: 'Accès Directs Home Office',
      quickLinks: [
        {
          label: 'Délais de Traitement',
          href: 'https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk',
        },
        {
          label: 'Registre des Sponsors',
          href: 'https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers',
        },
        {
          label: 'Tarifs Visas & IHS',
          href: 'https://www.gov.uk/visa-fees',
        },
        {
          label: 'Règles d’Immigration',
          href: 'https://www.gov.uk/guidance/immigration-rules',
        },
      ],
    },
    legal: {
      privacyLabel: 'Confidentialité',
      termsLabel: 'Conditions d’Utilisation',
      closeLabel: 'Fermer les mentions légales',
      privacyTitle: 'Politique de Confidentialité',
      privacySections: [
        {
          heading: 'Données Collectées',
          body: 'Lorsque vous soumettez une demande de consultation ou un avis sur ImmiGreatBritain, nous collectons les coordonnées fournies volontairement (nom, email, téléphone et service choisi).',
        },
        {
          heading: 'Utilisation des Données',
          body: 'Vos informations servent uniquement à répondre à votre demande, évaluer votre projet de visa ou d’installation et communiquer avec vous.',
        },
        {
          heading: 'Vos Droits',
          body: 'Pour accéder, rectifier ou supprimer vos données, écrivez à info@imgbr.co.uk.',
        },
      ],
      termsTitle: 'Conditions d’Utilisation',
      termsSections: [
        {
          heading: 'Caractère Informatif',
          body: 'Les informations publiées sur imgbr.co.uk présentent les services d’ImmiGreatBritain et ne constituent pas un avis juridique formel avant la conclusion d’un mandat.',
        },
        {
          heading: 'Accompagnement',
          body: 'La préparation officielle du dossier débute après une évaluation individuelle et l’acceptation du périmètre convenu.',
        },
        {
          heading: 'Contact',
          body: 'Pour toute question concernant ces conditions, contactez info@imgbr.co.uk.',
        },
      ],
    },
    footer: {
      description: 'Accompagnement personnalisé pour visas, immigration et installation au Royaume-Uni.',
      navigationTitle: 'Navigation',
      contactTitle: 'Contact',
      copyright: '© 2026 ImmiGreatBritain. Tous droits réservés.',
      backToTop: 'Haut de page',
    },
    phoneInput: {
      selectCountry: 'Choisir l’indicatif téléphonique',
      searchCountry: 'Rechercher un pays ou indicatif…',
      noResults: 'Aucun pays trouvé',
    },
  },
};
