import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Search,
  X,
} from 'lucide-react';
import {
  ANNOUNCEMENTS,
  DEPARTMENTS,
  DIGITAL_SERVICES,
  MINISTER_PROFILE,
  NEWS_ARTICLES,
  PUBLICATIONS,
  UI_TEXT,
} from '../data/portalData';
import {
  AnnouncementItem,
  DepartmentItem,
  DigitalServiceItem,
  Language,
  NewsArticle,
  PhotoItem,
  PublicationItem,
  VideoItem,
} from '../data/types';
import { downloadPublicationBrief } from '../utils/downloads';
import { SmartImage } from './SmartImage';

export type ActiveModal =
  | { type: 'minister' }
  | { type: 'announcement'; item: AnnouncementItem }
  | { type: 'news'; item: NewsArticle }
  | { type: 'department'; item: DepartmentItem }
  | { type: 'service'; item: DigitalServiceItem }
  | { type: 'publication'; item: PublicationItem }
  | { type: 'video'; item: VideoItem }
  | { type: 'photo'; item: PhotoItem; all: PhotoItem[] }
  | null;

interface ModalHostProps {
  lang: Language;
  modal: ActiveModal;
  onClose: () => void;
  onChangeModal: (next: ActiveModal) => void;
}

export function ModalHost({ lang, modal, onClose, onChangeModal }: ModalHostProps) {
  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (modal.type === 'photo') {
        const idx = modal.all.findIndex((p) => p.id === modal.item.id);
        if (e.key === 'ArrowRight') {
          const next = modal.all[(idx + 1) % modal.all.length];
          onChangeModal({ type: 'photo', item: next, all: modal.all });
        }
        if (e.key === 'ArrowLeft') {
          const prev = modal.all[(idx - 1 + modal.all.length) % modal.all.length];
          onChangeModal({ type: 'photo', item: prev, all: modal.all });
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [modal, onClose, onChangeModal]);

  if (!modal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0d1826]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`relative w-full bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col ${
          modal.type === 'photo' || modal.type === 'video' ? 'max-w-4xl' : 'max-w-2xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 bg-slate-50/70">
          <div className="text-[12px] font-semibold text-[#004282] tracking-wide truncate">
            {modal.type === 'minister' && UI_TEXT.welcomeHeading[lang]}
            {modal.type === 'announcement' && modal.item.reference}
            {modal.type === 'news' && (lang === 'en' ? 'Official News Release' : 'សេចក្តីប្រកាសព័ត៌មានផ្លូវការ')}
            {modal.type === 'department' && modal.item.acronym}
            {modal.type === 'service' && modal.item.shortUrl}
            {modal.type === 'publication' && modal.item.code}
            {modal.type === 'video' && modal.item.category[lang]}
            {modal.type === 'photo' && modal.item.date}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_TEXT.close[lang]}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-200/80 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-6 sm:p-8">
          {modal.type === 'minister' && (
            <div>
              <h3 className="font-display font-bold text-2xl text-[#004282]">
                {MINISTER_PROFILE.name[lang]}
              </h3>
              <p className="text-[14px] text-[#F58220] font-medium mt-1">
                {MINISTER_PROFILE.title[lang]}
              </p>
              <div className="mt-6 space-y-4 text-[15px] text-slate-700 leading-relaxed max-w-prose">
                {MINISTER_PROFILE.fullMessage.map((p, i) => (
                  <p key={i}>{p[lang]}</p>
                ))}
              </div>
            </div>
          )}

          {modal.type === 'announcement' && (
            <div>
              <div className="flex items-center gap-2 text-[12px] text-slate-500 mb-3 tabular-nums">
                <span>{modal.item.category.toUpperCase()}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'en' ? modal.item.date : modal.item.dateKm}</span>
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 leading-snug">
                {modal.item.title[lang]}
              </h3>
              <p className="mt-4 text-[15px] text-slate-700 leading-relaxed font-medium">
                {modal.item.summary[lang]}
              </p>
              <div className="mt-5 pt-5 border-t border-slate-200 space-y-4 text-[15px] text-slate-600 leading-relaxed">
                {modal.item.body.map((p, i) => (
                  <p key={i}>{p[lang]}</p>
                ))}
              </div>
            </div>
          )}

          {modal.type === 'news' && (
            <div>
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden mb-5 bg-slate-100">
                <SmartImage src={modal.item.image} alt={modal.item.title[lang]} />
              </div>
              <p className="text-[12px] text-slate-500 italic mb-4">
                {modal.item.imageCaption[lang]}
              </p>
              <div className="flex items-center gap-2 text-[12px] text-slate-500 mb-2 tabular-nums">
                <span>{lang === 'en' ? modal.item.date : modal.item.dateKm}</span>
                <span aria-hidden="true">·</span>
                <span>{modal.item.readTime[lang]}</span>
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 leading-snug">
                {modal.item.title[lang]}
              </h3>
              <div className="mt-5 space-y-4 text-[15px] text-slate-700 leading-relaxed">
                <p className="font-medium">{modal.item.excerpt[lang]}</p>
                {modal.item.content.map((p, i) => (
                  <p key={i}>{p[lang]}</p>
                ))}
              </div>
            </div>
          )}

          {modal.type === 'department' && (
            <div>
              <h3 className="font-display font-bold text-2xl text-[#004282] leading-snug">
                {modal.item.name[lang]}
              </h3>
              <p className="text-[13px] text-slate-500 mt-1">{modal.item.director[lang]}</p>
              <p className="mt-4 text-[15px] text-slate-700 leading-relaxed">
                {modal.item.description[lang]}
              </p>
              <div className="mt-6 pt-5 border-t border-slate-200">
                <h4 className="font-display font-semibold text-[14px] text-slate-900 mb-3">
                  {lang === 'en' ? 'Core Mandate' : 'តួនាទី និងភារកិច្ចស្នូល'}
                </h4>
                <ul className="space-y-2.5 text-[14px] text-slate-600 list-disc pl-5">
                  {modal.item.mandate.map((m, i) => (
                    <li key={i}>{m[lang]}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap gap-6 text-[14px] text-slate-700">
                <a href={`mailto:${modal.item.email}`} className="inline-flex items-center gap-2 hover:text-[#004282]">
                  <Mail className="w-4 h-4 text-[#004282]" />
                  <span>{modal.item.email}</span>
                </a>
                <a href={`tel:${modal.item.phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-2 hover:text-[#004282] tabular-nums">
                  <Phone className="w-4 h-4 text-[#F58220]" />
                  <span>{modal.item.phone}</span>
                </a>
              </div>
            </div>
          )}

          {modal.type === 'service' && (
            <div>
              <h3 className="font-display font-bold text-2xl text-[#004282] leading-snug">
                {modal.item.title[lang]}
              </h3>
              <p className="mt-3 text-[15px] text-slate-700 leading-relaxed">
                {modal.item.description[lang]}
              </p>
              <div className="mt-6 pt-5 border-t border-slate-200">
                <h4 className="font-display font-semibold text-[14px] text-slate-900 mb-3">
                  {lang === 'en' ? 'Requirements' : 'ឯកសារតម្រូវ'}
                </h4>
                <ul className="space-y-2 text-[14px] text-slate-600 list-disc pl-5">
                  {modal.item.requirements.map((r, i) => (
                    <li key={i}>{r[lang]}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`https://${modal.item.shortUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#004282] hover:bg-[#03409B] text-white text-[14px] font-semibold transition-colors"
                >
                  <span>{lang === 'en' ? 'Launch Official Platform' : 'ចូលប្រើប្រព័ន្ធផ្លូវការ'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}

          {modal.type === 'publication' && (
            <div>
              <div className="flex items-center gap-2 text-[12px] text-slate-500 mb-3 tabular-nums">
                <span>{modal.item.type.toUpperCase()}</span>
                <span aria-hidden="true">·</span>
                <span>{modal.item.date}</span>
                <span aria-hidden="true">·</span>
                <span>{modal.item.pages} {lang === 'en' ? 'pages' : 'ទំព័រ'}</span>
                <span aria-hidden="true">·</span>
                <span>{modal.item.fileSize}</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-slate-900 leading-snug">
                {modal.item.title[lang]}
              </h3>
              <p className="mt-4 text-[15px] text-slate-700 leading-relaxed">
                {modal.item.summary[lang]}
              </p>
              <div className="mt-7 pt-5 border-t border-slate-200 flex items-center justify-between gap-4 flex-wrap">
                <span className="inline-flex items-center gap-2 text-[13px] text-slate-500">
                  <FileText className="w-4 h-4" />
                  <span>{modal.item.code}</span>
                </span>
                <button
                  type="button"
                  onClick={() => downloadPublicationBrief(modal.item, lang)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F58220] hover:bg-[#e07213] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{UI_TEXT.downloadDoc[lang]}</span>
                </button>
              </div>
            </div>
          )}

          {modal.type === 'video' && (
            <div>
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900 mb-5">
                <iframe
                  className="w-full h-full border-0"
                  src={`https://www.youtube.com/embed/${modal.item.youtubeId}?rel=0`}
                  title={modal.item.title[lang]}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900">
                {modal.item.title[lang]}
              </h3>
              <p className="mt-2 text-[14px] text-slate-600 leading-relaxed">
                {modal.item.description[lang]}
              </p>
            </div>
          )}

          {modal.type === 'photo' && (
            <div>
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-900">
                <SmartImage
                  src={modal.item.image}
                  alt={modal.item.title[lang]}
                  className="w-full h-full object-contain bg-slate-950"
                />
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() => {
                    const idx = modal.all.findIndex((p) => p.id === modal.item.id);
                    const prev = modal.all[(idx - 1 + modal.all.length) % modal.all.length];
                    onChangeModal({ type: 'photo', item: prev, all: modal.all });
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => {
                    const idx = modal.all.findIndex((p) => p.id === modal.item.id);
                    const next = modal.all[(idx + 1) % modal.all.length];
                    onChangeModal({ type: 'photo', item: next, all: modal.all });
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <h3 className="mt-4 font-display font-bold text-lg text-slate-900">
                {modal.item.title[lang]}
              </h3>
              <p className="mt-1 text-[14px] text-slate-600">{modal.item.caption[lang]}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface SearchDialogProps {
  lang: Language;
  open: boolean;
  onClose: () => void;
  onSelectModal: (modal: ActiveModal) => void;
}

export function SearchDialog({ lang, open, onClose, onSelectModal }: SearchDialogProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const items: { id: string; group: string; title: string; meta: string; open: () => void }[] = [];

    ANNOUNCEMENTS.forEach((a) => {
      if (`${a.title.en} ${a.title.km} ${a.reference} ${a.summary.en}`.toLowerCase().includes(q)) {
        items.push({
          id: a.id,
          group: lang === 'en' ? 'Announcement' : 'សេចក្តីជូនដំណឹង',
          title: a.title[lang],
          meta: a.reference,
          open: () => onSelectModal({ type: 'announcement', item: a }),
        });
      }
    });
    NEWS_ARTICLES.forEach((n) => {
      if (`${n.title.en} ${n.title.km} ${n.excerpt.en}`.toLowerCase().includes(q)) {
        items.push({
          id: n.id,
          group: lang === 'en' ? 'News' : 'ព័ត៌មាន',
          title: n.title[lang],
          meta: lang === 'en' ? n.date : n.dateKm,
          open: () => onSelectModal({ type: 'news', item: n }),
        });
      }
    });
    DIGITAL_SERVICES.forEach((s) => {
      if (`${s.title.en} ${s.title.km} ${s.shortUrl} ${s.description.en}`.toLowerCase().includes(q)) {
        items.push({
          id: s.id,
          group: lang === 'en' ? 'Digital Service' : 'សេវាឌីជីថល',
          title: s.title[lang],
          meta: s.shortUrl,
          open: () => onSelectModal({ type: 'service', item: s }),
        });
      }
    });
    DEPARTMENTS.forEach((d) => {
      if (`${d.name.en} ${d.name.km} ${d.acronym}`.toLowerCase().includes(q)) {
        items.push({
          id: d.id,
          group: lang === 'en' ? 'Department' : 'អគ្គនាយកដ្ឋាន',
          title: d.name[lang],
          meta: d.acronym,
          open: () => onSelectModal({ type: 'department', item: d }),
        });
      }
    });
    PUBLICATIONS.forEach((p) => {
      if (`${p.title.en} ${p.title.km} ${p.code}`.toLowerCase().includes(q)) {
        items.push({
          id: p.id,
          group: lang === 'en' ? 'Publication' : 'ឯកសារ',
          title: p.title[lang],
          meta: p.code,
          open: () => onSelectModal({ type: 'publication', item: p }),
        });
      }
    });
    return items;
  }, [query, lang, onSelectModal]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-[#0d1826]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Global portal search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200">
          <Search className="w-5 h-5 text-[#004282] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_TEXT.searchPlaceholder[lang]}
            className="w-full text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {!query.trim() ? (
            <div className="p-5 text-[13px] text-slate-500">
              <p className="font-medium text-slate-700 mb-3">
                {lang === 'en' ? 'Suggested searches' : 'ពាក្យស្វែងរកណែនាំ'}
              </p>
              <div className="flex flex-wrap gap-2">
                {['Verify.gov.kh', 'Scholarship', '5G', 'TRC', 'Policy'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[13px] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="p-8 text-center text-[14px] text-slate-500">
              {lang === 'en'
                ? 'No matching documents, notices, or services found.'
                : 'រកមិនឃើញលទ្ធផលត្រូវនឹងពាក្យស្វែងរកទេ។'}
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      item.open();
                    }}
                    className="w-full text-left px-4 py-3.5 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="text-[12px] text-[#004282] font-medium mb-0.5 tabular-nums">
                      {item.group} <span className="text-slate-400">·</span>{' '}
                      <span className="text-slate-500 font-normal">{item.meta}</span>
                    </div>
                    <div className="text-[14px] font-semibold text-slate-900">{item.title}</div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export { Calendar, MapPin };
