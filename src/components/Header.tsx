import { useEffect, useState } from 'react';
import {
  Facebook,
  Globe,
  Menu,
  Search,
  Send,
  X,
  Youtube,
} from 'lucide-react';
import { UI_TEXT } from '../data/portalData';
import { Language, PageRoute } from '../data/types';
import { MptcEmblem } from './MptcEmblem';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS: { route: PageRoute; key: keyof typeof UI_TEXT.nav }[] = [
  { route: 'home', key: 'home' },
  { route: 'about', key: 'about' },
  { route: 'leadership', key: 'leadership' },
  { route: 'departments', key: 'departments' },
  { route: 'news', key: 'news' },
  { route: 'events', key: 'events' },
  { route: 'activities', key: 'activities' },
  { route: 'publications', key: 'publications' },
  { route: 'contact', key: 'contact' },
];

export function Header({
  lang,
  setLang,
  activeRoute,
  onNavigate,
  onOpenSearch,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelect = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <>
      {/* Non-sticky top official government ribbon */}
      <div className="bg-[#004282] text-white border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-[12px]">
          <div className="flex items-center gap-2 min-w-0 truncate text-white/90 font-medium">
            <span className="truncate">{UI_TEXT.portalRibbon[lang]}</span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden sm:flex items-center gap-3 text-white/80">
              <a
                href="https://www.facebook.com/mptc.gov.kh"
                target="_blank"
                rel="noreferrer"
                aria-label="MPTC Facebook"
                className="hover:text-[#F58220] transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://t.me/mptcgovkh"
                target="_blank"
                rel="noreferrer"
                aria-label="MPTC Telegram"
                className="hover:text-[#14B1E7] transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.youtube.com/@mptcgovkh"
                target="_blank"
                rel="noreferrer"
                aria-label="MPTC YouTube"
                className="hover:text-[#F04E6E] transition-colors"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
            </div>

            <span className="hidden sm:inline-block h-3.5 w-px bg-white/20" aria-hidden="true" />

            <div className="flex items-center gap-1" role="group" aria-label="Language switcher">
              <Globe className="w-3.5 h-3.5 text-[#14B1E7] mr-1 hidden sm:block" />
              <button
                type="button"
                onClick={() => setLang('km')}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'km'
                    ? 'bg-white text-[#004282]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                ខ្មែរ
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-[#004282]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky primary navigation bar */}
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-slate-200 shadow-[0_4px_20px_-8px_rgba(0,66,130,0.14)]'
            : 'bg-white border-slate-200'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4">
          {/* Official Brand Mark */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="flex items-center gap-3 text-left shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004282] rounded-md pr-2"
          >
            <MptcEmblem className="w-10 h-10 lg:w-11 lg:h-11 shrink-0" />
            <div className="leading-tight">
              <div className="font-display font-bold text-[#004282] text-[14px] sm:text-[15px] tracking-tight whitespace-nowrap">
                {UI_TEXT.ministryShort[lang]}
              </div>
              <div className="hidden xl:block text-[11px] text-slate-600 font-medium whitespace-nowrap">
                {lang === 'en'
                  ? 'Posts & Telecommunications'
                  : 'ប្រៃសណីយ៍និងទូរគមនាគមន៍'}
              </div>
            </div>
          </button>

          {/* Desktop 9-link clean typography navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2 min-w-0"
          >
            {NAV_ITEMS.map(({ route, key }) => {
              const isActive = activeRoute === route;
              return (
                <button
                  key={route}
                  type="button"
                  onClick={() => handleSelect(route)}
                  className={`relative px-2.5 xl:px-3 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004282] rounded-md ${
                    isActive
                      ? 'text-[#004282] font-semibold'
                      : 'text-slate-700 hover:text-[#004282]'
                  }`}
                >
                  {UI_TEXT.nav[key][lang]}
                  {isActive && (
                    <span
                      className="absolute left-2.5 right-2.5 xl:left-3 xl:right-3 -bottom-[1px] h-[2px] bg-[#F58220] rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Search trigger & Mobile menu button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={UI_TEXT.searchButton[lang]}
              className="flex items-center gap-2 h-10 px-3 rounded-lg text-[13px] font-medium text-[#004282] bg-slate-100 hover:bg-slate-200/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004282]"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">{UI_TEXT.searchButton[lang]}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-[#004282] hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004282]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile responsive drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white shadow-xl">
            <nav
              aria-label="Mobile navigation"
              className="max-w-[1360px] mx-auto px-4 py-4 grid grid-cols-1 divide-y divide-slate-100"
            >
              {NAV_ITEMS.map(({ route, key }) => {
                const isActive = activeRoute === route;
                return (
                  <button
                    key={route}
                    type="button"
                    onClick={() => handleSelect(route)}
                    className={`w-full text-left py-3 px-2 text-[15px] font-medium transition-colors flex items-center justify-between cursor-pointer ${
                      isActive ? 'text-[#004282] font-semibold' : 'text-slate-800 hover:text-[#004282]'
                    }`}
                  >
                    <span>{UI_TEXT.navFull[key][lang]}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#F58220]" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </nav>
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <span>{UI_TEXT.ministryShort[lang]}</span>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.facebook.com/mptc.gov.kh"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="hover:text-[#004282]"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://t.me/mptcgovkh"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Telegram"
                  className="hover:text-[#004282]"
                >
                  <Send className="w-4 h-4" />
                </a>
                <a
                  href="https://www.youtube.com/@mptcgovkh"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="hover:text-[#004282]"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
