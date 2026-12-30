import {
  ActivityItem,
  AnnouncementItem,
  DepartmentItem,
  DigitalServiceItem,
  EventItem,
  HeroSlide,
  LeaderItem,
  LocalizedText,
  NewsArticle,
  PhotoItem,
  PublicationItem,
  StatItem,
  VideoItem,
} from './types';

export const ASSETS = {
  heroSkyline: '/src/assets/images/hero_phnom_penh_digital_1798601684882.jpg',
  heroTelecom: '/src/assets/images/hero_telecom_tower_1798601685256.jpg',
  heroPostal: '/src/assets/images/hero_postal_hub_1798601687282.jpg',
  ministerPortrait: '/src/assets/images/minister_portrait_1798601686368.jpg',
  newsSummit: '/src/assets/images/news_digital_summit_1798601685657.jpg',
  activityYouth: '/src/assets/images/activity_youth_tech_1798601685972.jpg',
} as const;

export const UI_TEXT = {
  portalRibbon: {
    en: 'Official Portal of the Royal Government of Cambodia',
    km: 'គេហទំព័រផ្លូវការនៃរាជរដ្ឋាភិបាលកម្ពុជា',
  },
  ministryName: {
    en: 'Ministry of Posts and Telecommunications',
    km: 'ក្រសួងប្រៃសណីយ៍និងទូរគមនាគមន៍',
  },
  ministryShort: {
    en: 'MPTC Cambodia',
    km: 'ក.ប.ទ. កម្ពុជា',
  },
  searchPlaceholder: {
    en: 'Search announcements, news, publications, services...',
    km: 'ស្វែងរកសេចក្តីជូនដំណឹង ព័ត៌មាន ឯកសារ សេវាកម្ម...',
  },
  searchButton: {
    en: 'Search',
    km: 'ស្វែងរក',
  },
  nav: {
    home: { en: 'Home', km: 'ទំព័រដើម' },
    about: { en: 'About', km: 'អំពីក្រសួង' },
    leadership: { en: 'Leadership', km: 'ថ្នាក់ដឹកនាំ' },
    departments: { en: 'Departments', km: 'អគ្គនាយកដ្ឋាន' },
    news: { en: 'News', km: 'ព័ត៌មាន' },
    events: { en: 'Events', km: 'ព្រឹត្តិការណ៍' },
    activities: { en: 'Activities', km: 'សកម្មភាព' },
    publications: { en: 'Publications', km: 'ឯកសារ' },
    contact: { en: 'Contact', km: 'ទំនាក់ទំនង' },
  },
  navFull: {
    home: { en: 'Home', km: 'ទំព័រដើម' },
    about: { en: 'About the Ministry', km: 'អំពីក្រសួង' },
    leadership: { en: 'Leadership', km: 'ថ្នាក់ដឹកនាំក្រសួង' },
    departments: { en: 'Departments & Organizations', km: 'អគ្គនាយកដ្ឋាន និងអង្គភាពពាក់ព័ន្ធ' },
    news: { en: 'News & Announcements', km: 'ព័ត៌មាន និងសេចក្តីជូនដំណឹង' },
    events: { en: 'Events', km: 'ព្រឹត្តិការណ៍' },
    activities: { en: 'Activities', km: 'សកម្មភាព' },
    publications: { en: 'Publications & Resources', km: 'ឯកសារ និងធនធាន' },
    contact: { en: 'Contact Us', km: 'ទំនាក់ទំនង' },
  },
  readMore: { en: 'Read More', km: 'អានបន្ថែម' },
  viewAll: { en: 'View All', km: 'មើលទាំងអស់' },
  downloadDoc: { en: 'Download Document', km: 'ទាញយកឯកសារ' },
  close: { en: 'Close', km: 'បិទ' },
  addToCalendar: { en: 'Add to Calendar', km: 'បន្ថែមក្នុងប្រតិទិន' },
  welcomeHeading: { en: 'Message from the Minister', km: 'សារលិខិតរដ្ឋមន្ត្រី' },
  announcementsHeading: { en: 'Latest Announcements', km: 'សេចក្តីជូនដំណឹងថ្មីៗ' },
  newsHeading: { en: 'Latest News', km: 'ព័ត៌មានថ្មីៗ' },
  eventsHeading: { en: 'Events & Activities', km: 'ព្រឹត្តិការណ៍ និងសកម្មភាព' },
  departmentsHeading: {
    en: 'Departments & Affiliated Institutions',
    km: 'អគ្គនាយកដ្ឋាន និងស្ថាប័នពាក់ព័ន្ធ',
  },
  servicesHeading: { en: 'Digital Public Services', km: 'សេវាសាធារណៈឌីជីថល' },
  publicationsHeading: { en: 'Publications & Resources', km: 'ឯកសារ និងបណ្ណាល័យឌីជីថល' },
  videosHeading: { en: 'Official Video Gallery', km: 'វីដេអូផ្លូវការ' },
  photosHeading: { en: 'Photo Gallery', km: 'កម្រងរូបភាព' },
  statsHeading: {
    en: 'National Digital Indicators',
    km: 'សូចនាករអភិវឌ្ឍន៍ឌីជីថលជាតិ',
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'digital-transformation',
    kicker: {
      en: 'Kingdom of Cambodia · Digital Government Policy 2022–2035',
      km: 'ព្រះរាជាណាចក្រកម្ពុជា · គោលនយោបាយរដ្ឋាភិបាលឌីជីថល ២០២២–២០៣៥',
    },
    title: {
      en: 'Building Cambodia’s Trusted Digital Government',
      km: 'កសាងរដ្ឋាភិបាលឌីជីថលដែលគួរឱ្យទុកចិត្តសម្រាប់កម្ពុជា',
    },
    subtitle: {
      en: 'Advancing transparent public services, nationwide connectivity, and sovereign digital infrastructure for every citizen and enterprise.',
      km: 'ជំរុញសេវាសាធារណៈប្រកបដោយតម្លាភាព ការតភ្ជាប់ទូទាំងប្រទេស និងហេដ្ឋារចនាសម្ព័ន្ធឌីជីថលជាតិសម្រាប់ប្រជាពលរដ្ឋ និងធុរកិច្ច។',
    },
    primaryCta: {
      label: { en: 'Explore Digital Services', km: 'ស្វែងយល់ពីសេវាឌីជីថល' },
      route: 'departments',
    },
    secondaryCta: {
      label: { en: 'Policy Documents', km: 'ឯកសារគោលនយោបាយ' },
      action: 'publications',
    },
    image: ASSETS.heroSkyline,
    alt: {
      en: 'Phnom Penh riverfront modern skyline illuminated at dusk',
      km: 'ទិដ្ឋភាពទីក្រុងភ្នំពេញនាពេលព្រលប់',
    },
  },
  {
    id: 'telecom-connectivity',
    kicker: {
      en: 'Telecommunications Infrastructure · National Coverage',
      km: 'ហេដ្ឋារចនាសម្ព័ន្ធទូរគមនាគមន៍ · វិសាលភាពទូទាំងប្រទេស',
    },
    title: {
      en: 'Expanding High-Speed Connectivity Across All 25 Provinces',
      km: 'ពង្រីកការតភ្ជាប់អ៊ីនធឺណិតល្បឿនលឿនទូទាំង ២៥ រាជធានី-ខេត្ត',
    },
    subtitle: {
      en: 'Strengthening fiber-optic backbones, 5G readiness, and rural broadband quality to bridge the digital divide across urban and provincial communities.',
      km: 'ពង្រឹងបណ្តាញខ្សែកាបអុបទិក ការត្រៀមខ្លួនសម្រាប់បច្ចេកវិទ្យា 5G និងសេវាអ៊ីនធឺណិតជនបទ ដើម្បីកាត់បន្ថយគម្លាតឌីជីថល។',
    },
    primaryCta: {
      label: { en: 'Latest Directives', km: 'សេចក្តីជូនដំណឹងថ្មីៗ' },
      route: 'news',
    },
    secondaryCta: {
      label: { en: 'About the Ministry', km: 'អំពីក្រសួង' },
      action: 'about',
    },
    image: ASSETS.heroTelecom,
    alt: {
      en: 'Modern telecommunications tower and satellite array over Cambodian hills at sunrise',
      km: 'បង្គោលអង់តែនទូរគមនាគមន៍ទំនើប និងផ្កាយរណបនៅតំបន់ជនបទកម្ពុជា',
    },
  },
  {
    id: 'postal-modernization',
    kicker: {
      en: 'Postal Sector Modernization · Logistics & E-Commerce',
      km: 'ទំនើបកម្មវិស័យប្រៃសណីយ៍ · ភស្តុភារកម្ម និងពាណិជ្ជកម្មអេឡិចត្រូនិក',
    },
    title: {
      en: 'Modern Postal Logistics Connecting Local Commerce Worldwide',
      km: 'សេវាប្រៃសណីយ៍ទំនើបតភ្ជាប់ពាណិជ្ជកម្មកម្ពុជាទៅកាន់ពិភពលោក',
    },
    subtitle: {
      en: 'Digitizing postal sorting hubs, national addressing systems, and cross-border parcel tracking to empower small businesses and citizens.',
      km: 'ធ្វើឌីជីថលភាវូបនីយកម្មមជ្ឈមណ្ឌលបែងចែកសំបុត្រ ប្រព័ន្ធអាសយដ្ឋានជាតិ និងការតាមដានកញ្ចប់បញ្ញើឆ្លងដែន។',
    },
    primaryCta: {
      label: { en: 'Postal & Online Services', km: 'សេវាប្រៃសណីយ៍ និងអនឡាញ' },
      route: 'contact',
    },
    secondaryCta: {
      label: { en: 'View Services', km: 'មើលសេវាកម្ម' },
      action: 'services',
    },
    image: ASSETS.heroPostal,
    alt: {
      en: 'Bright modern national postal sorting center interior with automated conveyors',
      km: 'មជ្ឈមណ្ឌលបែងចែកបញ្ញើប្រៃសណីយ៍ជាតិទំនើប',
    },
  },
];

export const MINISTER_PROFILE = {
  name: {
    en: 'H.E. Chea Vandeth',
    km: 'ឯកឧត្តម ជា វ៉ាន់ដេត',
  },
  title: {
    en: 'Minister of Posts and Telecommunications',
    km: 'រដ្ឋមន្ត្រីក្រសួងប្រៃសណីយ៍និងទូរគមនាគមន៍',
  },
  excerpt: {
    en: 'Our mandate is clear: to establish resilient, secure, and inclusive telecommunications and postal foundations that elevate public service delivery and unlock Cambodia’s digital economy for generations ahead.',
    km: 'បេសកកម្មរបស់យើងគឺច្បាស់លាស់៖ កសាងមូលដ្ឋានគ្រឹះទូរគមនាគមន៍ និងប្រៃសណីយ៍ប្រកបដោយភាពធន់ សុវត្ថិភាព និងបរិយាបន្ន ដើម្បីលើកកម្ពស់គុណភាពសេវាសាធារណៈ និងសេដ្ឋកិច្ចឌីជីថលកម្ពុជា។',
  },
  intro: {
    en: 'Through coordinated policy reform, transparent regulation, and investment in digital human capital, the Ministry of Posts and Telecommunications continues to modernize national institutions and expand equitable digital access nationwide.',
    km: 'តាមរយៈកំណែទម្រង់គោលនយោបាយ និយ័តកម្មប្រកបដោយតម្លាភាព និងការវិនិយោគលើធនធានមនុស្សឌីជីថល ក្រសួងបន្តធ្វើទំនើបកម្មស្ថាប័នជាតិ និងពង្រីកការទទួលបានសេវាឌីជីថលស្មើភាពគ្នាទូទាំងប្រទេស។',
  },
  fullMessage: [
    {
      en: 'Distinguished citizens, partners, and members of the digital community, welcome to the official portal of the Ministry of Posts and Telecommunications of the Kingdom of Cambodia.',
      km: 'សូមគោរពជម្រាបសួរបងប្អូនប្រជាពលរដ្ឋ ដៃគូអភិវឌ្ឍន៍ និងសហគមន៍ឌីជីថលទាំងអស់ សូមស្វាគមន៍មកកាន់គេហទំព័រផ្លូវការនៃក្រសួងប្រៃសណីយ៍និងទូរគមនាគមន៍។',
    },
    {
      en: 'Aligned with the Pentagonal Strategy – Phase I and the Cambodia Digital Economy and Society Policy Framework 2021–2035, our ministry leads the deployment of trusted digital government platforms such as verify.gov.kh, strengthens telecom quality standards, and expands cybersecurity resilience.',
      km: 'ស្របតាមយុទ្ធសាស្ត្របញ្ចកោណ ដំណាក់កាលទី១ និងក្របខណ្ឌគោលនយោបាយសេដ្ឋកិច្ចនិងសង្គមឌីជីថលកម្ពុជា ២០២១–២០៣៥ ក្រសួងបានដឹកនាំការអនុវត្តថ្នាលរដ្ឋាភិបាលឌីជីថល ដូចជា verify.gov.kh និងពង្រឹងសន្តិសុខសាយប័រ។',
    },
    {
      en: 'We remain deeply committed to open dialogue with citizens, industry operators, academic institutions, and international partners to build a prosperous and trustworthy digital Cambodia.',
      km: 'យើងប្តេជ្ញាចិត្តយ៉ាងមុតមាំក្នុងការសហការជាមួយប្រជាពលរដ្ឋ ប្រតិបត្តិករ គ្រឹះស្ថានឧត្តមសិក្សា និងដៃគូអន្តរជាតិ ដើម្បីកសាងកម្ពុជាឌីជីថលដ៏រុងរឿង។',
    },
  ] as LocalizedText[],
};

export const NATIONAL_STATS: StatItem[] = [
  {
    id: 'internet-users',
    value: '19.8M',
    unit: { en: 'Subscriptions', km: 'គណនីប្រើប្រាស់' },
    label: { en: 'Mobile & Fixed Internet', km: 'សេវាអ៊ីនធឺណិតចល័ត និងអចល័ត' },
    context: { en: 'Annual telecom report · 2025', km: 'របាយការណ៍ទូរគមនាគមន៍ · ២០២៥' },
  },
  {
    id: 'fiber-backbone',
    value: '48,500',
    unit: { en: 'Kilometers', km: 'គីឡូម៉ែត្រ' },
    label: { en: 'Fiber-Optic Network', km: 'បណ្តាញខ្សែកាបអុបទិកជាតិ' },
    context: { en: 'All 25 capital & provinces', km: 'គ្របដណ្តប់ ២៥ រាជធានី-ខេត្ត' },
  },
  {
    id: 'digital-services',
    value: '140+',
    unit: { en: 'Platforms', km: 'ថ្នាល និងសេវា' },
    label: { en: 'Verified Digital Public Services', km: 'សេវាសាធារណៈឌីជីថល' },
    context: { en: 'Integrated across ministries', km: 'ភ្ជាប់រវាងក្រសួង-ស្ថាប័ន' },
  },
  {
    id: 'postal-points',
    value: '620+',
    unit: { en: 'Access Points', km: 'ទីតាំងសេវា' },
    label: { en: 'National Postal Branches', km: 'សាខា និងភ្នាក់ងារប្រៃសណីយ៍' },
    context: { en: 'District & commune coverage', km: 'ស្រុក ខណ្ឌ និងឃុំ សង្កាត់' },
  },
];

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-2026-041',
    reference: 'MPTC-NOT-2026/041',
    category: 'notice',
    date: '18 March 2026',
    dateKm: '១៨ មីនា ២០២៦',
    featured: true,
    title: {
      en: 'Public Notice on Strengthening Mobile Quality of Service Standards Across Provincial Corridors',
      km: 'សេចក្តីជូនដំណឹងស្តីពីការពង្រឹងគុណភាពសេវាទូរសព្ទចល័តតាមបណ្តាខេត្ត និងច្រករបៀងសេដ្ឋកិច្ច',
    },
    summary: {
      en: 'All licensed mobile network operators are instructed to submit quarterly coverage verification reports and complete priority base-station upgrades in designated rural districts by Q3 2026.',
      km: 'ប្រតិបត្តិករទូរសព្ទចល័តទាំងអស់ត្រូវដាក់របាយការណ៍ត្រួតពិនិត្យគុណភាពសេវាប្រចាំត្រីមាស និងបញ្ចប់ការដំឡើងស្ថានីយអង់តែនអាទិភាពនៅតាមតំបន់ជនបទ។',
    },
    body: [
      {
        en: 'Following comprehensive field audits conducted jointly with the Telecommunication Regulator of Cambodia (TRC), the Ministry instructs all licensed operators to meet updated minimum throughput and call-completion benchmarks across national highways and provincial towns.',
        km: 'បន្ទាប់ពីការចុះត្រួតពិនិត្យរួមគ្នាជាមួយនិយ័តករទូរគមនាគមន៍កម្ពុជា ក្រសួងសូមណែនាំដល់ប្រតិបត្តិករទាំងអស់ឱ្យគោរពស្តង់ដារល្បឿន និងគុណភាពការហៅចេញ-ចូល។',
      },
      {
        en: 'Citizens experiencing persistent signal degradation may submit geo-tagged reports through the official MPTC Speed Test application to assist engineering inspections.',
        km: 'ប្រជាពលរដ្ឋដែលជួបប្រទះបញ្ហាសេវាខ្សោយ អាចរាយការណ៍តាមរយៈកម្មវិធី MPTC Speed Test ដើម្បីឱ្យក្រុមការងារបច្ចេកទេសចុះពិនិត្យ។',
      },
    ],
  },
  {
    id: 'ann-2026-038',
    reference: 'MPTC-SCH-2026/038',
    category: 'scholarship',
    date: '11 March 2026',
    dateKm: '១១ មីនា ២០២៦',
    title: {
      en: 'Call for Applications: Techo Digital Talent Scholarship Program – Academic Year 2026–2027',
      km: 'សេចក្តីជូនដំណឹងអំពីការជ្រើសរើសនិស្សិតអាហារូបករណ៍ទេពកោសល្យឌីជីថលតេជោ ២០២៦–២០២៧',
    },
    summary: {
      en: '500 merit-based scholarships are open for Cambodian high school graduates pursuing degrees in Computer Science, Cybersecurity, and Telecommunications Engineering.',
      km: 'អាហារូបករណ៍ចំនួន ៥០០ កន្លែងសម្រាប់សិស្សានុសិស្សជ្រើសរើសជំនាញវិទ្យាសាស្ត្រកុំព្យូទ័រ សន្តិសុខសាយប័រ និងវិស្វកម្មទូរគមនាគមន៍។',
    },
    body: [
      {
        en: 'Successful applicants receive full tuition coverage, monthly stipends, and mentorship placements through partner digital institutions including the Cambodia Academy of Digital Technology (CADT).',
        km: 'និស្សិតជ័យលាភីនឹងទទួលបានការឧបត្ថម្ភថ្លៃសិក្សាពេញលេញ ប្រាក់ឧបត្ថម្ភប្រចាំខែ និងឱកាសហាត់ការងារនៅបណ្ឌិត្យសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា។',
      },
    ],
  },
  {
    id: 'ann-2026-034',
    reference: 'MPTC-DIR-2026/034',
    category: 'directive',
    date: '04 March 2026',
    dateKm: '០៤ មីនា ២០២៦',
    title: {
      en: 'Directive on Mandatory Adoption of Verify.gov.kh Standard QR Codes for Public Certificates',
      km: 'សេចក្តីណែនាំស្តីពីការប្រើប្រាស់កូដ QR ស្តង់ដារ Verify.gov.kh លើវិញ្ញាបនបត្រសាធារណៈ',
    },
    summary: {
      en: 'Ministries and public universities issuing official credentials are advised to integrate cryptographic verification codes before the end of the current fiscal year.',
      km: 'ក្រសួង-ស្ថាប័ន និងគ្រឹះស្ថានឧត្តមសិក្សាសាធារណៈត្រូវរៀបចំបញ្ចូលកូដ QR ផ្ទៀងផ្ទាត់សុពលភាពលើឯកសារផ្លូវការ។',
    },
    body: [
      {
        en: 'The Verify.gov.kh platform prevents document forgery and enables instant verification via smartphone without requiring physical stamp authentication.',
        km: 'ថ្នាល Verify.gov.kh ជួយទប់ស្កាត់ការក្លែងបន្លំឯកសារ និងផ្តល់ភាពងាយស្រួលក្នុងការផ្ទៀងផ្ទាត់សុពលភាពភ្លាមៗតាមទូរសព្ទដៃ។',
      },
    ],
  },
  {
    id: 'ann-2026-029',
    reference: 'MPTC-REG-2026/029',
    category: 'regulation',
    date: '24 February 2026',
    dateKm: '២៤ កុម្ភៈ ២០២៦',
    title: {
      en: 'Public Consultation on Draft Sub-Decree for Personal Data Protection Compliance',
      km: 'សេចក្តីជូនដំណឹងស្តីពីការពិគ្រោះយោបល់សាធារណៈលើសេចក្តីព្រាងអនុក្រឹត្យការពារទិន្នន័យបុគ្គល',
    },
    summary: {
      en: 'Industry stakeholders, legal experts, and civil society organizations are invited to submit written comments on the draft regulatory framework.',
      km: 'ភាគីពាក់ព័ន្ធ អ្នកជំនាញច្បាប់ និងអង្គការសង្គមស៊ីវិលត្រូវបានអញ្ជើញឱ្យផ្តល់មតិយោបល់ជាលាយលក្ខណ៍អក្សរ។',
    },
    body: [
      {
        en: 'Written submissions should reference article numbers and be forwarded to the General Department of ICT Policy prior to the closing date of 30 April 2026.',
        km: 'រាល់មតិយោបល់ត្រូវផ្ញើមកកាន់អគ្គនាយកដ្ឋានបច្ចេកវិទ្យាគមនាគមន៍និងព័ត៌មាន មុនថ្ងៃទី៣០ ខែមេសា ឆ្នាំ២០២៦។',
      },
    ],
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'asean-digital-ministerial-2026',
    category: 'cooperation',
    date: '16 March 2026',
    dateKm: '១៦ មីនា ២០២៦',
    readTime: { en: '4 min read', km: 'អាន ៤ នាទី' },
    featured: true,
    image: ASSETS.newsSummit,
    imageCaption: {
      en: 'Delegates attending the Digital Government Ministerial Conference in Phnom Penh.',
      km: 'គណៈប្រតិភូចូលរួមសន្និសីទថ្នាក់រដ្ឋមន្ត្រីស្តីពីរដ្ឋាភិបាលឌីជីថលនៅរាជធានីភ្នំពេញ។',
    },
    title: {
      en: 'Cambodia Hosts Regional Ministerial Conference on Trusted Cross-Border Digital Credentials',
      km: 'កម្ពុជាធ្វើជាម្ចាស់ផ្ទះសន្និសីទថ្នាក់រដ្ឋមន្ត្រីតំបន់ស្តីពីការទទួលស្គាល់ឯកសារឌីជីថលឆ្លងដែន',
    },
    excerpt: {
      en: 'Over 300 senior policymakers and technologists convened in Phnom Penh to adopt interoperability standards for secure public document verification across ASEAN member states.',
      km: 'អ្នកបង្កើតគោលនយោបាយ និងអ្នកជំនាញបច្ចេកវិទ្យាជាង ៣០០ នាក់បានជួបជុំនៅភ្នំពេញ ដើម្បីអនុម័តស្តង់ដារផ្ទៀងផ្ទាត់ឯកសារឌីជីថលឆ្លងដែន។',
    },
    content: [
      {
        en: 'The Ministry of Posts and Telecommunications successfully convened the 2026 Regional Ministerial Conference on Digital Public Infrastructure in Phnom Penh, bringing together delegations from ten member states alongside multilateral development banks.',
        km: 'ក្រសួងប្រៃសណីយ៍និងទូរគមនាគមន៍បានរៀបចំសន្និសីទថ្នាក់រដ្ឋមន្ត្រីតំបន់ឆ្នាំ២០២៦ ដោយជោគជ័យ ដោយមានការចូលរួមពីគណៈប្រតិភូប្រទេសជាសមាជិក និងដៃគូអភិវឌ្ឍន៍។',
      },
      {
        en: 'Participants endorsed a joint working roadmap enabling citizens and businesses to present cryptographically verified academic diplomas, trade permits, and corporate certificates securely across participating borders.',
        km: 'អង្គសន្និសីទបានអនុម័តផែនទីបង្ហាញផ្លូវរួម ដើម្បីអនុញ្ញាតឱ្យប្រជាពលរដ្ឋ និងធុរកិច្ចប្រើប្រាស់វិញ្ញាបនបត្រឌីជីថលដែលអាចផ្ទៀងផ្ទាត់បាននៅឆ្លងដែន។',
      },
    ],
  },
  {
    id: 'rural-connectivity-phase3',
    category: 'telecom',
    date: '09 March 2026',
    dateKm: '០៩ មីនា ២០២៦',
    readTime: { en: '3 min read', km: 'អាន ៣ នាទី' },
    image: ASSETS.heroTelecom,
    imageCaption: {
      en: 'Newly commissioned solar-assisted telecom station in northeastern highlands.',
      km: 'ស្ថានីយអង់តែនទូរគមនាគមន៍ប្រើថាមពលព្រះអាទិត្យថ្មីនៅតំបន់ខ្ពង់រាប។',
    },
    title: {
      en: 'Phase III Universal Service Obligation Brings 4G Connectivity to 180 Remote Communes',
      km: 'គម្រោងកាតព្វកិច្ចសេវាសកលដំណាក់កាលទី៣ ផ្តល់សេវា 4G ដល់ ១៨០ ឃុំដាច់ស្រយាល',
    },
    excerpt: {
      en: 'Solar-backed base stations installed under the Universal Service Obligation fund have extended mobile voice and broadband coverage to remote schools and health centers.',
      km: 'ស្ថានីយអង់តែនប្រើថាមពលព្រះអាទិត្យបានពង្រីកសេវាទូរសព្ទ និងអ៊ីនធឺណិតដល់សាលារៀន និងមណ្ឌលសុខភាពនៅតំបន់ដាច់ស្រយាល។',
    },
    content: [
      {
        en: 'Completed ahead of schedule, Phase III connects rural communities with reliable mobile broadband to support distance learning, telemedicine consultations, and agricultural market access.',
        km: 'គម្រោងដំណាក់កាលទី៣ ជួយគាំទ្រដល់ការសិក្សាពីចម្ងាយ សេវាសុខាភិបាលឌីជីថល និងការស្វែងរកទីផ្សារកសិផល។',
      },
    ],
  },
  {
    id: 'postal-hub-upgrade',
    category: 'postal',
    date: '02 March 2026',
    dateKm: '០២ មីនា ២០២៦',
    readTime: { en: '3 min read', km: 'អាន ៣ នាទី' },
    image: ASSETS.heroPostal,
    imageCaption: {
      en: 'Automated sorting facility strengthening domestic and international parcel delivery.',
      km: 'មជ្ឈមណ្ឌលបែងចែកបញ្ញើស្វ័យប្រវត្តិពង្រឹងសេវាដឹកជញ្ជូនក្នុង និងក្រៅប្រទេស។',
    },
    title: {
      en: 'National Postal Sorting Hub Doubles Daily Cross-Border Parcel Processing Capacity',
      km: 'មជ្ឈមណ្ឌលបែងចែកប្រៃសណីយ៍ជាតិបង្កើនសមត្ថភាពដំណើរការបញ្ញើទ្វេដងប្រចាំថ្ងៃ',
    },
    excerpt: {
      en: 'Automated barcode routing and digital customs pre-clearance have cut average international delivery times by nearly 35 percent for Cambodian merchants.',
      km: 'ប្រព័ន្ធតម្រៀបស្វ័យប្រវត្តិ និងការជម្រះគយឌីជីថលជួយកាត់បន្ថយរយៈពេលដឹកជញ្ជូនអន្តរជាតិប្រមាណ ៣៥ ភាគរយ។',
    },
    content: [
      {
        en: 'The upgraded facility reinforces Cambodia Post’s role as a dependable logistics backbone for domestic SMEs participating in regional e-commerce platforms.',
        km: 'មជ្ឈមណ្ឌលថ្មីនេះពង្រឹងតួនាទីប្រៃសណីយ៍កម្ពុជាក្នុងការគាំទ្រសហគ្រាសធុនតូច និងមធ្យម។',
      },
    ],
  },
  {
    id: 'youth-digital-labs',
    category: 'digital',
    date: '21 February 2026',
    dateKm: '២១ កុម្ភៈ ២០២៦',
    readTime: { en: '3 min read', km: 'អាន ៣ នាទី' },
    image: ASSETS.activityYouth,
    imageCaption: {
      en: 'Students developing civic-tech prototypes inside a Community Tech Center.',
      km: 'និស្សិតអភិវឌ្ឍគម្រោងបច្ចេកវិទ្យានៅក្នុងមជ្ឈមណ្ឌលបច្ចេកវិទ្យាសហគមន៍។',
    },
    title: {
      en: 'Twelve New Community Tech Centers Inaugurated at Provincial High Schools',
      km: 'សម្ពោធមជ្ឈមណ្ឌលបច្ចេកវិទ្យាសហគមន៍ថ្មីចំនួន ១២ កន្លែងនៅតាមវិទ្យាល័យខេត្ត',
    },
    excerpt: {
      en: 'Equipped with fiber internet, modern computer labs, and digital literacy curricula, the centers prepare students and teachers for the modern digital workforce.',
      km: 'បំពាក់ដោយអ៊ីនធឺណិតខ្សែកាបអុបទិក បន្ទប់កុំព្យូទ័រទំនើប និងកម្មវិធីបណ្តុះបណ្តាលអក្ខរកម្មឌីជីថល។',
    },
    content: [
      {
        en: 'Each Community Tech Center doubles as an after-hours training space for local civil servants and entrepreneurs seeking practical cybersecurity and productivity skills.',
        km: 'មជ្ឈមណ្ឌលនីមួយៗក៏ជាកន្លែងបណ្តុះបណ្តាលជំនាញឌីជីថលសម្រាប់មន្ត្រីរាជការ និងអាជីវករមូលដ្ឋានផងដែរ។',
      },
    ],
  },
];

export const EVENTS: EventItem[] = [
  {
    id: 'evt-dig-forum',
    type: 'summit',
    day: '14',
    month: { en: 'APR', km: 'មេសា' },
    year: '2026',
    fullDateIso: '20260414',
    time: '08:30 – 17:00 ICT',
    location: {
      en: 'Sokha Phnom Penh Convention Hall',
      km: 'សាលសន្និសីទសណ្ឋាគារសុខាភ្នំពេញ',
    },
    title: {
      en: 'Cambodia Digital Government Forum 2026',
      km: 'វេទិការដ្ឋាភិបាលឌីជីថលកម្ពុជា ២០២៦',
    },
    description: {
      en: 'Annual flagship policy and exhibition forum presenting interoperable public platforms, cloud governance guidelines, and live citizen service demonstrations.',
      km: 'វេទិកាប្រចាំឆ្នាំបង្ហាញពីថ្នាលរដ្ឋាភិបាលឌីជីថល គោលការណ៍អភិបាលកិច្ចពពក និងសេវាសាធារណៈអនឡាញ។',
    },
    status: 'upcoming',
  },
  {
    id: 'evt-cyber-drill',
    type: 'workshop',
    day: '28',
    month: { en: 'APR', km: 'មេសា' },
    year: '2026',
    fullDateIso: '20260428',
    time: '09:00 – 16:00 ICT',
    location: {
      en: 'CADT Innovation Center, Phnom Penh',
      km: 'មជ្ឈមណ្ឌលនវានុវត្តន៍ CADT ភ្នំពេញ',
    },
    title: {
      en: 'National Critical Infrastructure Cyber Readiness Workshop',
      km: 'សិក្ខាសាលាពង្រឹងភាពធន់សន្តិសុខសាយប័រលើហេដ្ឋារចនាសម្ព័ន្ធសំខាន់ៗ',
    },
    description: {
      en: 'Joint technical simulation led by CamCERT with telecom operators, banking institutions, and provincial IT focal points.',
      km: 'លំហាត់សមបច្ចេកទេសរួមគ្នាដឹកនាំដោយ CamCERT ជាមួយប្រតិបត្តិករទូរគមនាគមន៍ និងវិស័យធនាគារ។',
    },
    status: 'upcoming',
  },
  {
    id: 'evt-telecom-council',
    type: 'meeting',
    day: '12',
    month: { en: 'MAY', km: 'ឧសភា' },
    year: '2026',
    fullDateIso: '20260512',
    time: '14:00 – 16:30 ICT',
    location: {
      en: 'MPTC Headquarters, Monivong Blvd',
      km: 'ទីស្តីការក្រសួងប្រៃសណីយ៍និងទូរគមនាគមន៍',
    },
    title: {
      en: 'Quarterly Telecom Operators Quality Review Meeting',
      km: 'កិច្ចប្រជុំត្រួតពិនិត្យគុណភាពសេវាប្រតិបត្តិករទូរគមនាគមន៍ប្រចាំត្រីមាស',
    },
    description: {
      en: 'Stakeholder review covering spectrum efficiency, underground fiber migration schedules, and rural antenna co-location.',
      km: 'កិច្ចប្រជុំពិនិត្យប្រសិទ្ធភាពវិសាលគម ការកប់ខ្សែកាបក្រោមដី និងការចែករំលែកបង្គោលអង់តែន។',
    },
    status: 'upcoming',
  },
  {
    id: 'evt-post-day',
    type: 'ceremony',
    day: '09',
    month: { en: 'OCT', km: 'តុលា' },
    year: '2025',
    fullDateIso: '20251009',
    time: '08:00 – 12:00 ICT',
    location: {
      en: 'Historic Central Post Office, Phnom Penh',
      km: 'ប្រៃសណីយ៍កណ្តាល រាជធានីភ្នំពេញ',
    },
    title: {
      en: 'World Post Day Commemoration & Digital Stamp Launch',
      km: 'ពិធីអបអរសាទរទិវាប្រៃសណីយ៍ពិភពលោក និងការដាក់ឱ្យប្រើតែមប្រិ៍ឌីជីថល',
    },
    description: {
      en: 'Annual celebration honoring postal workers nationwide alongside the release of commemorative national heritage postage stamps.',
      km: 'ពិធីរំលឹកខួប និងលើកទឹកចិត្តបុគ្គលិកប្រៃសណីយ៍ទូទាំងប្រទេស។',
    },
    status: 'past',
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    date: '15 March 2026',
    dateKm: '១៥ មីនា ២០២៦',
    location: { en: 'Phnom Penh', km: 'រាជធានីភ្នំពេញ' },
    image: ASSETS.newsSummit,
    title: {
      en: 'Opening Keynote at the Digital Public Infrastructure Dialogue',
      km: 'សុន្ទរកថាបើកកិច្ចសន្ទនាហេដ្ឋារចនាសម្ព័ន្ធសាធារណៈឌីជីថល',
    },
    description: {
      en: 'Ministry leadership presented Cambodia’s open verification architecture and bilateral technical cooperation priorities.',
      km: 'ថ្នាក់ដឹកនាំក្រសួងបានបង្ហាញពីស្ថាបត្យកម្មផ្ទៀងផ្ទាត់ឯកសារឌីជីថលរបស់កម្ពុជា។',
    },
  },
  {
    id: 'act-2',
    date: '06 March 2026',
    dateKm: '០៦ មីនា ២០២៦',
    location: { en: 'Battambang Province', km: 'ខេត្តបាត់ដំបង' },
    image: ASSETS.activityYouth,
    title: {
      en: 'Hands-On Digital Skills Outreach for University Students',
      km: 'វគ្គបណ្តុះបណ្តាលជំនាញឌីជីថលសម្រាប់និស្សិតនៅខេត្តបាត់ដំបង',
    },
    description: {
      en: 'Technical teams conducted practical workshops on online safety, data literacy, and public scholarship pathways.',
      km: 'ក្រុមការងារបច្ចេកទេសបានចុះបង្ហាត់អំពីសុវត្ថិភាពអនឡាញ និងអក្ខរកម្មទិន្នន័យ។',
    },
  },
  {
    id: 'act-3',
    date: '27 February 2026',
    dateKm: '២៧ កុម្ភៈ ២០២៦',
    location: { en: 'Mondulkiri Province', km: 'ខេត្តមណ្ឌលគិរី' },
    image: ASSETS.heroTelecom,
    title: {
      en: 'Field Inspection of New Highland Fiber & 4G Sites',
      km: 'ការចុះត្រួតពិនិត្យស្ថានីយអង់តែន 4G និងខ្សែកាបអុបទិកនៅខេត្តមណ្ឌលគិរី',
    },
    description: {
      en: 'Joint engineering delegation verified signal strength along remote border corridors and community health posts.',
      km: 'ក្រុមវិស្វករបានចុះវាស់ស្ទង់គុណភាពសេវានៅតាមបណ្តាឃុំជាប់ព្រំដែន។',
    },
  },
];

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'gd-ict',
    group: 'general',
    acronym: 'GD-ICT',
    icon: 'cpu',
    name: {
      en: 'General Department of Information and Communications Technology',
      km: 'អគ្គនាយកដ្ឋានបច្ចេកវិទ្យាគមនាគមន៍និងព័ត៌មាន',
    },
    director: { en: 'Director General · GD-ICT', km: 'អគ្គនាយក' },
    description: {
      en: 'Formulates digital government standards, cybersecurity frameworks, and national ICT policy implementation.',
      km: 'រៀបចំស្តង់ដាររដ្ឋាភិបាលឌីជីថល ក្របខណ្ឌសន្តិសុខសាយប័រ និងគោលនយោបាយបច្ចេកវិទ្យា។',
    },
    mandate: [
      { en: 'Draft national digital transformation policies and technical regulations.', km: 'តាក់តែងគោលនយោបាយ និងបទប្បញ្ញត្តិបច្ចេកទេសឌីជីថល។' },
      { en: 'Coordinate CamCERT national computer emergency response.', km: 'សម្របសម្រួលប្រតិបត្តិការឆ្លើយតបបញ្ហាសន្តិសុខសាយប័រ CamCERT។' },
    ],
    email: 'ict@mptc.gov.kh',
    phone: '+855 23 724 810',
  },
  {
    id: 'gd-post',
    group: 'general',
    acronym: 'GD-POST',
    icon: 'mail',
    name: {
      en: 'General Department of Posts',
      km: 'អគ្គនាយកដ្ឋានប្រៃសណីយ៍',
    },
    director: { en: 'Director General · GD-POST', km: 'អគ្គនាយក' },
    description: {
      en: 'Oversees postal sector regulation, national postcode standards, stamp issuance, and universal postal service obligations.',
      km: 'គ្រប់គ្រងនិយ័តកម្មវិស័យប្រៃសណីយ៍ លេខកូដតំបន់ ការបោះផ្សាយតែមប្រិ៍ និងសេវាសកល។',
    },
    mandate: [
      { en: 'License private courier and logistics operators nationwide.', km: 'ផ្តល់អាជ្ញាបណ្ណដល់ប្រតិបត្តិករបញ្ញើឯកជនទូទាំងប្រទេស។' },
      { en: 'Modernize Cambodia’s national postal addressing framework.', km: 'ធ្វើទំនើបកម្មប្រព័ន្ធអាសយដ្ឋាន និងលេខកូដប្រៃសណីយ៍ជាតិ។' },
    ],
    email: 'post@mptc.gov.kh',
    phone: '+855 23 724 812',
  },
  {
    id: 'gd-telecom',
    group: 'general',
    acronym: 'GD-TEL',
    icon: 'radio',
    name: {
      en: 'General Department of Telecommunications',
      km: 'អគ្គនាយកដ្ឋានទូរគមនាគមន៍',
    },
    director: { en: 'Director General · GD-TEL', km: 'អគ្គនាយក' },
    description: {
      en: 'Drives national broadband infrastructure planning, submarine cable connectivity, and spectrum policy strategy.',
      km: 'ដឹកនាំផែនការហេដ្ឋារចនាសម្ព័ន្ធអ៊ីនធឺណិត ខ្សែកាបក្រោមបាតសមុទ្រ និងគោលនយោបាយវិសាលគម។',
    },
    mandate: [
      { en: 'Plan terrestrial fiber backbones and international gateways.', km: 'រៀបចំផែនការបណ្តាញខ្សែកាបអុបទិកជាតិ និងច្រកអន្តរជាតិ។' },
      { en: 'Promote 5G readiness and infrastructure sharing guidelines.', km: 'ជំរុញការត្រៀមខ្លួនសម្រាប់ 5G និងការចែករំលែកហេដ្ឋារចនាសម្ព័ន្ធ។' },
    ],
    email: 'telecom@mptc.gov.kh',
    phone: '+855 23 724 815',
  },
  {
    id: 'gd-admin',
    group: 'general',
    acronym: 'GD-AF',
    icon: 'building',
    name: {
      en: 'General Department of Administration and Finance',
      km: 'អគ្គនាយកដ្ឋានរដ្ឋបាល និងហិរញ្ញវត្ថុ',
    },
    director: { en: 'Director General · GD-AF', km: 'អគ្គនាយក' },
    description: {
      en: 'Manages institutional governance, civil service human resources, public budgeting, and international protocol.',
      km: 'គ្រប់គ្រងរដ្ឋបាលទូទៅ ធនធានមនុស្ស ថវិកាសាធារណៈ និងពិធីការអន្តរជាតិ។',
    },
    mandate: [
      { en: 'Ensure transparent public financial management and procurement.', km: 'ធានាតម្លាភាពក្នុងការគ្រប់គ្រងហិរញ្ញវត្ថុសាធារណៈ។' },
      { en: 'Coordinate ministerial human capital development programs.', km: 'សម្របសម្រួលការបណ្តុះបណ្តាលសមត្ថភាពមន្ត្រីរាជការ។' },
    ],
    email: 'admin@mptc.gov.kh',
    phone: '+855 23 724 801',
  },
  {
    id: 'dept-cyber',
    group: 'specialized',
    acronym: 'CamCERT',
    icon: 'shield',
    name: {
      en: 'Department of Digital Security (CamCERT)',
      km: 'នាយកដ្ឋានសន្តិសុខបច្ចេកវិទ្យាឌីជីថល',
    },
    director: { en: 'Director · CamCERT', km: 'ប្រធាននាយកដ្ឋាន' },
    description: {
      en: 'National computer emergency response team monitoring cyber threats and advising critical public infrastructure.',
      km: 'ក្រុមការងារឆ្លើយតបបញ្ហាបន្ទាន់កុំព្យូទ័រជាតិ និងការពារហេដ្ឋារចនាសម្ព័ន្ធឌីជីថល។',
    },
    mandate: [
      { en: 'Issue timely cybersecurity advisories and vulnerability alerts.', km: 'ផ្សព្វផ្សាយសេចក្តីជូនដំណឹង និងវិធានការការពារសន្តិសុខសាយប័រ។' },
      { en: 'Support incident handling for government agencies.', km: 'គាំទ្រការដោះស្រាយឧប្បត្តិហេតុសាយប័រសម្រាប់ស្ថាប័នរដ្ឋ។' },
    ],
    email: 'info@camcert.gov.kh',
    phone: '+855 23 722 391',
  },
  {
    id: 'dept-legal',
    group: 'specialized',
    acronym: 'D-LEG',
    icon: 'scale',
    name: {
      en: 'Department of Legislation & Legal Affairs',
      km: 'នាយកដ្ឋាននីតិកម្ម និងកិច្ចការច្បាប់',
    },
    director: { en: 'Director · Legislation', km: 'ប្រធាននាយកដ្ឋាន' },
    description: {
      en: 'Drafts telecommunications, postal, cybersecurity, and personal data protection laws and sub-decrees.',
      km: 'រៀបចំសេចក្តីព្រាងច្បាប់ អនុក្រឹត្យ និងបទដ្ឋានគតិយុត្តក្នុងវិស័យ។',
    },
    mandate: [
      { en: 'Harmonize national digital laws with regional frameworks.', km: 'ធ្វើសុខដុមនីយកម្មច្បាប់ឌីជីថលជាតិជាមួយស្តង់ដារតំបន់។' },
    ],
    email: 'legal@mptc.gov.kh',
    phone: '+855 23 724 819',
  },
  {
    id: 'aff-trc',
    group: 'affiliated',
    acronym: 'TRC',
    icon: 'globe',
    name: {
      en: 'Telecommunication Regulator of Cambodia',
      km: 'និយ័តករទូរគមនាគមន៍កម្ពុជា',
    },
    director: { en: 'Chairman · TRC', km: 'ប្រធាននិយ័តករ' },
    description: {
      en: 'Independent regulatory authority overseeing licensing, fair competition, spectrum management, and consumer protection.',
      km: 'ស្ថាប័ននិយ័តកម្មគ្រប់គ្រងអាជ្ញាបណ្ណ ការប្រកួតប្រជែងស្មោះត្រង់ វិសាលគម និងការពារអ្នកប្រើប្រាស់។',
    },
    mandate: [
      { en: 'Audit operator service quality and manage radio frequency spectrum.', km: 'ត្រួតពិនិត្យគុណភាពសេវា និងគ្រប់គ្រងវិសាលគមប្រេកង់វិទ្យុ។' },
    ],
    email: 'info@trc.gov.kh',
    phone: '+855 23 722 333',
  },
  {
    id: 'aff-cadt',
    group: 'affiliated',
    acronym: 'CADT',
    icon: 'graduation',
    name: {
      en: 'Cambodia Academy of Digital Technology',
      km: 'បណ្ឌិត្យសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា',
    },
    director: { en: 'President · CADT', km: 'ប្រធានបណ្ឌិត្យសភា' },
    description: {
      en: 'National flagship research and higher education institution cultivating digital engineers, researchers, and public sector leaders.',
      km: 'គ្រឹះស្ថានឧត្តមសិក្សា និងស្រាវជ្រាវជាតិផ្នែកបច្ចេកវិទ្យាឌីជីថល និងនវានុវត្តន៍។',
    },
    mandate: [
      { en: 'Deliver accredited degrees in ICT, AI, and telecom engineering.', km: 'ផ្តល់ការបណ្តុះបណ្តាលថ្នាក់បរិញ្ញាបត្រ និងស្រាវជ្រាវបច្ចេកវិទ្យា។' },
    ],
    email: 'info@cadt.edu.kh',
    phone: '+855 15 335 877',
  },
];

export const DIGITAL_SERVICES: DigitalServiceItem[] = [
  {
    id: 'srv-verify',
    domain: 'public',
    icon: 'verify',
    title: {
      en: 'Verify.gov.kh Document Verification',
      km: 'ផ្ទៀងផ្ទាត់ឯកសារ Verify.gov.kh',
    },
    shortUrl: 'verify.gov.kh',
    description: {
      en: 'Instantly confirm the authenticity of diplomas, licenses, and official public certificates via cryptographic QR codes.',
      km: 'ផ្ទៀងផ្ទាត់ភាពត្រឹមត្រូវនៃសញ្ញាបត្រ អាជ្ញាបណ្ណ និងវិញ្ញាបនបត្រផ្លូវការតាមកូដ QR។',
    },
    requirements: [
      { en: 'Official document bearing the Verify.gov.kh standard QR code.', km: 'ឯកសារផ្លូវការដែលមានកូដ QR ស្តង់ដារ Verify.gov.kh។' },
      { en: 'Any smartphone camera or standard web browser.', km: 'កាមេរ៉ាទូរសព្ទឆ្លាតវៃ ឬកម្មវិធីរុករកគេហទំព័រ។' },
    ],
  },
  {
    id: 'srv-domain',
    domain: 'public',
    icon: 'domain',
    title: {
      en: '.KH Domain Name Registration',
      km: 'ចុះឈ្មោះដែនជាតិ .KH',
    },
    shortUrl: 'domain.gov.kh',
    description: {
      en: 'Register official Cambodian country-code domain names (.kh, .com.kh, .gov.kh, .edu.kh) online.',
      km: 'ចុះឈ្មោះឈ្មោះដែនជាតិកម្ពុជា (.kh, .com.kh, .gov.kh, .edu.kh) តាមអនឡាញ។',
    },
    requirements: [
      { en: 'Business registration or institutional authorization letter.', km: 'វិញ្ញាបនបត្រចុះបញ្ជីពាណិជ្ជកម្ម ឬលិខិតបញ្ជាក់ស្ថាប័ន។' },
      { en: 'Valid contact details and primary DNS configuration.', km: 'ព័ត៌មានទំនាក់ទំនង និងទិន្នន័យ DNS។' },
    ],
  },
  {
    id: 'srv-telecom-license',
    domain: 'telecom',
    icon: 'radio',
    title: {
      en: 'Telecom Licensing & Type Approval',
      km: 'អាជ្ញាបណ្ណទូរគមនាគមន៍ និងការអនុម័តប្រភេទឧបករណ៍',
    },
    shortUrl: 'trc.gov.kh',
    description: {
      en: 'Submit online applications for telecom equipment certification, spectrum allocation, and ISP license renewals.',
      km: 'ដាក់ពាក្យស្នើសុំវិញ្ញាបនបត្រឧបករណ៍ទូរគមនាគមន៍ វិសាលគម និងអាជ្ញាបណ្ណ។',
    },
    requirements: [
      { en: 'Technical datasheets and international compliance certificates.', km: 'ឯកសារបច្ចេកទេស និងវិញ្ញាបនបត្រអនុលោមភាពអន្តរជាតិ។' },
      { en: 'Registered company entity profile with TRC.', km: 'ព័ត៌មានក្រុមហ៊ុនដែលបានចុះបញ្ជីជាមួយនិយ័តករ។' },
    ],
  },
  {
    id: 'srv-post-track',
    domain: 'postal',
    icon: 'mail',
    title: {
      en: 'Cambodia Post Tracking & Postcode',
      km: 'តាមដានបញ្ញើ និងស្វែងរកលេខកូដប្រៃសណីយ៍',
    },
    shortUrl: 'cambodiapost.com.kh',
    description: {
      en: 'Track domestic and international EMS parcels in real time and look up official commune postal codes nationwide.',
      km: 'តាមដានកញ្ចប់បញ្ញើក្នុង និងក្រៅប្រទេស និងស្វែងរកលេខកូដប្រៃសណីយ៍ទូទាំងប្រទេស។',
    },
    requirements: [
      { en: '13-character EMS or registered mail tracking number.', km: 'លេខកូដតាមដានបញ្ញើ EMS ចំនួន ១៣ ខ្ទង់។' },
    ],
  },
  {
    id: 'srv-camcert',
    domain: 'security',
    icon: 'shield',
    title: {
      en: 'Cyber Incident Reporting (CamCERT)',
      km: 'រាយការណ៍ឧប្បត្តិហេតុសាយប័រ (CamCERT)',
    },
    shortUrl: 'camcert.gov.kh',
    description: {
      en: 'Report phishing domains, ransomware incidents, and security vulnerabilities affecting Cambodian digital services.',
      km: 'រាយការណ៍ករណីឆបោកអនឡាញ មេរោគកុំព្យូទ័រ និងចំណុចខ្សោយសុវត្ថិភាព។',
    },
    requirements: [
      { en: 'Description of incident, affected URL/domain, and contact email.', km: 'ព័ត៌មានលម្អិតពីហេតុការណ៍ អាសយដ្ឋានគេហទំព័រ និងអ៊ីមែលទំនាក់ទំនង។' },
    ],
  },
  {
    id: 'srv-scholarship',
    domain: 'public',
    icon: 'award',
    title: {
      en: 'Digital Talent Scholarship Portal',
      km: 'ប្រព័ន្ធស្នើសុំអាហារូបករណ៍ឌីជីថល',
    },
    shortUrl: 'scholarship.mptc.gov.kh',
    description: {
      en: 'Online registration and exam scheduling for the Techo Digital Talent Scholarship and public ICT fellowships.',
      km: 'ចុះឈ្មោះប្រឡងអាហារូបករណ៍ទេពកោសល្យឌីជីថលតេជោតាមប្រព័ន្ធអនឡាញ។',
    },
    requirements: [
      { en: 'Bac II high school certificate verified via Verify.gov.kh.', km: 'សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិដែលអាចផ្ទៀងផ្ទាត់បាន។' },
      { en: 'National ID card or birth certificate copy.', km: 'អត្តសញ្ញាណប័ណ្ណសញ្ជាតិខ្មែរ ឬសំបុត្រកំណើត។' },
    ],
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-01',
    type: 'policy',
    code: 'MPTC-POL-2022',
    year: '2022',
    date: 'February 2022',
    fileSize: '4.2 MB',
    pages: 84,
    title: {
      en: 'Cambodia Digital Government Policy 2022–2035',
      km: 'គោលនយោបាយរដ្ឋាភិបាលឌីជីថលកម្ពុជា ២០២២–២០៣៥',
    },
    summary: {
      en: 'National strategic roadmap guiding citizen-centric digital public services, government cloud architecture, and inter-ministerial data exchange.',
      km: 'ផែនទីបង្ហាញផ្លូវជាតិដឹកនាំការធ្វើឌីជីថលភាវូបនីយកម្មសេវាសាធារណៈ និងការផ្លាស់ប្តូរទិន្នន័យរវាងក្រសួង-ស្ថាប័ន។',
    },
  },
  {
    id: 'pub-02',
    type: 'law',
    code: 'NS-RKM-1215',
    year: '2015',
    date: 'December 2015',
    fileSize: '2.8 MB',
    pages: 56,
    title: {
      en: 'Law on Telecommunications of the Kingdom of Cambodia',
      km: 'ច្បាប់ស្តីពីទូរគមនាគមន៍នៃព្រះរាជាណាចក្រកម្ពុជា',
    },
    summary: {
      en: 'Primary statutory framework governing infrastructure licensing, spectrum allocation, consumer rights, and fair competition.',
      km: 'ក្របខណ្ឌច្បាប់គ្រប់គ្រងអាជ្ញាបណ្ណហេដ្ឋារចនាសម្ព័ន្ធ វិសាលគម និងសិទ្ធិអ្នកប្រើប្រាស់។',
    },
  },
  {
    id: 'pub-03',
    type: 'report',
    code: 'MPTC-ANN-2025',
    year: '2025',
    date: 'January 2026',
    fileSize: '6.5 MB',
    pages: 112,
    title: {
      en: 'Annual Achievement Report on Posts, Telecom & Digital Transformation 2025',
      km: 'របាយការណ៍សមិទ្ធផលការងារប្រចាំឆ្នាំ ២០២៥',
    },
    summary: {
      en: 'Comprehensive statistical overview covering mobile broadband growth, rural coverage expansion, postal modernization, and cybersecurity milestones.',
      km: 'របាយការណ៍ស្ថិតិគ្រប់ជ្រុងជ្រោយស្តីពីកំណើនអ៊ីនធឺណិត ទូរគមនាគមន៍ និងប្រៃសណីយ៍។',
    },
  },
  {
    id: 'pub-04',
    type: 'guideline',
    code: 'MPTC-GDL-2025',
    year: '2025',
    date: 'September 2025',
    fileSize: '1.9 MB',
    pages: 38,
    title: {
      en: 'Technical Guidelines for Government Website Accessibility & Security',
      km: 'គោលការណ៍ណែនាំបច្ចេកទេសស្តីពីសន្តិសុខ និងភាពងាយស្រួលប្រើប្រាស់គេហទំព័ររដ្ឋាភិបាល',
    },
    summary: {
      en: 'Unified design, Khmer Unicode typography, mobile responsiveness, and TLS hardening standards for all .gov.kh public web portals.',
      km: 'ស្តង់ដាររចនា អក្សរយូនីកូដខ្មែរ និងសន្តិសុខសម្រាប់គេហទំព័រ .gov.kh ទាំងអស់។',
    },
  },
  {
    id: 'pub-05',
    type: 'policy',
    code: 'RGC-POL-2021',
    year: '2021',
    date: 'June 2021',
    fileSize: '5.1 MB',
    pages: 96,
    title: {
      en: 'Cambodia Digital Economy and Society Policy Framework 2021–2035',
      km: 'ក្របខណ្ឌគោលនយោបាយសេដ្ឋកិច្ចនិងសង្គមឌីជីថលកម្ពុជា ២០២១–២០៣៥',
    },
    summary: {
      en: 'Long-term national blueprint built on three pillars: digital citizens, digital government, and digital business.',
      km: 'ចក្ខុវិស័យជាតិរយៈពេលវែងឈរលើសសរស្តម្ភ ពលរដ្ឋឌីជីថល រដ្ឋាភិបាលឌីជីថល និងធុរកិច្ចឌីជីថល។',
    },
  },
  {
    id: 'pub-06',
    type: 'law',
    code: 'SUB-DEC-2024',
    year: '2024',
    date: 'August 2024',
    fileSize: '1.4 MB',
    pages: 24,
    title: {
      en: 'Sub-Decree on National Document Verification Platform (Verify.gov.kh)',
      km: 'អនុក្រឹត្យស្តីពីការបង្កើតនិងគ្រប់គ្រងថ្នាលផ្ទៀងផ្ទាត់ឯកសារ Verify.gov.kh',
    },
    summary: {
      en: 'Establishes the legal validity of standard QR-verified public documents issued across ministries and educational institutions.',
      km: 'កំណត់តម្លៃគតិយុត្តនៃឯកសារសាធារណៈដែលផ្ទៀងផ្ទាត់តាមប្រព័ន្ធ Verify.gov.kh។',
    },
  },
];

export const VIDEOS: VideoItem[] = [
  {
    id: 'vid-1',
    category: { en: 'Event Highlight', km: 'វីដេអូព្រឹត្តិការណ៍' },
    duration: '04:18',
    date: '16 March 2026',
    thumbnail: ASSETS.newsSummit,
    youtubeId: 'dQw4w9WgXcQ',
    title: {
      en: 'Highlights: Regional Ministerial Conference on Digital Credentials',
      km: 'ទិដ្ឋភាពសំខាន់ៗ៖ សន្និសីទថ្នាក់រដ្ឋមន្ត្រីតំបន់ស្តីពីឯកសារឌីជីថល',
    },
    description: {
      en: 'Summary of ministerial keynotes, bilateral signings, and technical demonstrations in Phnom Penh.',
      km: 'សេចក្តីសង្ខេបនៃសុន្ទរកថា និងការបង្ហាញបច្ចេកវិទ្យានៅរាជធានីភ្នំពេញ។',
    },
  },
  {
    id: 'vid-2',
    category: { en: 'Infrastructure', km: 'ហេដ្ឋារចនាសម្ព័ន្ធ' },
    duration: '03:45',
    date: '09 March 2026',
    thumbnail: ASSETS.heroTelecom,
    youtubeId: 'ysz5S6PUM-U',
    title: {
      en: 'Connecting Rural Communities: Phase III Broadband Rollout',
      km: 'ការតភ្ជាប់សហគមន៍ជនបទ៖ គម្រោងពង្រីកសេវាអ៊ីនធឺណិតដំណាក់កាលទី៣',
    },
    description: {
      en: 'Inside our nationwide effort to deliver resilient mobile broadband to remote communes across northeastern Cambodia.',
      km: 'បេសកកម្មពង្រីកសេវាទូរសព្ទ និងអ៊ីនធឺណិតដល់ឃុំដាច់ស្រយាល។',
    },
  },
  {
    id: 'vid-3',
    category: { en: 'Youth & Education', km: 'យុវជន និងការអប់រំ' },
    duration: '05:02',
    date: '21 February 2026',
    thumbnail: ASSETS.activityYouth,
    youtubeId: 'jNQXAC9IVRw',
    title: {
      en: 'Empowering Cambodia’s Next Generation of Digital Engineers',
      km: 'ការបណ្តុះបណ្តាលវិស្វករឌីជីថលជំនាន់ថ្មីនៅកម្ពុជា',
    },
    description: {
      en: 'Stories from Techo Digital Talent Scholarship recipients and provincial Community Tech Centers.',
      km: 'រឿងរ៉ាវជោគជ័យរបស់និស្សិតអាហារូបករណ៍ទេពកោសល្យឌីជីថលតេជោ។',
    },
  },
];

export const PHOTOS: PhotoItem[] = [
  {
    id: 'ph-1',
    category: 'ceremony',
    date: '16 March 2026',
    image: ASSETS.newsSummit,
    title: {
      en: 'Digital Government Ministerial Plenary',
      km: 'កិច្ចប្រជុំពេញអង្គថ្នាក់រដ្ឋមន្ត្រីរដ្ឋាភិបាលឌីជីថល',
    },
    caption: {
      en: 'Ministers and regional delegations gather at the plenary hall in Phnom Penh.',
      km: 'រដ្ឋមន្ត្រី និងគណៈប្រតិភូតំបន់ចូលរួមកិច្ចប្រជុំនៅរាជធានីភ្នំពេញ។',
    },
  },
  {
    id: 'ph-2',
    category: 'infrastructure',
    date: '09 March 2026',
    image: ASSETS.heroTelecom,
    title: {
      en: 'Highland Telecommunications Tower & Earth Station',
      km: 'បង្គោលអង់តែនទូរគមនាគមន៍ និងស្ថានីយផ្កាយរណប',
    },
    caption: {
      en: 'Expanding resilient rural network coverage with solar backup systems.',
      km: 'ការពង្រីកបណ្តាញសេវាជនបទជាមួយប្រព័ន្ធថាមពលព្រះអាទិត្យ។',
    },
  },
  {
    id: 'ph-3',
    category: 'infrastructure',
    date: '02 March 2026',
    image: ASSETS.heroPostal,
    title: {
      en: 'Automated National Postal Sorting Atrium',
      km: 'មជ្ឈមណ្ឌលបែងចែកបញ្ញើប្រៃសណីយ៍ស្វ័យប្រវត្តិ',
    },
    caption: {
      en: 'High-speed parcel logistics supporting domestic SMEs and cross-border commerce.',
      km: 'ប្រព័ន្ធភស្តុភារកម្មល្បឿនលឿនគាំទ្រអាជីវកម្មក្នុងស្រុក។',
    },
  },
  {
    id: 'ph-4',
    category: 'youth',
    date: '21 February 2026',
    image: ASSETS.activityYouth,
    title: {
      en: 'Community Tech Center Student Collaboration',
      km: 'ការសិក្សាស្រាវជ្រាវរបស់និស្សិតនៅមជ្ឈមណ្ឌលបច្ចេកវិទ្យា',
    },
    caption: {
      en: 'Young engineers designing accessible public service interfaces in Phnom Penh.',
      km: 'វិស្វករវ័យក្មេងកំពុងអភិវឌ្ឍន៍កម្មវិធីសេវាសាធារណៈ។',
    },
  },
  {
    id: 'ph-5',
    category: 'summit',
    date: '14 February 2026',
    image: ASSETS.heroSkyline,
    title: {
      en: 'Phnom Penh Civic Connectivity Corridor',
      km: 'ច្រករបៀងតភ្ជាប់ឌីជីថលរាជធានីភ្នំពេញ',
    },
    caption: {
      en: 'Dusk view across the capital’s modernizing institutional riverfront.',
      km: 'ទិដ្ឋភាពរាជធានីភ្នំពេញនាពេលព្រលប់។',
    },
  },
  {
    id: 'ph-6',
    category: 'ceremony',
    date: '04 February 2026',
    image: ASSETS.ministerPortrait,
    title: {
      en: 'Official Portrait of the Minister',
      km: 'រូបថតផ្លូវការរបស់រដ្ឋមន្ត្រី',
    },
    caption: {
      en: 'Ministry of Posts and Telecommunications, Kingdom of Cambodia.',
      km: 'ក្រសួងប្រៃសណីយ៍និងទូរគមនាគមន៍ ព្រះរាជាណាចក្រកម្ពុជា។',
    },
  },
];

export const LEADERSHIP: LeaderItem[] = [
  {
    id: 'ldr-minister',
    tier: 'minister',
    name: MINISTER_PROFILE.name,
    role: MINISTER_PROFILE.title,
    portfolio: {
      en: 'Overall leadership of national postal, telecommunications, ICT, and digital government transformation mandates.',
      km: 'ដឹកនាំជារួមលើវិស័យប្រៃសណីយ៍ ទូរគមនាគមន៍ បច្ចេកវិទ្យាគមនាគមន៍និងព័ត៌មាន និងរដ្ឋាភិបាលឌីជីថល។',
    },
    image: ASSETS.ministerPortrait,
  },
  {
    id: 'ldr-sec-1',
    tier: 'secretary',
    name: { en: 'H.E. Kan Channmeta', km: 'ឯកឧត្តម កាន ច័ន្ទមេត្តា' },
    role: { en: 'Secretary of State', km: 'រដ្ឋលេខាធិការ' },
    portfolio: {
      en: 'Digital Economy Policy, Regional Cooperation & International Organizations',
      km: 'គោលនយោបាយសេដ្ឋកិច្ចឌីជីថល និងកិច្ចសហប្រតិបត្តិការអន្តរជាតិ',
    },
  },
  {
    id: 'ldr-sec-2',
    tier: 'secretary',
    name: { en: 'H.E. So Visothy', km: 'ឯកឧត្តម សូ វិសុទ្ធី' },
    role: { en: 'Secretary of State', km: 'រដ្ឋលេខាធិការ' },
    portfolio: {
      en: 'Cybersecurity Governance, Digital Infrastructure & Public Platforms',
      km: 'អភិបាលកិច្ចសន្តិសុខសាយប័រ និងហេដ្ឋារចនាសម្ព័ន្ធឌីជីថល',
    },
  },
  {
    id: 'ldr-sec-3',
    tier: 'secretary',
    name: { en: 'H.E. Khov Makara', km: 'ឯកឧត្តម ខូវ មករា' },
    role: { en: 'Secretary of State', km: 'រដ្ឋលេខាធិការ' },
    portfolio: {
      en: 'Telecommunications Sector Reform, Spectrum & Quality Standards',
      km: 'កំណែទម្រង់វិស័យទូរគមនាគមន៍ និងស្តង់ដារគុណភាពសេវា',
    },
  },
  {
    id: 'ldr-us-1',
    tier: 'undersecretary',
    name: { en: 'H.E. Seng Sopheap', km: 'ឯកឧត្តម សេង សុភាព' },
    role: { en: 'Under Secretary of State', km: 'អនុរដ្ឋលេខាធិការ' },
    portfolio: {
      en: 'Postal Sector Modernization & Universal Service Programs',
      km: 'ទំនើបកម្មវិស័យប្រៃសណីយ៍ និងសេវាសកល',
    },
  },
  {
    id: 'ldr-us-2',
    tier: 'undersecretary',
    name: { en: 'H.E. Chhinh Sopheak', km: 'ឯកឧត្តម ឈិន សុភ័ក្ត្រ' },
    role: { en: 'Under Secretary of State', km: 'អនុរដ្ឋលេខាធិការ' },
    portfolio: {
      en: 'Digital Literacy, Scholarships & Community Tech Centers',
      km: 'អក្ខរកម្មឌីជីថល អាហារូបករណ៍ និងមជ្ឈមណ្ឌលបច្ចេកវិទ្យាសហគមន៍',
    },
  },
  {
    id: 'ldr-us-3',
    tier: 'undersecretary',
    name: { en: 'H.E. Lim Sokunthea', km: 'លោកជំទាវ លឹម សុគន្ធា' },
    role: { en: 'Under Secretary of State', km: 'អនុរដ្ឋលេខាធិការ' },
    portfolio: {
      en: 'Legal Affairs, Personal Data Protection & Regulatory Compliance',
      km: 'កិច្ចការច្បាប់ និងការការពារទិន្នន័យបុគ្គល',
    },
  },
];

export const ABOUT_MILESTONES = [
  {
    year: '2021',
    title: {
      en: 'Cambodia Digital Economy & Society Policy Framework',
      km: 'ក្របខណ្ឌគោលនយោបាយសេដ្ឋកិច្ចនិងសង្គមឌីជីថលកម្ពុជា',
    },
    desc: {
      en: 'National blueprint launched to guide digital citizens, government, and business through 2035.',
      km: 'ចក្ខុវិស័យជាតិជំរុញពលរដ្ឋឌីជីថល រដ្ឋាភិបាលឌីជីថល និងធុរកិច្ចឌីជីថល។',
    },
  },
  {
    year: '2022',
    title: {
      en: 'Cambodia Digital Government Policy 2022–2035',
      km: 'គោលនយោបាយរដ្ឋាភិបាលឌីជីថលកម្ពុជា ២០២២–២០៣៥',
    },
    desc: {
      en: 'Unified interoperability roadmap, cloud-first adoption, and citizen service transformation.',
      km: 'ផែនទីបង្ហាញផ្លូវអន្តរប្រតិបត្តិការ និងការផ្តល់សេវាសាធារណៈឌីជីថល។',
    },
  },
  {
    year: '2023',
    title: {
      en: 'Launch of Verify.gov.kh Official Document Platform',
      km: 'ការដាក់ឱ្យប្រើប្រាស់ថ្នាល Verify.gov.kh',
    },
    desc: {
      en: 'Cryptographic QR verification adopted across national examinations and ministry certificates.',
      km: 'ការប្រើប្រាស់កូដ QR ផ្ទៀងផ្ទាត់ឯកសារលើវិញ្ញាបនបត្រជាតិ។',
    },
  },
  {
    year: '2025',
    title: {
      en: 'Nationwide Rural Broadband & Community Tech Expansion',
      km: 'ការពង្រីកអ៊ីនធឺណិតជនបទ និងមជ្ឈមណ្ឌលបច្ចេកវិទ្យាសហគមន៍',
    },
    desc: {
      en: 'High-speed connectivity extended to remote communes and provincial public high schools.',
      km: 'ការតភ្ជាប់អ៊ីនធឺណិតល្បឿនលឿនដល់ឃុំដាច់ស្រយាល និងវិទ្យាល័យខេត្ត។',
    },
  },
];
