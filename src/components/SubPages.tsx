import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Mail,
  MapPin,
  Phone,
  Search,
  User,
} from 'lucide-react';
import {
  ABOUT_MILESTONES,
  ACTIVITIES,
  ANNOUNCEMENTS,
  ASSETS,
  DEPARTMENTS,
  EVENTS,
  LEADERSHIP,
  NEWS_ARTICLES,
  PUBLICATIONS,
  UI_TEXT,
} from '../data/portalData';
import { Language, PageRoute } from '../data/types';
import { downloadEventIcs, downloadPublicationBrief } from '../utils/downloads';
import { ActiveModal } from './PortalModals';
import { SmartImage } from './SmartImage';

interface SubPageHeaderProps {
  lang: Language;
  title: string;
  subtitle: string;
  onBack: () => void;
}

function SubPageHeader({ lang, title, subtitle, onBack }: SubPageHeaderProps) {
  return (
    <div className="bg-gradient-to-r from-[#002854] via-[#004282] to-[#03409B] text-white border-b-4 border-[#F58220]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#7fd6f5] hover:text-white transition-colors mb-5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'en' ? 'Back to Home' : 'ត្រឡប់ទៅទំព័រដើម'}</span>
        </button>
        <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-balance">
          {title}
        </h1>
        <p className="mt-3 text-[15px] sm:text-[16px] text-white/85 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

interface SubPageProps {
  route: Exclude<PageRoute, 'home'>;
  lang: Language;
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (modal: ActiveModal) => void;
}

export function SubPages({ route, lang, onNavigate, onOpenModal }: SubPageProps) {
  const [deptFilter, setDeptFilter] = useState<'all' | 'general' | 'specialized' | 'affiliated'>('all');
  const [newsTab, setNewsTab] = useState<'all' | 'announcements' | 'news'>('all');
  const [pubSearch, setPubSearch] = useState('');
  const [pubType, setPubType] = useState<'all' | 'law' | 'policy' | 'report' | 'guideline'>('all');
  const [eventFilter, setEventFilter] = useState<'all' | 'upcoming' | 'past'>('all');

  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setFormState({ name: '', email: '', subject: '', message: '' });
  };

  if (route === 'about') {
    return (
      <div>
        <SubPageHeader
          lang={lang}
          onBack={() => onNavigate('home')}
          title={UI_TEXT.navFull.about[lang]}
          subtitle={
            lang === 'en'
              ? 'Our national mandate, strategic policy pillars, and institutional milestones driving Cambodia’s digital future.'
              : 'បេសកកម្មជាតិ សសរស្តម្ភគោលនយោបាយ និងសមិទ្ធផលស្ថាប័នក្នុងការជំរុញអនាគតឌីជីថលកម្ពុជា។'
          }
        />
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-8 sm:p-10">
              <h2 className="font-display font-bold text-2xl text-[#004282]">
                {lang === 'en' ? 'Vision & Mandate' : 'ចក្ខុវិស័យ និងបេសកកម្ម'}
              </h2>
              <p className="mt-4 text-[15px] text-slate-700 leading-relaxed">
                {lang === 'en'
                  ? 'The Ministry of Posts and Telecommunications (MPTC) is the central government authority responsible for regulating, modernizing, and expanding Cambodia’s postal services, telecommunications networks, digital government platforms, and national cybersecurity resilience.'
                  : 'ក្រសួងប្រៃសណីយ៍និងទូរគមនាគមន៍ គឺជាស្ថាប័នរាជរដ្ឋាភិបាលទទួលបន្ទុកនិយ័តកម្ម ទំនើបកម្ម និងការអភិវឌ្ឍវិស័យប្រៃសណីយ៍ ទូរគមនាគមន៍ រដ្ឋាភិបាលឌីជីថល និងសន្តិសុខសាយប័រជាតិ។'}
              </p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
                <div>
                  <h3 className="font-display font-semibold text-[16px] text-slate-900">
                    {lang === 'en' ? 'Mission' : 'បេសកកម្ម'}
                  </h3>
                  <p className="mt-2 text-[14px] text-slate-600 leading-relaxed">
                    {lang === 'en'
                      ? 'Deliver trustworthy, secure, and inclusive connectivity and digital public services to citizens across every province.'
                      : 'ផ្តល់ការតភ្ជាប់ និងសេវាសាធារណៈឌីជីថលប្រកបដោយសុវត្ថិភាព និងបរិយាបន្នទូទាំងប្រទេស។'}
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-[16px] text-slate-900">
                    {lang === 'en' ? 'Core Values' : 'គុណតម្លៃស្នូល'}
                  </h3>
                  <p className="mt-2 text-[14px] text-slate-600 leading-relaxed">
                    {lang === 'en'
                      ? 'Integrity, transparency, public-service accountability, technological innovation, and regional cooperation.'
                      : 'សុចរិតភាព តម្លាភាព គណនេយ្យភាព នវានុវត្តន៍បច្ចេកវិទ្យា និងកិច្ចសហប្រតិបត្តិការ។'}
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 min-h-[280px]">
              <SmartImage src={ASSETS.heroSkyline} alt="Phnom Penh digital corridor" />
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-2xl text-[#004282] mb-8">
              {lang === 'en' ? 'Policy & Transformation Timeline' : 'ដំណើរវិវត្តន៍គោលនយោបាយ'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {ABOUT_MILESTONES.map((m) => (
                <div key={m.year} className="bg-white rounded-xl border border-slate-200 p-6">
                  <div className="font-display font-bold text-2xl text-[#F58220] tabular-nums">
                    {m.year}
                  </div>
                  <h3 className="mt-3 font-display font-semibold text-[16px] text-slate-900 leading-snug">
                    {m.title[lang]}
                  </h3>
                  <p className="mt-2 text-[13px] text-slate-600 leading-relaxed">
                    {m.desc[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (route === 'leadership') {
    const minister = LEADERSHIP.find((l) => l.tier === 'minister')!;
    const secretaries = LEADERSHIP.filter((l) => l.tier === 'secretary');
    const undersecretaries = LEADERSHIP.filter((l) => l.tier === 'undersecretary');

    return (
      <div>
        <SubPageHeader
          lang={lang}
          onBack={() => onNavigate('home')}
          title={UI_TEXT.navFull.leadership[lang]}
          subtitle={
            lang === 'en'
              ? 'Executive leadership steering Cambodia’s national postal, telecommunications, and digital transformation agenda.'
              : 'ថ្នាក់ដឹកនាំក្រសួងប្រៃសណីយ៍និងទូរគមនាគមន៍នៃព្រះរាជាណាចក្រកម្ពុជា។'
          }
        />
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="md:col-span-4 bg-slate-100 min-h-[300px]">
              <SmartImage
                src={minister.image!}
                alt={minister.name[lang]}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="md:col-span-8 p-8 lg:p-12 flex flex-col justify-center">
              <div className="text-[12px] font-semibold text-[#F58220] mb-2">
                {lang === 'en' ? 'Minister' : 'រដ្ឋមន្ត្រី'}
              </div>
              <h2 className="font-display font-bold text-3xl text-[#004282]">
                {minister.name[lang]}
              </h2>
              <p className="text-[15px] font-medium text-slate-600 mt-1">
                {minister.role[lang]}
              </p>
              <p className="mt-5 text-[15px] text-slate-700 leading-relaxed max-w-xl">
                {minister.portfolio[lang]}
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-[#004282] mb-6 pb-3 border-b border-slate-200">
              {lang === 'en' ? 'Secretaries of State' : 'រដ្ឋលេខាធិការ'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {secretaries.map((ldr) => (
                <div key={ldr.id} className="bg-white rounded-xl border border-slate-200 p-6">
                  <div className="w-12 h-12 rounded-full bg-[#004282]/10 text-[#004282] flex items-center justify-center mb-4">
                    <User className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-[17px] text-slate-900">
                    {ldr.name[lang]}
                  </h3>
                  <p className="text-[13px] font-semibold text-[#F58220] mt-0.5">{ldr.role[lang]}</p>
                  <p className="text-[13px] text-slate-600 mt-3 leading-relaxed">
                    {ldr.portfolio[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-[#004282] mb-6 pb-3 border-b border-slate-200">
              {lang === 'en' ? 'Under Secretaries of State' : 'អនុរដ្ឋលេខាធិការ'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {undersecretaries.map((ldr) => (
                <div key={ldr.id} className="bg-white rounded-xl border border-slate-200 p-6">
                  <div className="w-12 h-12 rounded-full bg-slate-100 text-[#004282] flex items-center justify-center mb-4">
                    <User className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-[17px] text-slate-900">
                    {ldr.name[lang]}
                  </h3>
                  <p className="text-[13px] font-semibold text-slate-600 mt-0.5">{ldr.role[lang]}</p>
                  <p className="text-[13px] text-slate-600 mt-3 leading-relaxed">
                    {ldr.portfolio[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (route === 'departments') {
    const filtered =
      deptFilter === 'all' ? DEPARTMENTS : DEPARTMENTS.filter((d) => d.group === deptFilter);
    return (
      <div>
        <SubPageHeader
          lang={lang}
          onBack={() => onNavigate('home')}
          title={UI_TEXT.navFull.departments[lang]}
          subtitle={
            lang === 'en'
              ? 'Directory of General Departments, specialized directorates, regulatory bodies, and national digital institutions.'
              : 'បញ្ជីអគ្គនាយកដ្ឋាន នាយកដ្ឋានជំនាញ និយ័តករ និងស្ថាប័នបច្ចេកវិទ្យាជាតិ។'
          }
        />
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg w-fit mb-8" role="tablist">
            {(
              [
                { id: 'all', label: { en: 'All Units', km: 'ទាំងអស់' } },
                { id: 'general', label: { en: 'General Departments', km: 'អគ្គនាយកដ្ឋាន' } },
                { id: 'specialized', label: { en: 'Specialized', km: 'នាយកដ្ឋានជំនាញ' } },
                { id: 'affiliated', label: { en: 'Affiliated Institutions', km: 'ស្ថាប័នពាក់ព័ន្ធ' } },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={deptFilter === t.id}
                onClick={() => setDeptFilter(t.id)}
                className={`px-4 py-2 rounded-md text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  deptFilter === t.id
                    ? 'bg-white text-[#004282] shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label[lang]}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => onOpenModal({ type: 'department', item: d })}
                className="text-left bg-white rounded-2xl border border-slate-200 hover:border-[#004282]/45 p-7 transition-all cursor-pointer"
              >
                <div className="text-[12px] font-semibold text-[#F58220] mb-1.5">
                  {d.acronym} · {d.group}
                </div>
                <h3 className="font-display font-bold text-lg text-[#004282] leading-snug">
                  {d.name[lang]}
                </h3>
                <p className="mt-2.5 text-[14px] text-slate-600 leading-relaxed">
                  {d.description[lang]}
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 text-[13px] text-slate-500 flex flex-wrap gap-4 tabular-nums">
                  <span>{d.email}</span>
                  <span>{d.phone}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (route === 'news') {
    return (
      <div>
        <SubPageHeader
          lang={lang}
          onBack={() => onNavigate('home')}
          title={UI_TEXT.navFull.news[lang]}
          subtitle={
            lang === 'en'
              ? 'Official press releases, public notifications, directives, and ministry updates.'
              : 'សេចក្តីប្រកាសព័ត៌មាន សេចក្តីជូនដំណឹង និងព័ត៌មានផ្លូវការរបស់ក្រសួង។'
          }
        />
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg w-fit mb-10" role="tablist">
            {(
              [
                { id: 'all', label: { en: 'All Updates', km: 'ទាំងអស់' } },
                { id: 'announcements', label: { en: 'Announcements', km: 'សេចក្តីជូនដំណឹង' } },
                { id: 'news', label: { en: 'News Releases', km: 'ព័ត៌មាន' } },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={newsTab === t.id}
                onClick={() => setNewsTab(t.id)}
                className={`px-4 py-2 rounded-md text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  newsTab === t.id
                    ? 'bg-white text-[#004282] shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label[lang]}
              </button>
            ))}
          </div>

          {(newsTab === 'all' || newsTab === 'announcements') && (
            <div className="mb-14">
              <h2 className="font-display font-bold text-xl text-[#004282] mb-5 pb-3 border-b border-slate-200">
                {UI_TEXT.announcementsHeading[lang]}
              </h2>
              <div className="divide-y divide-slate-200 bg-white rounded-2xl border border-slate-200 px-6">
                {ANNOUNCEMENTS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => onOpenModal({ type: 'announcement', item: a })}
                    className="w-full text-left py-6 group cursor-pointer"
                  >
                    <div className="text-[12px] text-slate-500 tabular-nums mb-1">
                      <span className="font-semibold text-[#C71511] uppercase">{a.category}</span>
                      <span className="mx-2">·</span>
                      <span>{a.reference}</span>
                      <span className="mx-2">·</span>
                      <span>{lang === 'en' ? a.date : a.dateKm}</span>
                    </div>
                    <h3 className="font-display font-semibold text-lg text-slate-900 group-hover:text-[#004282] transition-colors">
                      {a.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-slate-600">{a.summary[lang]}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {(newsTab === 'all' || newsTab === 'news') && (
            <div>
              <h2 className="font-display font-bold text-xl text-[#004282] mb-6 pb-3 border-b border-slate-200">
                {UI_TEXT.newsHeading[lang]}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {NEWS_ARTICLES.map((n) => (
                  <article
                    key={n.id}
                    onClick={() => onOpenModal({ type: 'news', item: n })}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden cursor-pointer group"
                  >
                    <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                      <SmartImage
                        src={n.image}
                        alt={n.title[lang]}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <div className="text-[12px] text-slate-500 tabular-nums mb-1.5">
                        {lang === 'en' ? n.date : n.dateKm} · {n.readTime[lang]}
                      </div>
                      <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-[#004282] transition-colors leading-snug">
                        {n.title[lang]}
                      </h3>
                      <p className="mt-2 text-[14px] text-slate-600 line-clamp-3">{n.excerpt[lang]}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (route === 'events') {
    const filteredEvents =
      eventFilter === 'all' ? EVENTS : EVENTS.filter((e) => e.status === eventFilter);
    return (
      <div>
        <SubPageHeader
          lang={lang}
          onBack={() => onNavigate('home')}
          title={UI_TEXT.navFull.events[lang]}
          subtitle={
            lang === 'en'
              ? 'Official schedule of ministerial conferences, technical workshops, stakeholder meetings, and public commemorations.'
              : 'កាលវិភាគសន្និសីទ សិក្ខាសាលា កិច្ចប្រជុំផ្លូវការ និងពិធីជាតិ។'
          }
        />
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg w-fit mb-8" role="tablist">
            {(
              [
                { id: 'all', label: { en: 'All Events', km: 'ទាំងអស់' } },
                { id: 'upcoming', label: { en: 'Upcoming', km: 'នាពេលខាងមុខ' } },
                { id: 'past', label: { en: 'Past Events', km: 'កន្លងមក' } },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={eventFilter === t.id}
                onClick={() => setEventFilter(t.id)}
                className={`px-4 py-2 rounded-md text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  eventFilter === t.id
                    ? 'bg-white text-[#004282] shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label[lang]}
              </button>
            ))}
          </div>

          <div className="space-y-5">
            {filteredEvents.map((evt) => (
              <div
                key={evt.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row gap-6 items-start"
              >
                <div className="w-20 shrink-0 rounded-xl bg-[#004282] text-white text-center py-3 tabular-nums">
                  <div className="text-[11px] font-medium text-[#7fd6f5]">{evt.month[lang]}</div>
                  <div className="text-3xl font-display font-bold leading-none mt-0.5">{evt.day}</div>
                  <div className="text-[11px] text-white/75 mt-1">{evt.year}</div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] text-slate-500 mb-1.5 tabular-nums">
                    <span className="font-semibold text-[#F58220] capitalize">{evt.type}</span>
                    <span className="mx-2">·</span>
                    <span>{evt.status === 'upcoming' ? (lang === 'en' ? 'Upcoming' : 'ខាងមុខ') : (lang === 'en' ? 'Completed' : 'បានបញ្ចប់')}</span>
                    <span className="mx-2">·</span>
                    <span>{evt.time}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900">{evt.title[lang]}</h3>
                  <p className="mt-2 text-[14px] text-slate-600 leading-relaxed max-w-3xl">
                    {evt.description[lang]}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-6 text-[13px] text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#004282]" />
                      {evt.location[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => downloadEventIcs(evt, lang)}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#004282] hover:text-[#F58220] cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" />
                      {UI_TEXT.addToCalendar[lang]}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (route === 'activities') {
    return (
      <div>
        <SubPageHeader
          lang={lang}
          onBack={() => onNavigate('home')}
          title={UI_TEXT.navFull.activities[lang]}
          subtitle={
            lang === 'en'
              ? 'Provincial inspections, youth digital outreach, bilateral engagements, and infrastructure milestones.'
              : 'បេសកកម្មចុះមូលដ្ឋាន វគ្គបណ្តុះបណ្តាលយុវជន និងកិច្ចសហប្រតិបត្តិការទ្វេភាគី។'
          }
        />
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACTIVITIES.map((a) => (
              <article key={a.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <div className="aspect-[4/3] bg-slate-100">
                  <SmartImage src={a.image} alt={a.title[lang]} />
                </div>
                <div className="p-6">
                  <div className="text-[12px] text-slate-500 tabular-nums mb-1.5">
                    {lang === 'en' ? a.date : a.dateKm} · {a.location[lang]}
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 leading-snug">
                    {a.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-[14px] text-slate-600 leading-relaxed">
                    {a.description[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (route === 'publications') {
    const filtered = PUBLICATIONS.filter((p) => {
      const matchesType = pubType === 'all' || p.type === pubType;
      const q = pubSearch.trim().toLowerCase();
      const matchesSearch =
        !q || `${p.title.en} ${p.title.km} ${p.code} ${p.summary.en}`.toLowerCase().includes(q);
      return matchesType && matchesSearch;
    });

    return (
      <div>
        <SubPageHeader
          lang={lang}
          onBack={() => onNavigate('home')}
          title={UI_TEXT.navFull.publications[lang]}
          subtitle={
            lang === 'en'
              ? 'Official repository of laws, sub-decrees, national digital policies, annual reports, and technical guidelines.'
              : 'បណ្ណាល័យឯកសារច្បាប់ អនុក្រឹត្យ គោលនយោបាយ របាយការណ៍ប្រចាំឆ្នាំ និងគោលការណ៍បច្ចេកទេស។'
          }
        />
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-8">
            <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg" role="tablist">
              {(
                [
                  { id: 'all', label: { en: 'All', km: 'ទាំងអស់' } },
                  { id: 'policy', label: { en: 'Policies', km: 'គោលនយោបាយ' } },
                  { id: 'law', label: { en: 'Laws', km: 'ច្បាប់' } },
                  { id: 'report', label: { en: 'Reports', km: 'របាយការណ៍' } },
                  { id: 'guideline', label: { en: 'Guidelines', km: 'គោលការណ៍' } },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={pubType === t.id}
                  onClick={() => setPubType(t.id)}
                  className={`px-3.5 py-1.5 rounded-md text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    pubType === t.id
                      ? 'bg-white text-[#004282] shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.label[lang]}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={pubSearch}
                onChange={(e) => setPubSearch(e.target.value)}
                placeholder={lang === 'en' ? 'Filter by title or code...' : 'ស្វែងរកតាមចំណងជើង ឬលេខកូដ...'}
                className="w-full h-10 pl-10 pr-4 rounded-lg border border-slate-300 bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-[#004282]"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200 px-6">
            {filtered.length === 0 ? (
              <div className="py-12 text-center text-[14px] text-slate-500">
                {lang === 'en' ? 'No publications match your filter.' : 'រកមិនឃើញឯកសារត្រូវនឹងលក្ខខណ្ឌទេ។'}
              </div>
            ) : (
              filtered.map((p) => (
                <div key={p.id} className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#004282]/8 text-[#004282] flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[12px] text-slate-500 tabular-nums mb-1">
                        <span className="font-semibold text-[#004282] uppercase">{p.type}</span> · {p.code} · {p.date} · {p.fileSize}
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenModal({ type: 'publication', item: p })}
                        className="text-left font-display font-bold text-[16px] text-slate-900 hover:text-[#004282] cursor-pointer"
                      >
                        {p.title[lang]}
                      </button>
                      <p className="mt-1 text-[14px] text-slate-600">{p.summary[lang]}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadPublicationBrief(p, lang)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#004282] hover:bg-[#F58220] text-white text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
                  >
                    <Download className="w-4 h-4" />
                    <span>{lang === 'en' ? 'Download' : 'ទាញយក'}</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  // Contact page
  return (
    <div>
      <SubPageHeader
        lang={lang}
        onBack={() => onNavigate('home')}
        title={UI_TEXT.navFull.contact[lang]}
        subtitle={
          lang === 'en'
            ? 'Reach the Ministry headquarters in Phnom Penh for official correspondence, media inquiries, and public service support.'
            : 'ទំនាក់ទំនងទីស្តីការក្រសួងនៅរាជធានីភ្នំពេញ សម្រាប់លិខិតផ្លូវការ និងសេវាសាធារណៈ។'
        }
      />
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-7 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F58220] mt-0.5 shrink-0" />
                <div>
                  <div className="font-display font-semibold text-slate-900">
                    {lang === 'en' ? 'Official Address' : 'អាសយដ្ឋានផ្លូវការ'}
                  </div>
                  <p className="text-[14px] text-slate-600 mt-1 leading-relaxed">
                    {lang === 'en'
                      ? 'Building 13, Monivong Blvd, Sangkat Srah Chak, Khan Daun Penh, Phnom Penh, Kingdom of Cambodia'
                      : 'អគារលេខ១៣ មហាវិថីព្រះមុនីវង្ស សង្កាត់ស្រះចក ខណ្ឌដូនពេញ រាជធានីភ្នំពេញ'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#004282] mt-0.5 shrink-0" />
                <div className="tabular-nums">
                  <div className="font-display font-semibold text-slate-900">
                    {lang === 'en' ? 'Telephone' : 'ទូរសព្ទ'}
                  </div>
                  <p className="text-[14px] text-slate-600 mt-0.5">+855 23 724 810</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#004282] mt-0.5 shrink-0" />
                <div>
                  <div className="font-display font-semibold text-slate-900">
                    {lang === 'en' ? 'Official Email' : 'អ៊ីមែលផ្លូវការ'}
                  </div>
                  <p className="text-[14px] text-slate-600 mt-0.5">info@mptc.gov.kh</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#14B1E7] mt-0.5 shrink-0" />
                <div>
                  <div className="font-display font-semibold text-slate-900">
                    {lang === 'en' ? 'Office Hours' : 'ម៉ោងធ្វើការ'}
                  </div>
                  <p className="text-[14px] text-slate-600 mt-0.5">
                    {lang === 'en'
                      ? 'Monday – Friday · 07:30–11:30 & 14:00–17:30'
                      : 'ច័ន្ទ – សុក្រ · ០៧:៣០–១១:៣០ និង ១៤:០០–១៧:៣០'}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 h-64">
              <iframe
                title="MPTC Headquarters Map"
                src="https://maps.google.com/maps?q=Ministry+of+Posts+and+Telecommunications+Phnom+Penh+Cambodia&t=&z=15&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                className="w-full h-full border-0"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10">
              <h2 className="font-display font-bold text-2xl text-[#004282]">
                {lang === 'en' ? 'Public Inquiry Form' : 'ទម្រង់ផ្ញើសំណួរ ឬមតិយោបល់'}
              </h2>
              <p className="mt-1.5 text-[14px] text-slate-600">
                {lang === 'en'
                  ? 'Submit official inquiries, feedback on telecommunications quality, or document requests.'
                  : 'ផ្ញើសំណួរ មតិយោបល់អំពីគុណភាពសេវាទូរគមនាគមន៍ ឬសំណើសុំឯកសារ។'}
              </p>

              {contactSubmitted ? (
                <div className="mt-8 p-6 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-emerald-900">
                      {lang === 'en' ? 'Inquiry Received' : 'បានទទួលសាររបស់អ្នក'}
                    </h3>
                    <p className="text-[14px] text-emerald-800 mt-1">
                      {lang === 'en'
                        ? 'Thank you for contacting the Ministry of Posts and Telecommunications. Our public correspondence desk will review your message.'
                        : 'សូមអរគុណសម្រាប់ការទំនាក់ទំនងមកក្រសួងប្រៃសណីយ៍និងទូរគមនាគមន៍។'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setContactSubmitted(false)}
                      className="mt-4 text-[13px] font-semibold text-emerald-900 underline cursor-pointer"
                    >
                      {lang === 'en' ? 'Send another message' : 'ផ្ញើសារថ្មី'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="full-name" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                        {lang === 'en' ? 'Full Name' : 'ឈ្មោះពេញ'}
                      </label>
                      <input
                        id="full-name"
                        required
                        type="text"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full h-11 px-4 rounded-lg border border-slate-300 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#004282]"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                        {lang === 'en' ? 'Email Address' : 'អ៊ីមែល'}
                      </label>
                      <input
                        id="email"
                        required
                        type="email"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full h-11 px-4 rounded-lg border border-slate-300 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#004282]"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                      {lang === 'en' ? 'Subject' : 'ប្រធានបទ'}
                    </label>
                    <input
                      id="subject"
                      required
                      type="text"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="w-full h-11 px-4 rounded-lg border border-slate-300 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#004282]"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                      {lang === 'en' ? 'Message' : 'ខ្លឹមសារសារ'}
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#004282]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-7 py-3 rounded-lg bg-[#F58220] hover:bg-[#e07213] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                  >
                    {lang === 'en' ? 'Submit Inquiry' : 'បញ្ជូនសារ'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
