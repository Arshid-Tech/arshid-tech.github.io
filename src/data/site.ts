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
    fa: 'بازطراحی زیرساخت صنعت دارو از اصول اولیه؛ از هوشمندسازی داروخانه‌ها و ابزارهای بالینی تا دموکراتیزه کردن کشف، تولید و دسترسی به دارو.',
    en: 'Rebuilding pharmaceutical infrastructure from first principles—from smart pharmacies and clinical software to democratized drug discovery, production, and access.',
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
      titleMain: 'آینده صنعت دارو،',
      titleAccent: 'بازطراحی‌شده از اصول اولیه',
      p1: 'در آرشید تک به صنعت دارو نه به عنوان زنجیره‌ای سنتی از کارخانه‌ها و انبارها، بلکه به عنوان یک سیستم اطلاعاتی و زیستی نگاه می‌کنیم که آماده یک تحول بزرگ است.',
      p2: 'ما از هوشمندسازی داروخانه‌ها، ابزارهای بالینی و تسلط بر جریان داده‌های سلامت شروع کرده‌ایم تا پله‌به‌پله زیرساخت کشف، تولید شخصی‌سازی‌شده و دسترسی فراوان به دارو را بسازیم.',
      primaryCta: 'فلسفه ما را بخوانید',
      secondaryCta: 'مشاهده محصولات ما',
    },
    howItWorks: {
      frameLabel: 'مسیر ساخت ما',
      frameFooter: 'شروع از اصول اولیه — ساخت پله‌به‌پله پلتفرم فردا',
      steps: [
        {
          title: 'هوشمندسازی داروخانه‌ها و بالین',
          desc: 'اتوماسیون خط مقدم سلامت و ابزارهای تصمیم‌یار دقیق',
        },
        {
          title: 'اتصال لحظه‌ای انبار و داده‌ها',
          desc: 'حذف ناکارآمدی زنجیره تأمین و پایان دادن به کمبود دارو',
        },
        {
          title: 'توانمندسازی داروسازان سازنده',
          desc: 'زیرساخت استاندارد و ایمن برای تبدیل ایده به فرمولاسیون',
        },
        {
          title: 'تولید شخصی‌سازی‌شده و وفور',
          desc: 'حرکت به سوی درمان متناسب با ژنتیک هر فرد در نقطه مصرف',
        },
      ],
      eyebrow: 'چرا آرشید تک',
      title: 'شکستن گلوگاه‌ها و انحصارهای سنتی صنعت دارو',
      p1: 'با وجود پیشرفت‌های شگرف فناوری، کشف و تولید دارو هنوز سال‌ها زمان می‌برد، هزینه‌های سنگینی دارد، زنجیره تأمینش مدام دچار کمبود می‌شود و یک فرمول یکسان را به میلیون‌ها نفر با تفاوت‌های ژنتیکی تجویز می‌کند.',
      p2: 'ما این وضعیت را تغییرناپذیر نمی‌دانیم. به جای شعارهای انتزاعی، از اصول اولیه شروع کرده‌ایم و هر خط کدی که امروز برای داروخانه‌ها و کادر درمان می‌نویسیم، آجری برای پلتفرم بزرگ فرداست.',
      checks: [
        {
          title: 'کشف دارو با سرعت نرم‌افزار',
          desc: 'کاهش زمان طراحی و اعتبارسنجی درمان‌های جدید از سال‌ها به روزها و هفته‌ها با هوش مصنوعی و شبیه‌سازی زیستی.',
        },
        {
          title: 'تولید توزیع‌شده و شخصی‌سازی‌شده',
          desc: 'انتقال تولید به نقطه مصرف برای ارائه داروی منطبق با پروفایل ژنتیکی هر فرد با بیشترین اثربخشی و کمترین عوارض.',
        },
        {
          title: 'وفور به جای کمبود و گرانی',
          desc: 'هوشمندسازی زنجیره تأمین برای دسترسی همگانی و ارزان به سلامت بدون وابستگی به بوروکراسی پیچیده.',
        },
      ],
    },
    approach: {
      eyebrow: 'معماری تحول در آرشید تک',
      title: 'از زیرساخت امروز تا پلتفرم دارویی فردا',
      subtitle: 'فلسفه ما بر این پایه استوار است که فناوری باید پیچیدگی‌ها و انحصارهای غیرضروری را بشکند و مرز میان ایده درمانی، تولید دارو و سلامت انسان را برای همیشه بردارد.',
      cards: [
        {
          title: 'نرم‌افزارهای بالینی و داروسازی',
          desc: 'ساخت ابزارهای دقیق، سریع و آفلاین‌محور برای داروسازان، کادر درمان و دانشجویان علوم دارویی به عنوان نقطه تماس واقعی با نظام سلامت.',
        },
        {
          title: 'اتوماسیون داروخانه و زنجیره تأمین',
          desc: 'اتصال لحظه‌ای انبارها به ویترین دیجیتال و تسلط بر جریان داده‌های سلامت برای حذف ناکارآمدی‌ها و از بین بردن کمبود دارو.',
        },
        {
          title: 'زیرساخت کشف و تولید شخصی‌سازی‌شده',
          desc: 'بسترسازی تدریجی برای آینده‌ای که در آن هر داروساز یک سازنده است و تولید دارو در نقطه مصرف و متناسب با ژنتیک هر فرد انجام می‌شود.',
        },
      ],
    },
    quote: {
      eyebrow: 'فلسفه ما',
      quoteWhite: '«صنعت دارو یک سیستم اطلاعاتی و زیستی است؛',
      quoteAqua: 'ما وضع موجود را قطعی و تغییرناپذیر نمی‌دانیم.»',
      body: 'فناوری باید پیچیدگی‌ها و انحصارهای غیرضروری را بشکند. هر خط کدی که امروز برای هوشمندسازی داروخانه‌ها، ابزارهای بالینی و زنجیره تأمین می‌نویسیم، آجری برای ساخت پلتفرم فرداست؛ پلتفرمی که مرز میان ایده درمانی، تولید دارو و سلامت انسان را برای همیشه برمی‌دارد.',
    },
    portfolioPreview: {
      badge: 'محصولات و پلتفرم‌ها',
      titleMain: 'اکوسیستمی از نرم‌افزارهای',
      titleAccent: 'کاربردی حوزه سلامت',
      p1: 'محصولات فعال ما اولین آجرهای این زیرساخت هستند؛ ابزارهایی که بر پایه نیازهای واقعی داروسازان، دانشجویان علوم پزشکی و کادر درمان و با استاندارد مهندسی مشترک ساخته شده‌اند.',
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
      titleMain: 'نخستین آجرهای زیرساخت',
      titleAccent: 'صنعت داروی هوشمند',
      p1: 'در آرشید تک، تحول در صنعت دارو را نه از شعارهای انتزاعی، بلکه از اصول اولیه و ساخت پله‌به‌پله زیرساخت‌های کاربردی شروع کرده‌ایم. هر محصول ما یک گلوگاه واقعی را در کار روزمره داروسازان، کادر درمان و دانشجویان علوم دارویی حل می‌کند.',
      p2: 'از مراجع بالینی آفلاین‌محور تا پلتفرم‌های تعاملی آموزش داروسازی، این محصولات نقطه آغاز مسیری هستند که به هوشمندسازی داروخانه‌ها، تسلط بر جریان داده‌های سلامت و دموکراتیزه کردن دسترسی به دارو می‌رسد.',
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
      titleMain: 'The Future of Medicine,',
      titleAccent: 'Rebuilt From First Principles',
      p1: 'At Arshid Tech, we see the pharmaceutical industry not as a rigid chain of factories and warehouses, but as a biological and information system ready for a fundamental shift.',
      p2: 'We start by making pharmacies smart, building clinical tools, and connecting health data in real time—laying the foundation for software-speed discovery, personalized production, and abundant access to medicine.',
      primaryCta: 'Read Our Philosophy',
      secondaryCta: 'Explore Our Products',
    },
    howItWorks: {
      frameLabel: 'HOW WE BUILD',
      frameFooter: 'First Principles Today — Platform of Tomorrow',
      steps: [
        {
          title: 'Smart Pharmacies & Clinical Tools',
          desc: 'Automating the front line of care and clinical workflows',
        },
        {
          title: 'Real-Time Inventory & Data',
          desc: 'Connecting supply and demand to eliminate drug shortages',
        },
        {
          title: 'Tools for Pharmacist Builders',
          desc: 'Safe, standardized infrastructure from idea to formulation',
        },
        {
          title: 'Distributed Personal Medicine',
          desc: 'Point-of-care therapies matched to each person’s biology',
        },
      ],
      eyebrow: 'WHY ARSHID TECH',
      title: 'Breaking the Bottlenecks of Legacy Pharma',
      p1: 'Even with massive leaps in technology, discovering and manufacturing medicine still takes years and billions of dollars, supply chains repeatedly run short, and millions of people receive one-size-fits-all treatments.',
      p2: 'We do not accept that status quo as permanent. Instead of stopping at grand ideas, we build layer by layer from first principles—starting with smart pharmacies, clinical software, and real-time health data.',
      checks: [
        {
          title: 'Drug discovery at software speed',
          desc: 'Using generative AI and biological simulation to compress therapy design from years to days or weeks.',
        },
        {
          title: 'Distributed, personalized production',
          desc: 'Moving manufacturing closer to the point of care so medicine matches each person’s unique genetics.',
        },
        {
          title: 'Abundance over shortages and high costs',
          desc: 'Smart supply chains and automation that eliminate waste and make care accessible without heavy bureaucracy.',
        },
      ],
    },
    approach: {
      eyebrow: 'OUR ARCHITECTURE OF CHANGE',
      title: 'From Today’s Infrastructure to Tomorrow’s Platform',
      subtitle: 'Our philosophy is built on a simple principle: technology should break down unnecessary bottlenecks and connect therapeutic ideas, rapid creation, and personal health into one seamless loop.',
      cards: [
        {
          title: 'Clinical & Pharmacy Software',
          desc: 'Fast, verified, offline-capable tools for pharmacists, clinicians, and pharmacy students—solving real bottlenecks on the front line of care.',
        },
        {
          title: 'Pharmacy & Supply-Chain Automation',
          desc: 'Connecting inventory and demand in real time and mastering health data flows to eliminate waste, drive down costs, and end drug shortages.',
        },
        {
          title: 'Foundations for Personalized Medicine',
          desc: 'Building layer by layer toward a platform where every pharmacist can build and medicine is produced closer to the point of care.',
        },
      ],
    },
    quote: {
      eyebrow: 'OUR PHILOSOPHY',
      quoteWhite: '“The pharmaceutical industry is a biological and information system—',
      quoteAqua: 'and we do not accept its status quo as permanent.”',
      body: 'Technology should break down unnecessary bottlenecks and monopolies. Every system we build today for pharmacies, clinicians, and supply chains is a foundation for the platform of tomorrow—connecting therapeutic ideas, rapid creation, and personal health into a single seamless loop.',
    },
    portfolioPreview: {
      badge: 'PORTFOLIO',
      titleMain: 'An Ecosystem of Practical',
      titleAccent: 'Healthcare Software',
      p1: 'Our active products are the first layers of this foundation—purpose-built tools addressing real needs across clinical pharmacy and medical education on shared engineering standards.',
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
      titleMain: 'The First Building Blocks of',
      titleAccent: 'Smart Pharmaceutical Infrastructure',
      p1: 'At Arshid Tech, we approach pharmaceutical transformation from first principles—building practical infrastructure layer by layer rather than stopping at grand ideas. Each product solves a concrete bottleneck for pharmacists, clinicians, and pharmacy students.',
      p2: 'From offline-first clinical references to interactive pharmacy education platforms, these products are the starting point of a roadmap toward smart pharmacies, real-time health data, and democratized access to medicine.',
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
