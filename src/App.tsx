import { useEffect, useState } from 'react';
import { FixNav } from './components/FixNav';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Profile } from './components/Profile';
import { Works } from './components/Works';
import { Photos } from './components/Photos';
import { Skills } from './components/Skills';
import { List } from './components/List';
function App() {
  const [currentSection, setCurrentSection] = useState('top');
  const [currentLang, setCurrentLang] = useState<'ja' | 'en'>('ja');
  const [theme, setTheme] = useState<'mono-light' | 'mono-dark'>('mono-light');
  const [isAtTop, setIsAtTop] = useState(true);
  
  // Track scroll position to hide/show logo quickly
  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY < 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // マウント時に一度決定される「スキップモードかどうか」のフラグ
  const [isSkipped] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const hasLoaded = !!sessionStorage.getItem('hasLoaded');
        return hasLoaded;
      } catch {
        return false;
      }
    }
    return false;
  });

  const [isLoading, setIsLoading] = useState(!isSkipped);
  const [isFadeOut, setIsFadeOut] = useState(isSkipped);

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Trigger animations when elements enter viewport (.is-fire)
  useEffect(() => {
    // マウント後に bootstrap スキップ用のクラスを削除して他の通常演出を有効化
    const timer = setTimeout(() => {
      document.documentElement.classList.remove('is-bootstrap-skipped');
    }, 100);

    const els = document.querySelectorAll('.c-appear__slideup');
    if (!els.length || !('IntersectionObserver' in window)) {
      return () => clearTimeout(timer);
    }

    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-fire');
            obs.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: '0px 0px -5% 0px', threshold: 0 }
    );

    els.forEach((el) => io.observe(el));
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  // Section Tracking Intersection Observer for Side Menu Highlights
  useEffect(() => {
    const sectionIds = ['top', 'profile', 'works', 'skills', 'photos', 'list'];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setCurrentSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Activates when section occupies center of viewport
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen" id="js-body">
      <div className={isLoading ? 'pointer-events-none' : ''}>
        <FixNav
          currentSection={currentSection}
          currentLang={currentLang}
          onLangChange={setCurrentLang}
          theme={theme}
          onThemeChange={setTheme}
          isLoading={isLoading}
          isAtTop={isAtTop}
        />

        <Header
          currentSection={currentSection}
          currentLang={currentLang}
          onLangChange={setCurrentLang}
          theme={theme}
          onThemeChange={setTheme}
          isLoading={isLoading}
          isAtTop={isAtTop}
        />
      </div>

      <main>
        <Hero
          isLoading={isLoading}
          isFadeOut={isFadeOut}
          isSkipped={isSkipped}
          onFadeOutStart={() => setIsFadeOut(true)}
          onLoadingComplete={() => {
            setIsLoading(false);
            try {
              sessionStorage.setItem('hasLoaded', 'true');
            } catch {
              return;
            }
          }}
        />
        <Profile currentLang={currentLang} />
        <Works currentLang={currentLang} theme={theme} />
        <Skills />
        <Photos />
        <List />
      </main>
    </div>
  );
}

export default App;
