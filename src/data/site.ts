export type Locale = 'fa' | 'en';

export interface ProjectItem {
  id: string;
  name: string;
  category: Record<Locale, string>;
  summary: Record<Locale, string>;
  url: Record<Locale, string>;
  external: boolean;
  domainLabel: string;
}

export const COMPANY = {
  brand: {
    fa: 'آرشید تک',
    en: 'Arshid Tech',
  },
  tagline: {
    fa: 'توسعه نرم‌افزارهای عمودی و افقی برای حل چالش‌های واقعی حوزه سلامت و ارتقای کیفیت خدمات درمانی و آموزشی.',
    en: 'Building vertical and horizontal software designed to solve real healthcare challenges and elevate the quality of care.',
  },
  email: 'info@arshid.tech',
  telegramChannel: 'https://t.me/arshid_technology',
  telegramDirect: 'https://t.me/arshid_technology?direct',
  siteUrl: 'https://arshid.tech',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'geriapharm',
    name: 'GeriaPharm',
    category: {
      fa: 'مرجع بالینی سالمندان',
      en: 'Geriatric Clinical Reference',
    },
    summary: {
      fa: 'مرجع فارسی دارودرمانی سالمندان با قابلیت مطالعه آفلاین، ابزار بررسی نسخه و پنل مدیریت یکپارچه.',
      en: 'Persian geriatric pharmacotherapy reference built with offline access, structured prescription review, and an integrated administration panel.',
    },
    url: {
      fa: 'https://geriapharm.arshid.tech/',
      en: 'https://geriapharm.arshid.tech/',
    },
    external: true,
    domainLabel: 'geriapharm.arshid.tech',
  },
  {
    id: 'antibioticplay',
    name: 'AntibioticPlay',
    category: {
      fa: 'آموزش دیجیتال داروسازی',
      en: 'Pharmacy Education',
    },
    summary: {
      fa: 'پلتفرم وب بازی‌وارسازی‌شده (PWA) برای یادگیری و تمرین آنتی‌بیوتیک‌ها، دوزاژ، مکانیسم اثر و دسته‌بندی دارویی.',
      en: 'Gamified web platform helping pharmacy students practice antibiotic selection, dosing, mechanisms of action, and classifications.',
    },
    url: {
      fa: 'https://antibioticplay.arshid.tech/',
      en: 'https://antibioticplay.arshid.tech/',
    },
    external: true,
    domainLabel: 'antibioticplay.arshid.tech',
  },
  {
    id: 'pharmacochem',
    name: 'Pharmacochem',
    category: {
      fa: 'بازی آموزشی جدی',
      en: 'Serious Game',
    },
    summary: {
      fa: 'شبیه‌ساز اتاق فرار مجازی برای تدریس شیمی دارویی؛ توسعه‌یافته بر اساس طرح پژوهشی دانشکده داروسازی دانشگاه علوم پزشکی البرز.',
      en: 'Virtual escape-room serious game for medicinal chemistry education, developed from a research initiative at Alborz University of Medical Sciences.',
    },
    url: {
      fa: 'https://pharmacochem.arshid.tech/',
      en: 'https://pharmacochem.arshid.tech/',
    },
    external: true,
    domainLabel: 'pharmacochem.arshid.tech',
  },
  {
    id: 'hamrah-iv',
    name: 'Hamrah-IV',
    category: {
      fa: 'اپلیکیشن موبایل بالینی',
      en: 'Mobile Clinical Tool',
    },
    summary: {
      fa: 'اپلیکیشن موبایل فارسی و آفلاین برای بررسی سازگاری داروهای تزریقی وریدی (IV Compatibility) در محیط‌های بیمارستانی.',
      en: 'Offline-first Persian mobile application for checking intravenous (IV) drug compatibility at the point of care.',
    },
    url: {
      fa: '/products/hamrah-iv/',
      en: '/en/products/hamrah-iv/',
    },
    external: false,
    domainLabel: 'hamrah-iv.arshid.tech',
  },
];

export const CONTENT = {
  fa: {
    nav: {
      home: 'خانه',
      philosophy: 'فلسفه ما',
      portfolio: 'محصولات',
      blog: 'وبلاگ',
      contact: 'تماس',
      cta: 'تماس با ما',
      switchLang: 'English',
    },
    hero: {
      titleMain: 'فناوری سلامت،',
      titleAccent: 'ساخته‌شده برای ماندگاری',
      p1: 'حوزه سلامت همچنان با چالش‌های حل‌نشده بسیاری روبه‌رو است. در آرشید تک، نرم‌افزارهایی می‌سازیم که به کادر درمان، دانشجویان و بیماران کمک می‌کند خدمات دقیق‌تر و باکیفیت‌تری تجربه کنند.',
      p2: 'ما بر ساخت محصولات نرم‌افزاری عمودی (Vertical SaaS) و ابزارهای افقی (Horizontal SaaS) تمرکز داریم تا شکاف فناوری در سلامت را قدم‌به‌قدم و به‌صورت پایدار پر کنیم.',
      primaryCta: 'فلسفه و رویکرد ما',
      secondaryCta: 'مشاهده محصولات ما',
    },
    howItWorks: {
      frameLabel: 'نحوه کار ما',
      frameFooter: 'طراحی‌شده برای سلامت — ساخته‌شده برای ماندگاری',
      steps: [
        {
          title: 'شناسایی چالش‌های واقعی',
          desc: 'شروع از گلوگاه‌های واقعی بالینی و آموزشی',
        },
        {
          title: 'توسعه راهکارهای عمودی و افقی',
          desc: 'ساخت نرم‌افزارهای تخصصی و زیرساخت‌های مشترک',
        },
        {
          title: 'معماری پایدار و قابل اتکا',
          desc: 'سرعت، دقت داده و دسترسی آفلاین در لحظه نیاز',
        },
        {
          title: 'ارتقای مستمر کیفیت خدمات',
          desc: 'بهبود تدریجی و اثرگذار برای کادر درمان و مردم',
        },
      ],
      eyebrow: 'چرا آرشید تک',
      title: 'پر کردن شکاف فناوری در حوزه سلامت',
      p1: 'حوزه سلامت در بهره‌گیری از نرم‌افزارهای مدرن هنوز فاصله زیادی با ظرفیت واقعی خود دارد. بسیاری از فرآیندهای روزمره درمانی، دارویی و آموزشی همچنان بدون ابزارهای دقیق و قابل اتکا پیش می‌روند.',
      p2: 'در آرشید تک باور داریم که با طراحی هدفمند نرم‌افزارهای عمودی و افقی می‌توان این فاصله را به‌مرور کم کرد و کیفیت خدمات سلامت را برای مردم و متخصصان به‌شکل ملموسی ارتقا داد.',
      checks: [
        {
          title: 'تمرکز بر مسائل واقعی سلامت',
          desc: 'هر محصول برای حل یک نیاز مشخص بالینی، دارویی یا آموزشی طراحی می‌شود.',
        },
        {
          title: 'همگرایی راهکارهای عمودی و افقی',
          desc: 'از ابزارهای فوق‌تخصصی داروسازی تا پلتفرم‌های قابل گسترش در کل زنجیره سلامت.',
        },
        {
          title: 'نگاه بلندمدت به کیفیت و پایداری',
          desc: 'نرم‌افزار سلامت باید سال‌ها بدون اختلال در کنار متخصصان و مردم بماند.',
        },
      ],
    },
    approach: {
      eyebrow: 'رویکرد ما در مهندسی سلامت',
      title: 'فراتر از نرم‌افزار. ارتقای کیفیت مراقبت.',
      subtitle: 'ما به دنبال راه‌حل‌های مقطعی نیستیم. افق دید ما بهبود تدریجی و پایدار زیرساخت دیجیتال سلامت است؛ از طریق محصولاتی که اصطکاک را از دوش کادر درمان برمی‌دارند و دقت تصمیم‌گیری را بالا می‌برند.',
      cards: [
        {
          title: 'راهکارهای عمودی تخصصی (Vertical SaaS)',
          desc: 'طراحی ابزارهای دقیق برای نیازهای ویژه هر شاخه؛ از دارودرمانی سالمندان و سازگاری داروهای تزریقی تا آموزش تعاملی علوم دارویی.',
        },
        {
          title: 'زیرساخت‌ها و ابزارهای افقی (Horizontal SaaS)',
          desc: 'ساخت سامانه‌ها و ماژول‌های نرم‌افزاری قابل استفاده در مراکز مختلف سلامت برای یکپارچه‌سازی فرآیندها و کاهش خطاهای تکراری.',
        },
        {
          title: 'پایداری برای کادر درمان و مردم',
          desc: 'در حوزه سلامت، اختلال نرم‌افزار فقط یک مشکل فنی نیست بلکه ریسک است. به همین دلیل پایداری، سرعت و عملکرد آفلاین خط قرمز ماست.',
        },
      ],
    },
    quote: {
      eyebrow: 'فلسفه ما',
      quoteWhite: '«حوزه سلامت هنوز جای کار بسیار زیادی دارد.',
      quoteAqua: 'مسئولیت ما ساخت ابزارهایی است که این شکاف را پر کنند.»',
      body: 'ما معتقدیم فناوری زمانی در سلامت معنا پیدا می‌کند که به سادگی در جریان کار واقعی بنشیند، خطا را کاهش دهد و در نهایت کیفیت خدمات بهتری برای مردم فراهم کند. این مسیر یک مسابقه کوتاه نیست؛ یک تعهد بلندمدت است.',
    },
    portfolioPreview: {
      badge: 'محصولات و پلتفرم‌ها',
      titleMain: 'اکوسیستمی از نرم‌افزارهای',
      titleAccent: 'کاربردی حوزه سلامت',
      p1: 'محصولات ما حاصل تمرکز بر نیازهای واقعی داروسازان، دانشجویان علوم پزشکی و کادر درمان است. هر سامانه به‌صورت مستقل اما بر پایه یک استاندارد مهندسی مشترک توسعه یافته است.',
      openPlatform: 'ورود به سامانه',
      viewDetails: 'مشاهده جزئیات',
      allProducts: 'مشاهده صفحه محصولات',
    },
    cta: {
      title: 'آماده شروع یک همکاری هستید؟',
      subtitle: 'برای گفتگو درباره همکاری پژوهشی، استقرار محصولات یا توسعه راهکارهای جدید سلامت با ما در تماس باشید.',
      primaryBtn: 'تماس با ما',
      secondaryBtn: 'درباره فلسفه ما',
      card1Title: 'محصولات ما را ببینید',
      card1Desc: 'با پلتفرم‌ها و ابزارهای فعال آرشید تک در حوزه سلامت و داروسازی آشنا شوید.',
      card1Link: 'مشاهده محصولات',
      card2Title: 'یادداشت‌های فنی و وبلاگ',
      card2Desc: 'مطالب ما درباره معماری نرم‌افزار سلامت و فناوری‌های بالینی را بخوانید.',
      card2Link: 'ورود به وبلاگ',
    },
    philosophyPage: {
      badge: 'فلسفه ما در آرشید تک',
      heroTitleMain: 'صنعت دارو؛ یک سیستم',
      heroTitleAccent: 'اطلاعاتی و زیستی آماده تحول',
      heroLead: 'در آرشید تک، ما به صنعت دارو نه به عنوان یک زنجیره سنتی از کارخانه‌ها و انبارها، بلکه به عنوان یک سیستم اطلاعاتی و زیستی نگاه می‌کنیم که آماده یک تحول بزرگ است.',
      heroP1: 'امروزه، با وجود تمام پیشرفت‌های تکنولوژی، کشف و تولید دارو هنوز سال‌ها زمان می‌برد، هزینه‌های سرسام‌آوری دارد، زنجیره تأمینش مدام دچار کمبود می‌شود و در نهایت یک فرمول یکسان را بدون توجه به تفاوت‌های ژنتیکی به میلیون‌ها نفر تجویز می‌کند.',
      heroP2: 'ما این وضعیت را قطعی و تغییرناپذیر نمی‌دانیم.',
      pillarsTitle: 'باور مرکزی ما: دموکراتیزه کردن کشف، تولید و دسترسی به دارو',
      pillarsSubtitle: 'فلسفه ما در آرشید تک بر این پایه استوار است که فناوری باید پیچیدگی‌ها و انحصارهای غیرضروری را بشکند. ما آینده‌ای را می‌سازیم که در آن:',
      pillars: [
        {
          title: 'کشف دارو سرعت کدنویسی دارد',
          desc: 'با بهره‌گیری از هوش مصنوعی مولد و شبیه‌سازی‌های زیستی، زمان طراحی تا آزمایش یک ترکیب دارویی جدید از چند سال به چند روز و چند هفته کاهش می‌یابد تا هیچ بیماری نادری بدون درمان نماند.',
        },
        {
          title: 'هر داروساز یک سازنده است',
          desc: 'ما پلتفرم و زیرساختی فراهم می‌کنیم که داروسازان و محققان بتوانند ایده‌ها و فرمولاسیون‌های خود را بدون موانع سنگین صنعتی، سریع، استاندارد و ایمن به محصول واقعی تبدیل کنند.',
        },
        {
          title: 'تولید توزیع‌شده و شخصی‌سازی‌شده است',
          desc: 'به جای وابستگی مطلق به خطوط تولید متمرکز، مسیر را به سمت تولید در نقطه مصرف (داروخانه‌ها و در آینده دستگاه‌های هوشمند خانگی) می‌بریم؛ جایی که هر فرد بر اساس پروفایل ژنتیکی منحصربه‌فرد خود، دارویی با بیشترین اثربخشی و کمترین عوارض را دریافت می‌کند.',
        },
        {
          title: 'وفور جایگزین کمبود و گرانی می‌شود',
          desc: 'با هوشمندسازی زنجیره تأمین و حذف ناکارآمدی‌ها، واژه «کمبود دارو» از بین می‌رود و قیمت درمان به قدری رقابتی و ارزان می‌شود که دسترسی همگانی به سلامت، بدون وابستگی به بوروکراسی‌های پیچیده بیمه ممکن باشد.',
        },
      ],
      quote: {
        eyebrow: 'چشم‌انداز اجرایی ما',
        quoteWhite: '«هر خط کدی که امروز برای اتوماسیون داروخانه‌ها و زنجیره تأمین می‌نویسیم،',
        quoteAqua: 'آجری برای ساخت پلتفرم بزرگ فرداست.»',
        body: 'ما در آرشید تک به جای شعارهای انتزاعی، از اصول اولیه (First Principles) و ساخت پله‌به‌پله زیرساخت‌ها شروع کرده‌ایم؛ پلتفرمی که قرار است مرز میان «ایده درمانی»، «تولید دارو» و «سلامت انسان» را برای همیشه بردارد.',
      },
      expectEyebrow: 'اجرای پله‌به‌پله از اصول اولیه',
      expectTitle: 'چگونه این فلسفه را اجرا می‌کنیم؟',
      expectItems: [
        {
          title: 'شروع از اصول اولیه (First Principles)',
          desc: 'به جای توقف در شعارهای انتزاعی، گلوگاه‌های واقعی صنعت دارو را از پایه بازطراحی می‌کنیم و زیرساخت‌ها را پله‌به‌پله می‌سازیم.',
        },
        {
          title: 'هوشمندسازی داروخانه‌ها به عنوان نقطه آغاز',
          desc: 'تحول را از خط مقدم سلامت شروع می‌کنیم؛ جایی که اتوماسیون داروخانه‌ها سرعت، دقت و تجربه درمان را متحول می‌کند.',
        },
        {
          title: 'اتصال لحظه‌ای انبارها و تسلط بر داده‌های سلامت',
          desc: 'با اتصال لحظه‌ای موجودی انبارها به ویترین دیجیتال و تسلط بر جریان داده‌های سلامت، کمبود و ناکارآمدی را از ریشه حذف می‌کنیم.',
        },
        {
          title: 'پیوند ایده درمانی، تولید دارو و سلامت انسان',
          desc: 'هر زیرساختی که امروز می‌سازیم، سنگ‌بنای پلتفرم فرداست تا مرز میان طراحی درمان، ساخت دارو و سلامت شخصی‌سازی‌شده برای همیشه برداشته شود.',
        },
      ],
    },
    portfolioPage: {
      badge: 'محصولات',
      titleMain: 'اکوسیستمی از ابزارهای',
      titleAccent: 'نوآورانه حوزه سلامت',
      p1: 'در آرشید تک، هر محصول برای پاسخ به یک نیاز مشخص در زنجیره سلامت، داروسازی و آموزش علوم پزشکی شکل گرفته است. هدف ما ساخت ابزارهایی است که هم از نظر علمی دقیق باشند و هم در استفاده روزمره روان و قابل اتکا.',
      p2: 'از مراجع بالینی آفلاین‌محور تا پلتفرم‌های تعاملی آموزش داروسازی، مجموعه محصولات ما گام‌هایی عملی برای نزدیک‌تر کردن حوزه سلامت به استانداردهای روز فناوری هستند.',
    },
    contactPage: {
      badge: 'تماس با ما',
      titleLine1: 'بیایید یک گفتگو را',
      titleLine2: 'شروع کنیم',
      subtitle: 'چه به دنبال فرصت‌های همکاری در حوزه سلامت دیجیتال باشید و چه درباره محصولات و خدمات ما پرسشی داشته باشید، خوشحال می‌شویم با شما گفتگو کنیم.',
      directHeading: 'راه‌های ارتباط مستقیم با آرشید تک',
      cardTitle: 'تیم ارتباطات و همکاری آرشید تک',
      cardRole: 'پاسخ‌گویی به همکاری‌ها، پژوهش و استقرار محصولات',
      cardBio: 'برای گفتگو سریع‌تر می‌توانید مستقیم از طریق دایرکت تلگرام پیام بفرستید یا ایمیل رسمی ما را برای مکاتبات سازمانی استفاده کنید.',
      telegramDirectLabel: 'پیام مستقیم در تلگرام',
      emailLabel: 'ارسال ایمیل',
      followHeading: 'ما را دنبال کنید',
      telegramChannelLabel: 'کانال تلگرام آرشید تک',
      form: {
        firstName: 'نام',
        firstNamePh: 'نام شما',
        lastName: 'نام خانوادگی',
        lastNamePh: 'نام خانوادگی شما',
        email: 'ایمیل',
        emailPh: 'name@example.com',
        company: 'سازمان / مجموعه',
        companyPh: 'نام دانشگاه، شرکت یا مرکز درمانی',
        subject: 'موضوع',
        subjectPh: 'چطور می‌توانیم کمکتان کنیم؟',
        message: 'پیام',
        messagePh: 'جزئیات درخواست یا پیشنهاد خود را بنویسید...',
        submit: 'ارسال پیام',
        helper: 'با کلیک روی ارسال، نرم‌افزار ایمیل شما با متن آماده باز می‌شود. برای ارتباط سریع‌تر می‌توانید از دایرکت تلگرام استفاده کنید.',
      },
    },
    footer: {
      companyHeading: 'شرکت',
      productsHeading: 'محصولات',
      contactHeading: 'تماس',
      getInTouch: 'ارتباط با ما',
      telegramDirect: 'دایرکت تلگرام',
      telegramChannel: 'کانال تلگرام',
      rights: '© ۲۰۲۶ آرشید تک. تمامی حقوق محفوظ است.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      philosophy: 'Philosophy',
      portfolio: 'Portfolio',
      blog: 'Blog',
      contact: 'Contact',
      cta: 'Get in Touch',
      switchLang: 'فارسی',
    },
    hero: {
      titleMain: 'Healthcare Software,',
      titleAccent: 'Built to Elevate Care',
      p1: 'Healthcare still faces major unresolved gaps in technology. At Arshid Tech, we build dependable software that helps clinicians, students, and organizations deliver higher-quality care.',
      p2: 'Through focused vertical and horizontal SaaS products, we work step by step to modernize healthcare workflows and close the gap between clinical knowledge and everyday digital tools.',
      primaryCta: 'See Our Philosophy',
      secondaryCta: 'Explore Our Products',
    },
    howItWorks: {
      frameLabel: 'HOW WE BUILD',
      frameFooter: 'Designed for Healthcare — Built to Last',
      steps: [
        {
          title: 'Identify Real Clinical Gaps',
          desc: 'Starting from real-world care and education bottlenecks',
        },
        {
          title: 'Build Vertical & Horizontal SaaS',
          desc: 'Purpose-built clinical apps and scalable shared systems',
        },
        {
          title: 'Engineer for Reliability',
          desc: 'Fast, verified, and offline-capable at the point of care',
        },
        {
          title: 'Elevate Care Over Time',
          desc: 'Practical improvements that steadily raise service quality',
        },
      ],
      eyebrow: 'WHY ARSHID TECH',
      title: 'Closing the Technology Gap in Healthcare',
      p1: 'Healthcare remains far behind its true digital potential. Too many clinical, pharmaceutical, and educational workflows still rely on fragmented tools or manual processes.',
      p2: 'We believe that steadily building thoughtful vertical and horizontal SaaS products is how we bridge that gap—raising the everyday quality of care for practitioners and the people they serve.',
      checks: [
        {
          title: 'Focused on real healthcare problems',
          desc: 'Every product starts with a concrete clinical, pharmacy, or educational need.',
        },
        {
          title: 'Vertical depth with horizontal reach',
          desc: 'Combining specialized clinical tools with scalable software foundations.',
        },
        {
          title: 'Long-term commitment to reliability',
          desc: 'Software engineered to stay dependable for clinicians and patients over years.',
        },
      ],
    },
    approach: {
      eyebrow: 'OUR APPROACH TO HEALTHCARE TECHNOLOGY',
      title: 'More Than Software. Better Care Outcomes.',
      subtitle: 'We are not here for short-lived prototypes. Our horizon is steady, lasting progress in health IT—removing friction from clinical workflows so professionals can focus on better outcomes.',
      cards: [
        {
          title: 'Vertical Clinical Solutions',
          desc: 'Deep, domain-specific SaaS tailored to real workflows—from geriatric pharmacotherapy and IV drug compatibility to interactive pharmacy education.',
        },
        {
          title: 'Horizontal Health Infrastructure',
          desc: 'Reusable software systems and operational tools designed to modernize recurring processes across healthcare teams and institutions.',
        },
        {
          title: 'Stability for Clinicians & Patients',
          desc: 'In healthcare, software disruption is not an inconvenience—it is risk. We prioritize offline resilience, verified data, and disciplined engineering.',
        },
      ],
    },
    quote: {
      eyebrow: 'OUR PHILOSOPHY',
      quoteWhite: '“Healthcare still has vast room to improve.',
      quoteAqua: 'Our responsibility is to build the tools that help close the gap.”',
      body: 'Technology in healthcare only matters when it fits naturally into real practice, reduces friction, and ultimately delivers better service to people. Modernizing care is not a short sprint—it is steady, long-term engineering work.',
    },
    portfolioPreview: {
      badge: 'PORTFOLIO',
      titleMain: 'An Ecosystem of Practical',
      titleAccent: 'Healthcare Software',
      p1: 'Each product in our portfolio addresses a specific need across clinical pharmacy, medical education, and healthcare workflows—built independently on shared engineering standards.',
      openPlatform: 'Open Platform',
      viewDetails: 'View Overview',
      allProducts: 'Explore Full Portfolio',
    },
    cta: {
      title: 'Ready to get started?',
      subtitle: 'Reach out to discuss a collaboration, institutional deployment, or our approach to healthcare software.',
      primaryBtn: 'Contact Us',
      secondaryBtn: 'Our Philosophy',
      card1Title: 'Explore Our Portfolio',
      card1Desc: 'See the active healthcare and pharmacy platforms built by Arshid Tech.',
      card1Link: 'View portfolio',
      card2Title: 'Engineering Notes',
      card2Desc: 'Read our articles on offline-first clinical architecture and digital health.',
      card2Link: 'Read the blog',
    },
    philosophyPage: {
      badge: 'OUR PHILOSOPHY AT ARSHID TECH',
      heroTitleMain: 'Medicine as a Biological &',
      heroTitleAccent: 'Information System Ready to Shift',
      heroLead: 'At Arshid Tech, we see the pharmaceutical industry not as a rigid chain of factories and warehouses, but as a biological and information system ready for a fundamental shift.',
      heroP1: 'Even with massive leaps in technology, discovering and manufacturing medicine still takes years and billions of dollars, supply chains repeatedly run short, and millions of people with different biology are handed one-size-fits-all treatments.',
      heroP2: 'We do not accept that status quo as permanent.',
      pillarsTitle: 'Our Core Belief: Democratizing Drug Discovery, Production, and Access',
      pillarsSubtitle: 'Our philosophy at Arshid Tech is built on a simple principle: technology should break down unnecessary bottlenecks and monopolies. We are building toward a future where:',
      pillars: [
        {
          title: 'Drug Discovery Moves at Software Speed',
          desc: 'Generative AI and biological simulation shrink designing and validating new therapies from years down to days or weeks—so no disease is left without a treatment.',
        },
        {
          title: 'Every Pharmacist Can Build',
          desc: 'We provide the platform and infrastructure for pharmacists and researchers to turn therapeutic ideas and formulations into real, safe, standardized products without heavy industrial barriers.',
        },
        {
          title: 'Production Is Distributed & Personal',
          desc: 'Instead of relying solely on massive centralized plants, manufacturing moves closer to the point of care—local pharmacies and eventually smart home devices—so each person gets medicine matched to their genetics, with maximum efficacy and minimal side effects.',
        },
        {
          title: 'Abundance Replaces Shortages & High Costs',
          desc: 'Smart supply chains and automation eliminate waste, drive down costs, and end shortages—making care varied, accessible, and affordable enough that people no longer depend on heavy insurance bureaucracy just to stay well.',
        },
      ],
      quote: {
        eyebrow: 'HOW WE BUILD TOWARD IT',
        quoteWhite: '“Every system we build today for pharmacies and supply chains',
        quoteAqua: 'is a foundation for the platform of tomorrow.”',
        body: 'At Arshid Tech, we start from first principles and build layer by layer rather than stopping at grand ideas—toward a platform that connects therapeutic ideas, rapid creation, and personal health into a single seamless loop.',
      },
      expectEyebrow: 'BUILDING FROM FIRST PRINCIPLES',
      expectTitle: 'How We Build Toward It',
      expectItems: [
        {
          title: 'First Principles, Layer by Layer',
          desc: 'Instead of stopping at abstract slogans, we redesign pharmaceutical bottlenecks from the ground up and ship real infrastructure step by step.',
        },
        {
          title: 'Starting With Smart Pharmacies',
          desc: 'Our starting point is modernizing and automating pharmacies—turning the front line of care into an intelligent digital hub.',
        },
        {
          title: 'Real-Time Inventory & Health Data',
          desc: 'Connecting inventory and demand in real time and mastering data and automation to eliminate supply-chain waste and drug shortages.',
        },
        {
          title: 'One Seamless Loop for Personal Health',
          desc: 'Every line of code we ship today lays the foundation for a platform uniting therapeutic ideas, rapid creation, and personal health.',
        },
      ],
    },
    portfolioPage: {
      badge: 'PORTFOLIO',
      titleMain: 'Building an Ecosystem of',
      titleAccent: 'Healthcare Innovators',
      p1: 'Every platform in the Arshid Tech portfolio is built to address a concrete gap in clinical pharmacy, medical education, or healthcare delivery—combining verified domain content with dependable engineering.',
      p2: 'From offline-first clinical references to interactive educational platforms, our products represent steady steps toward bringing modern software standards to everyday healthcare.',
    },
    contactPage: {
      badge: 'CONTACT',
      titleLine1: 'Let’s Start a',
      titleLine2: 'Conversation',
      subtitle: 'Whether you’re interested in partnership opportunities or have questions about our healthcare platforms, we’d love to hear from you.',
      directHeading: 'Your Arshid Tech Contact',
      cardTitle: 'Arshid Tech Partnerships & Product Team',
      cardRole: 'Healthcare Software, Research & Deployments',
      cardBio: 'Reach us directly on Telegram for quick conversations, or send an email for institutional inquiries and collaborations.',
      telegramDirectLabel: 'Message on Telegram',
      emailLabel: 'Email Us',
      followHeading: 'Follow Us',
      telegramChannelLabel: 'Telegram Channel',
      form: {
        firstName: 'First Name',
        firstNamePh: 'John',
        lastName: 'Last Name',
        lastNamePh: 'Smith',
        email: 'Email',
        emailPh: 'name@example.com',
        company: 'Company',
        companyPh: 'Your company or institution',
        subject: 'Subject',
        subjectPh: 'How can we help?',
        message: 'Message',
        messagePh: 'Tell us about your inquiry...',
        submit: 'Send Message',
        helper: 'Submitting opens your email client pre-filled with your message, or you can message us directly on Telegram.',
      },
    },
    footer: {
      companyHeading: 'Company',
      productsHeading: 'Products',
      contactHeading: 'Contact',
      getInTouch: 'Get in Touch',
      telegramDirect: 'Telegram Direct',
      telegramChannel: 'Telegram Channel',
      rights: '© 2026 Arshid Tech. All rights reserved.',
    },
  },
};
