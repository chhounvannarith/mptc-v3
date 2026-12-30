import { Facebook, Mail, MapPin, Phone, Send, Youtube } from 'lucide-react';
import { UI_TEXT } from '../data/portalData';
import { Language, PageRoute } from '../data/types';
import { MptcEmblem } from './MptcEmblem';

interface FooterProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#142030] text-slate-200 border-t-4 border-[#004282]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Ministry identity */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5 mb-5">
              <MptcEmblem className="w-12 h-12 shrink-0" />
              <div>
                <h2 className="font-display font-bold text-white text-[16px] leading-snug">
                  {UI_TEXT.ministryName[lang]}
                </h2>
                <p className="text-[12px] text-[#7fd6f5] mt-0.5">
                  {lang === 'en' ? 'Kingdom of Cambodia' : 'ព្រះរាជាណាចក្រកម្ពុជា'}
                </p>
              </div>
            </div>
            <p className="text-[14px] text-slate-300 leading-relaxed max-w-sm">
              {lang === 'en'
                ? 'Stewarding Cambodia’s telecommunications infrastructure, postal modernization, digital government platforms, and national cybersecurity resilience.'
                : 'ដឹកនាំការអភិវឌ្ឍហេដ្ឋារចនាសម្ព័ន្ធទូរគមនាគមន៍ ទំនើបកម្មប្រៃសណីយ៍ រដ្ឋាភិបាលឌីជីថល និងភាពធន់សន្តិសុខសាយប័រជាតិ។'}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.facebook.com/mptc.gov.kh"
                target="_blank"
                rel="noreferrer"
                aria-label="MPTC Facebook"
                className="w-9 h-9 rounded-lg bg-white/8 hover:bg-[#004282] flex items-center justify-center text-white transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://t.me/mptcgovkh"
                target="_blank"
                rel="noreferrer"
                aria-label="MPTC Telegram"
                className="w-9 h-9 rounded-lg bg-white/8 hover:bg-[#14B1E7] flex items-center justify-center text-white transition-colors"
              >
                <Send className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@mptcgovkh"
                target="_blank"
                rel="noreferrer"
                aria-label="MPTC YouTube"
                className="w-9 h-9 rounded-lg bg-white/8 hover:bg-[#C71511] flex items-center justify-center text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-white text-[14px] mb-4">
              {lang === 'en' ? 'Quick Links' : 'តំណភ្ជាប់រហ័ស'}
            </h3>
            <ul className="space-y-2.5 text-[14px] text-slate-300">
              {(['about', 'leadership', 'departments', 'news', 'events', 'publications'] as PageRoute[]).map(
                (route) => (
                  <li key={route}>
                    <button
                      type="button"
                      onClick={() => onNavigate(route)}
                      className="hover:text-[#F58220] transition-colors cursor-pointer text-left"
                    >
                      {UI_TEXT.navFull[route][lang]}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-semibold text-white text-[14px] mb-4">
              {lang === 'en' ? 'Contact Information' : 'ព័ត៌មានទំនាក់ទំនង'}
            </h3>
            <ul className="space-y-3.5 text-[14px] text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F58220] mt-1 shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Building 13, Monivong Blvd, Sangkat Srah Chak, Khan Daun Penh, Phnom Penh, Cambodia'
                    : 'អគារលេខ១៣ មហាវិថីព្រះមុនីវង្ស សង្កាត់ស្រះចក ខណ្ឌដូនពេញ រាជធានីភ្នំពេញ'}
                </span>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#14B1E7] shrink-0" />
                <a href="tel:+85523724810" className="hover:text-white transition-colors">
                  +855 23 724 810
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#14B1E7] shrink-0" />
                <a href="mailto:info@mptc.gov.kh" className="hover:text-white transition-colors">
                  info@mptc.gov.kh
                </a>
              </li>
            </ul>
            <p className="mt-4 text-[12px] text-slate-400">
              {lang === 'en'
                ? 'Office Hours: Mon – Fri · 07:30–11:30 & 14:00–17:30'
                : 'ម៉ោងធ្វើការ៖ ច័ន្ទ – សុក្រ · ០៧:៣០–១១:៣០ និង ១៤:០០–១៧:៣០'}
            </p>
          </div>

          {/* Column 4: Official Map Location */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-semibold text-white text-[14px] mb-4">
              {lang === 'en' ? 'Ministry Location' : 'ទីតាំងក្រសួង'}
            </h3>
            <div className="rounded-xl overflow-hidden border border-white/15 bg-slate-800 h-[168px]">
              <iframe
                title="Ministry of Posts and Telecommunications Location Map"
                src="https://maps.google.com/maps?q=Ministry+of+Posts+and+Telecommunications+Phnom+Penh+Cambodia&t=&z=15&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-slate-400">
          <p>
            © 2026 {UI_TEXT.ministryName[lang]}.{' '}
            {lang === 'en' ? 'All rights reserved.' : 'រក្សាសិទ្ធិគ្រប់យ៉ាង។'}
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('publications')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'Accessibility Standards' : 'ស្តង់ដារភាពងាយស្រួលប្រើ'}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'Citizen Feedback' : 'មតិយោបល់សាធារណៈ'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
