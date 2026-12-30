import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Play,
  QrCode,
  Radio,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import {
  ACTIVITIES,
  ANNOUNCEMENTS,
  ASSETS,
  DEPARTMENTS,
  DIGITAL_SERVICES,
  EVENTS,
  MINISTER_PROFILE,
  NATIONAL_STATS,
  NEWS_ARTICLES,
  PHOTOS,
  PUBLICATIONS,
  UI_TEXT,
  VIDEOS,
} from '../data/portalData';
import { DepartmentItem, DigitalServiceItem, Language, PageRoute } from '../data/types';
import { downloadEventIcs, downloadPublicationBrief } from '../utils/downloads';
import { HeroSlider } from './HeroSlider';
import { ActiveModal } from './PortalModals';
import { SmartImage } from './SmartImage';

interface HomeViewProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (modal: ActiveModal) => void;
}

function getDeptIcon(icon: DepartmentItem['icon']) {
  const cls = 'w-5 h-5';
  switch (icon) {
    case 'cpu':
      return <Cpu className={cls} />;
    case 'mail':
      return <Mail className={cls} />;
    case 'radio':
      return <Radio className={cls} />;
    case 'building':
      return <Building2 className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'scale':
      return <Scale className={cls} />;
    case 'graduation':
      return <GraduationCap className={cls} />;
    default:
      return <Globe className={cls} />;
  }
}

function getServiceIcon(icon: DigitalServiceItem['icon']) {
  const cls = 'w-6 h-6';
  switch (icon) {
    case 'verify':
      return <QrCode className={cls} />;
    case 'domain':
      return <Globe className={cls} />;
    case 'radio':
      return <Radio className={cls} />;
    case 'mail':
      return <Mail className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'award':
      return <Award className={cls} />;
  }
}

export function HomeView({ lang, onNavigate, onOpenModal }: HomeViewProps) {
  const [pubFilter, setPubFilter] = useState<'all' | 'law' | 'policy' | 'report' | 'guideline'>('all');
  const [photoFilter, setPhotoFilter] = useState<'all' | 'ceremony' | 'infrastructure' | 'youth' | 'summit'>('all');

  const featuredAnnouncement = ANNOUNCEMENTS[0];
  const otherAnnouncements = ANNOUNCEMENTS.slice(1);
  const featuredNews = NEWS_ARTICLES[0];
  const secondaryNews = NEWS_ARTICLES.slice(1);

  const filteredPubs =
    pubFilter === 'all' ? PUBLICATIONS : PUBLICATIONS.filter((p) => p.type === pubFilter);

  const filteredPhotos =
    photoFilter === 'all' ? PHOTOS : PHOTOS.filter((p) => p.category === photoFilter);

  const scrollToServices = () => {
    const el = document.getElementById('digital-services');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* B. Hero Section */}
      <HeroSlider lang={lang} onNavigate={onNavigate} onJumpToServices={scrollToServices} />

      {/* L. Statistics & Achievements Strip (immediately adjacent to hero claim) */}
      <section aria-label="National Digital Indicators" className="bg-white border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-slate-200">
            {NATIONAL_STATS.map((stat) => (
              <div key={stat.id} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-bold text-3xl sm:text-[34px] text-[#004282] tabular-nums tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-[12px] font-semibold text-[#F58220]">
                    {stat.unit[lang]}
                  </span>
                </div>
                <div className="mt-1.5 text-[14px] font-semibold text-slate-900">
                  {stat.label[lang]}
                </div>
                <div className="mt-0.5 text-[12px] text-slate-500">
                  {stat.context[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C. Welcome Message from the Minister */}
      <section className="py-16 lg:py-20 bg-[#f7f9fc]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-4 relative bg-slate-100 min-h-[340px]">
              <SmartImage
                src={ASSETS.ministerPortrait}
                alt={MINISTER_PROFILE.name[lang]}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="lg:col-span-8 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-[13px] font-semibold text-[#F58220] mb-2">
                {UI_TEXT.welcomeHeading[lang]}
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#004282] tracking-tight text-balance">
                {MINISTER_PROFILE.name[lang]}
              </h2>
              <p className="text-[14px] font-medium text-slate-600 mt-1">
                {MINISTER_PROFILE.title[lang]}
              </p>
              <p className="mt-6 text-[16px] sm:text-[17px] text-slate-800 leading-relaxed max-w-2xl">
                “{MINISTER_PROFILE.excerpt[lang]}”
              </p>
              <p className="mt-4 text-[15px] text-slate-600 leading-relaxed max-w-2xl">
                {MINISTER_PROFILE.intro[lang]}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'minister' })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#004282] hover:bg-[#03409B] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                >
                  <span>{UI_TEXT.readMore[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('leadership')}
                  className="text-[14px] font-semibold text-[#004282] hover:text-[#F58220] transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Meet Ministry Leadership' : 'មើលថ្នាក់ដឹកនាំក្រសួង'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Latest Announcements */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10 pb-4 border-b border-slate-200">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#004282] tracking-tight">
                {UI_TEXT.announcementsHeading[lang]}
              </h2>
              <p className="mt-1.5 text-[14px] text-slate-600">
                {lang === 'en'
                  ? 'Official notices, directives, regulatory consultations, and public programs.'
                  : 'សេចក្តីជូនដំណឹង សេចក្តីណែនាំ និងកម្មវិធីសាធារណៈផ្លូវការ។'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#004282] hover:text-[#F58220] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{UI_TEXT.viewAll[lang]}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Featured Announcement */}
            <article className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#004282] to-[#03409B] text-white p-8 flex flex-col justify-between">
              <div>
                <div className="text-[12px] text-[#7fd6f5] font-medium tabular-nums mb-4">
                  {lang === 'en' ? 'Featured Notice' : 'សេចក្តីជូនដំណឹងពិសេស'}
                  <span className="mx-2 text-white/40">·</span>
                  {featuredAnnouncement.reference}
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl leading-snug text-balance">
                  {featuredAnnouncement.title[lang]}
                </h3>
                <p className="mt-4 text-[14px] sm:text-[15px] text-white/85 leading-relaxed">
                  {featuredAnnouncement.summary[lang]}
                </p>
              </div>
              <div className="mt-8 pt-5 border-t border-white/15 flex items-center justify-between gap-4">
                <span className="text-[12px] text-white/75 tabular-nums">
                  {lang === 'en' ? featuredAnnouncement.date : featuredAnnouncement.dateKm}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'announcement', item: featuredAnnouncement })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F58220] hover:bg-[#e07213] text-white text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{UI_TEXT.readMore[lang]}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>

            {/* Ledger List */}
            <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200 flex flex-col justify-center">
              {otherAnnouncements.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenModal({ type: 'announcement', item })}
                  className="w-full text-left py-6 group flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-slate-50/70 transition-colors px-2 -mx-2 rounded-lg cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-slate-500 tabular-nums mb-1.5">
                      <span className="font-semibold text-[#C71511] capitalize">
                        {item.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{lang === 'en' ? item.date : item.dateKm}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.reference}</span>
                    </div>
                    <h3 className="font-display font-semibold text-[16px] sm:text-[17px] text-slate-900 group-hover:text-[#004282] transition-colors leading-snug">
                      {item.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-slate-600 line-clamp-2">
                      {item.summary[lang]}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#F58220] shrink-0 mt-1 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* E. Latest News (Editorial 3-Tier Salience) */}
      <section className="py-16 lg:py-20 bg-[#f7f9fc]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10 pb-4 border-b border-slate-200">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#004282] tracking-tight">
                {UI_TEXT.newsHeading[lang]}
              </h2>
              <p className="mt-1.5 text-[14px] text-slate-600">
                {lang === 'en'
                  ? 'Policy developments, international cooperation, and national infrastructure progress.'
                  : 'វឌ្ឍនភាពគោលនយោបាយ កិច្ចសហប្រតិបត្តិការអន្តរជាតិ និងហេដ្ឋារចនាសម្ព័ន្ធជាតិ។'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#004282] hover:text-[#F58220] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{UI_TEXT.viewAll[lang]}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Lead Story */}
            <article
              onClick={() => onOpenModal({ type: 'news', item: featuredNews })}
              className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 overflow-hidden group cursor-pointer flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <SmartImage
                  src={featuredNews.image}
                  alt={featuredNews.title[lang]}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                <div>
                  <div className="text-[12px] text-slate-500 tabular-nums mb-2">
                    <span className="font-semibold text-[#004282] capitalize">
                      {featuredNews.category}
                    </span>
                    <span className="mx-2">·</span>
                    <span>{lang === 'en' ? featuredNews.date : featuredNews.dateKm}</span>
                    <span className="mx-2">·</span>
                    <span>{featuredNews.readTime[lang]}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 group-hover:text-[#004282] transition-colors leading-snug">
                    {featuredNews.title[lang]}
                  </h3>
                  <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
                    {featuredNews.excerpt[lang]}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#F58220]">
                  <span>{UI_TEXT.readMore[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </article>

            {/* Secondary Stacked Stories */}
            <div className="lg:col-span-5 flex flex-col gap-5 justify-between">
              {secondaryNews.map((article) => (
                <article
                  key={article.id}
                  onClick={() => onOpenModal({ type: 'news', item: article })}
                  className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex gap-4 group cursor-pointer hover:border-[#004282]/35 transition-colors flex-1 items-center"
                >
                  <div className="w-28 sm:w-32 aspect-[4/3] rounded-lg overflow-hidden shrink-0 bg-slate-100">
                    <SmartImage
                      src={article.image}
                      alt={article.title[lang]}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-500 tabular-nums mb-1">
                      <span className="font-semibold text-[#14B1E7] capitalize">
                        {article.category}
                      </span>
                      <span className="mx-1.5">·</span>
                      <span>{lang === 'en' ? article.date : article.dateKm}</span>
                    </div>
                    <h3 className="font-display font-semibold text-[15px] text-slate-900 group-hover:text-[#004282] transition-colors leading-snug line-clamp-2">
                      {article.title[lang]}
                    </h3>
                    <p className="mt-1 text-[13px] text-slate-600 line-clamp-2">
                      {article.excerpt[lang]}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H. Digital Public Services */}
      <section
        id="digital-services"
        className="py-16 lg:py-20 bg-[#003468] text-white"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-5 border-b border-white/15">
            <div className="max-w-xl">
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                {UI_TEXT.servicesHeading[lang]}
              </h2>
              <p className="mt-2 text-[14px] sm:text-[15px] text-slate-200 leading-relaxed">
                {lang === 'en'
                  ? 'Verified online public services for citizens, telecom operators, merchants, and students.'
                  : 'សេវាសាធារណៈអនឡាញផ្លូវការសម្រាប់ប្រជាពលរដ្ឋ ប្រតិបត្តិករ អាជីវករ និងនិស្សិត។'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('departments')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#7fd6f5] hover:text-[#F58220] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{lang === 'en' ? 'View All Institutions' : 'មើលស្ថាប័នពាក់ព័ន្ធ'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIGITAL_SERVICES.map((srv) => (
              <div
                key={srv.id}
                onClick={() => onOpenModal({ type: 'service', item: srv })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenModal({ type: 'service', item: srv });
                  }
                }}
                className="bg-white/7 hover:bg-white/12 border border-white/12 hover:border-[#14B1E7]/60 rounded-2xl p-6 transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#14B1E7]/18 text-[#7fd6f5] flex items-center justify-center mb-5">
                    {getServiceIcon(srv.icon)}
                  </div>
                  <h3 className="font-display font-semibold text-[17px] text-white leading-snug">
                    {srv.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-[14px] text-slate-200/85 leading-relaxed">
                    {srv.description[lang]}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[13px]">
                  <span className="text-[#7fd6f5] font-medium">{srv.shortUrl}</span>
                  <ExternalLink className="w-4 h-4 text-white/60 group-hover:text-[#F58220] transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. Ministry Departments */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10 pb-4 border-b border-slate-200">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#004282] tracking-tight">
                {UI_TEXT.departmentsHeading[lang]}
              </h2>
              <p className="mt-1.5 text-[14px] text-slate-600">
                {lang === 'en'
                  ? 'General departments, specialized directorates, regulators, and research institutions.'
                  : 'អគ្គនាយកដ្ឋាន នាយកដ្ឋានជំនាញ និយ័តករ និងគ្រឹះស្ថានស្រាវជ្រាវជាតិ។'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('departments')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#004282] hover:text-[#F58220] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{UI_TEXT.viewAll[lang]}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() => onOpenModal({ type: 'department', item: dept })}
                className="text-left bg-[#f7f9fc] hover:bg-white rounded-xl border border-slate-200 hover:border-[#004282]/40 p-5 transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#004282]/8 text-[#004282] flex items-center justify-center group-hover:bg-[#004282] group-hover:text-white transition-colors">
                      {getDeptIcon(dept.icon)}
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                      {dept.acronym}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-[15px] text-slate-900 leading-snug">
                    {dept.name[lang]}
                  </h3>
                  <p className="mt-2 text-[13px] text-slate-600 leading-relaxed line-clamp-3">
                    {dept.description[lang]}
                  </p>
                </div>
                <span className="mt-4 text-[12px] font-semibold text-[#004282] group-hover:text-[#F58220] transition-colors">
                  {lang === 'en' ? 'View Mandate →' : 'មើលតួនាទី →'}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* F. Events & Activities */}
      <section className="py-16 lg:py-20 bg-[#f7f9fc]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10 pb-4 border-b border-slate-200">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#004282] tracking-tight">
                {UI_TEXT.eventsHeading[lang]}
              </h2>
              <p className="mt-1.5 text-[14px] text-slate-600">
                {lang === 'en'
                  ? 'Upcoming forums, workshops, official meetings, and recent field missions.'
                  : 'វេទិកា សិក្ខាសាលា កិច្ចប្រជុំផ្លូវការ និងបេសកកម្មចុះមូលដ្ឋាន។'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#004282] hover:text-[#F58220] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{UI_TEXT.viewAll[lang]}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Upcoming Events */}
            <div className="lg:col-span-6 space-y-4">
              {EVENTS.slice(0, 3).map((evt) => (
                <div
                  key={evt.id}
                  className="bg-white rounded-xl border border-slate-200 p-5 flex gap-5 items-start"
                >
                  <div className="w-16 shrink-0 rounded-lg bg-[#004282] text-white text-center py-2.5 tabular-nums">
                    <div className="text-[11px] font-medium text-[#7fd6f5]">{evt.month[lang]}</div>
                    <div className="text-2xl font-display font-bold leading-none mt-0.5">{evt.day}</div>
                    <div className="text-[10px] text-white/75 mt-1">{evt.year}</div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[12px] text-slate-500 flex items-center gap-2 flex-wrap mb-1">
                      <span className="font-semibold text-[#F58220] capitalize">{evt.type}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{evt.time}</span>
                    </div>
                    <h3 className="font-display font-semibold text-[16px] text-slate-900 leading-snug">
                      {evt.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-slate-600 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{evt.location[lang]}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => downloadEventIcs(evt, lang)}
                      className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#004282] hover:text-[#F58220] transition-colors cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{UI_TEXT.addToCalendar[lang]}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Activities */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ACTIVITIES.map((act, idx) => (
                <article
                  key={act.id}
                  onClick={() => onNavigate('activities')}
                  className={`bg-white rounded-xl border border-slate-200 overflow-hidden group cursor-pointer ${
                    idx === 0 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className={`${idx === 0 ? 'aspect-[21/9]' : 'aspect-[4/3]'} w-full overflow-hidden bg-slate-100`}>
                    <SmartImage
                      src={act.image}
                      alt={act.title[lang]}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-[11px] text-slate-500 tabular-nums mb-1">
                      {lang === 'en' ? act.date : act.dateKm} · {act.location[lang]}
                    </div>
                    <h3 className="font-display font-semibold text-[15px] text-slate-900 group-hover:text-[#004282] transition-colors leading-snug">
                      {act.title[lang]}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* I. Publications & Resources */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#004282] tracking-tight">
                {UI_TEXT.publicationsHeading[lang]}
              </h2>
              <p className="mt-1.5 text-[14px] text-slate-600">
                {lang === 'en'
                  ? 'Laws, sub-decrees, strategic policies, annual achievement reports, and technical guidelines.'
                  : 'ច្បាប់ អនុក្រឹត្យ គោលនយោបាយ របាយការណ៍ប្រចាំឆ្នាំ និងគោលការណ៍ណែនាំបច្ចេកទេស។'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg" role="tablist">
              {(
                [
                  { id: 'all', label: { en: 'All', km: 'ទាំងអស់' } },
                  { id: 'policy', label: { en: 'Policies', km: 'គោលនយោបាយ' } },
                  { id: 'law', label: { en: 'Laws', km: 'ច្បាប់' } },
                  { id: 'report', label: { en: 'Reports', km: 'របាយការណ៍' } },
                  { id: 'guideline', label: { en: 'Guidelines', km: 'គោលការណ៍' } },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={pubFilter === tab.id}
                  onClick={() => setPubFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    pubFilter === tab.id
                      ? 'bg-white text-[#004282] shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-b border-slate-200 divide-y divide-slate-200">
            {filteredPubs.map((pub) => (
              <div
                key={pub.id}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors px-2 -mx-2 rounded-lg"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#004282]/8 text-[#004282] flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[12px] text-slate-500 tabular-nums mb-0.5">
                      <span className="font-semibold text-[#004282] uppercase">{pub.type}</span>
                      <span className="mx-2">·</span>
                      <span>{pub.code}</span>
                      <span className="mx-2">·</span>
                      <span>{pub.date}</span>
                      <span className="mx-2">·</span>
                      <span>{pub.fileSize}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenModal({ type: 'publication', item: pub })}
                      className="text-left font-display font-semibold text-[16px] text-slate-900 hover:text-[#004282] transition-colors cursor-pointer"
                    >
                      {pub.title[lang]}
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => downloadPublicationBrief(pub, lang)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-100 hover:bg-[#F58220] text-[#004282] hover:text-white text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Download' : 'ទាញយក'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* J. Official Video Gallery */}
      <section className="py-16 lg:py-20 bg-[#f7f9fc]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 pb-4 border-b border-slate-200">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#004282] tracking-tight">
              {UI_TEXT.videosHeading[lang]}
            </h2>
            <p className="mt-1.5 text-[14px] text-slate-600">
              {lang === 'en'
                ? 'Press briefings, ministerial highlights, and national digital transformation features.'
                : 'សន្និសីទសារព័ត៌មាន ទិដ្ឋភាពព្រឹត្តិការណ៍ និងរបាយការណ៍វីដេអូផ្លូវការ។'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VIDEOS.map((vid) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => onOpenModal({ type: 'video', item: vid })}
                className="text-left bg-white rounded-2xl border border-slate-200 overflow-hidden group cursor-pointer"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                  <SmartImage
                    src={vid.thumbnail}
                    alt={vid.title[lang]}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-[#F58220] text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-3 text-[11px] font-semibold text-white bg-black/65 px-2 py-0.5 rounded tabular-nums">
                    {vid.duration}
                  </span>
                </div>
                <div className="p-5">
                  <div className="text-[12px] text-slate-500 tabular-nums mb-1">
                    {vid.category[lang]} · {vid.date}
                  </div>
                  <h3 className="font-display font-semibold text-[15px] text-slate-900 group-hover:text-[#004282] transition-colors leading-snug">
                    {vid.title[lang]}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* K. Photo Gallery */}
      <section className="py-16 lg:py-20 bg-white border-t border-slate-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#004282] tracking-tight">
                {UI_TEXT.photosHeading[lang]}
              </h2>
              <p className="mt-1.5 text-[14px] text-slate-600">
                {lang === 'en'
                  ? 'Official ceremonies, national infrastructure milestones, and youth outreach.'
                  : 'ពិធីផ្លូវការ ហេដ្ឋារចនាសម្ព័ន្ធជាតិ និងសកម្មភាពយុវជន។'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg" role="tablist">
              {(
                [
                  { id: 'all', label: { en: 'All', km: 'ទាំងអស់' } },
                  { id: 'ceremony', label: { en: 'Ceremonies', km: 'ពិធី' } },
                  { id: 'infrastructure', label: { en: 'Infrastructure', km: 'ហេដ្ឋារចនាសម្ព័ន្ធ' } },
                  { id: 'youth', label: { en: 'Youth', km: 'យុវជន' } },
                  { id: 'summit', label: { en: 'Summit', km: 'សន្និសីទ' } },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={photoFilter === tab.id}
                  onClick={() => setPhotoFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    photoFilter === tab.id
                      ? 'bg-white text-[#004282] shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenModal({ type: 'photo', item: photo, all: filteredPhotos })}
                className="relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer bg-slate-100 text-left"
              >
                <SmartImage
                  src={photo.image}
                  alt={photo.title[lang]}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent flex flex-col justify-end p-5">
                  <div className="text-[11px] text-white/80 tabular-nums">{photo.date}</div>
                  <div className="font-display font-semibold text-[15px] text-white leading-snug mt-0.5">
                    {photo.title[lang]}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
