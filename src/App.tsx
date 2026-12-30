import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ActiveModal, ModalHost, SearchDialog } from './components/PortalModals';
import { SubPages } from './components/SubPages';
import { Language, PageRoute } from './data/types';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [modal, setModal] = useState<ActiveModal>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleNavigate = (route: PageRoute) => {
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9fc] text-[#202020]">
      <Header
        lang={lang}
        setLang={setLang}
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        {activeRoute === 'home' ? (
          <HomeView
            lang={lang}
            onNavigate={handleNavigate}
            onOpenModal={setModal}
          />
        ) : (
          <SubPages
            route={activeRoute}
            lang={lang}
            onNavigate={handleNavigate}
            onOpenModal={setModal}
          />
        )}
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />

      <SearchDialog
        lang={lang}
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectModal={setModal}
      />

      <ModalHost
        lang={lang}
        modal={modal}
        onClose={() => setModal(null)}
        onChangeModal={setModal}
      />
    </div>
  );
}
