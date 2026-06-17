import React, { useState } from 'react';

interface FixNavProps {
  currentSection: string;
  currentLang: 'ja' | 'en';
  onLangChange: (lang: 'ja' | 'en') => void;
  theme: 'mono-light' | 'mono-dark';
  onThemeChange: (theme: 'mono-light' | 'mono-dark') => void;
  isLoading: boolean;
  isAtTop: boolean;
}

export const TextSwitch: React.FC<{ text: string }> = ({ text }) => {
  return (
    <span className="c-text-switch">
      <span className="c-text-switch__text">{text}</span>
      <span className="c-text-switch__text --clone">{text}</span>
    </span>
  );
};

export const FixNav: React.FC<FixNavProps> = ({
  currentSection,
  currentLang,
  onLangChange,
  theme,
  onThemeChange,
  isLoading,
  isAtTop,
}) => {
  const [hoveredLang, setHoveredLang] = useState<'ja' | 'en' | null>(null);

  const activeLang = hoveredLang !== null ? hoveredLang : currentLang;

  const themes: ('mono-light' | 'mono-dark')[] = ['mono-light', 'mono-dark'];
  const cycleTheme = () => {
    const nextIdx = (themes.indexOf(theme) + 1) % themes.length;
    onThemeChange(themes[nextIdx]);
  };


  return (
    <aside className="hidden lg:block relative z-[1000]">
      {/* Top-left Brand Logo */}
      <div className={`fixed left-[4vw] top-[3vw] z-[1001] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
        ${isLoading 
          ? 'opacity-0 -translate-y-4 pointer-events-none' 
          : currentSection === 'top' && isAtTop
            ? 'opacity-100 translate-y-0 visible' 
            : 'opacity-0 translate-y-0 invisible pointer-events-none'
        }`}
      >
        <a href="#top">
          <span className="font-futura text-[20px] font-black text-primary tracking-[0.03em] whitespace-nowrap">
            K. YAMAMOTO
          </span>
        </a>
      </div>

      <nav className={`bg-nav-bg fixed z-[1001] py-8 px-[1.2rem] right-[4vw] left-auto w-[14rem] rounded-[1.3rem] top-[calc(3vw+3.5rem)] origin-[100%_0%] scale-90 xl:scale-100 transition-[opacity,transform] duration-500 delay-[200ms] ease-[cubic-bezier(0.16,1,0.3,1)]
        ${isLoading 
          ? 'opacity-0 -translate-y-4 pointer-events-none' 
          : 'opacity-100 translate-y-0'
        }`}
      >
        <ul className="text-[20px] flex flex-col gap-y-[0.8em]">
          <li className={`group font-futura font-bold leading-none pl-[1.5rem] relative cursor-pointer before:content-[''] before:w-[0.6rem] before:h-[0.6rem] before:bg-primary before:rounded-full before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:opacity-0 before:scale-[0.8] hover:before:opacity-100 hover:before:scale-100 before:transition-all before:duration-200 ${currentSection === 'top' ? "after:content-[''] after:w-[0.6rem] after:h-[0.6rem] after:bg-primary after:rounded-full after:absolute after:left-0 after:top-1/2 after:-translate-y-1/2" : ""}`}>
            <a href="#top" className="block"><TextSwitch text="TOP" /></a>
          </li>
          <li className={`group font-futura font-bold leading-none pl-[1.5rem] relative cursor-pointer before:content-[''] before:w-[0.6rem] before:h-[0.6rem] before:bg-primary before:rounded-full before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:opacity-0 before:scale-[0.8] hover:before:opacity-100 hover:before:scale-100 before:transition-all before:duration-200 ${currentSection === 'profile' ? "after:content-[''] after:w-[0.6rem] after:h-[0.6rem] after:bg-primary after:rounded-full after:absolute after:left-0 after:top-1/2 after:-translate-y-1/2" : ""}`}>
            <a href="#profile" className="block"><TextSwitch text="ABOUT ME" /></a>
          </li>
          <li className={`group font-futura font-bold leading-none pl-[1.5rem] relative cursor-pointer before:content-[''] before:w-[0.6rem] before:h-[0.6rem] before:bg-primary before:rounded-full before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:opacity-0 before:scale-[0.8] hover:before:opacity-100 hover:before:scale-100 before:transition-all before:duration-200 ${currentSection === 'works' ? "after:content-[''] after:w-[0.6rem] after:h-[0.6rem] after:bg-primary after:rounded-full after:absolute after:left-0 after:top-1/2 after:-translate-y-1/2" : ""}`}>
            <a href="#works" className="block"><TextSwitch text="WORKS" /></a>
          </li>
          <li className={`group font-futura font-bold leading-none pl-[1.5rem] relative cursor-pointer before:content-[''] before:w-[0.6rem] before:h-[0.6rem] before:bg-primary before:rounded-full before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:opacity-0 before:scale-[0.8] hover:before:opacity-100 hover:before:scale-100 before:transition-all before:duration-200 ${currentSection === 'skills' ? "after:content-[''] after:w-[0.6rem] after:h-[0.6rem] after:bg-primary after:rounded-full after:absolute after:left-0 after:top-1/2 after:-translate-y-1/2" : ""}`}>
            <a href="#skills" className="block"><TextSwitch text="SKILLS" /></a>
          </li>
          <li className={`group font-futura font-bold leading-none pl-[1.5rem] relative cursor-pointer before:content-[''] before:w-[0.6rem] before:h-[0.6rem] before:bg-primary before:rounded-full before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:opacity-0 before:scale-[0.8] hover:before:opacity-100 hover:before:scale-100 before:transition-all before:duration-200 ${currentSection === 'photos' ? "after:content-[''] after:w-[0.6rem] after:h-[0.6rem] after:bg-primary after:rounded-full after:absolute after:left-0 after:top-1/2 after:-translate-y-1/2" : ""}`}>
            <a href="#photos" className="block"><TextSwitch text="FRAGMENTS" /></a>
          </li>
          <li className={`group font-futura font-bold leading-none pl-[1.5rem] relative cursor-pointer before:content-[''] before:w-[0.6rem] before:h-[0.6rem] before:bg-primary before:rounded-full before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:opacity-0 before:scale-[0.8] hover:before:opacity-100 hover:before:scale-100 before:transition-all before:duration-200 ${currentSection === 'list' ? "after:content-[''] after:w-[0.6rem] after:h-[0.6rem] after:bg-primary after:rounded-full after:absolute after:left-0 after:top-1/2 after:-translate-y-1/2" : ""}`}>
            <a href="#list" className="block"><TextSwitch text="LINKS" /></a>
          </li>
        </ul>
      </nav>

      <div className={`fixed z-[1001] flex right-[4vw] left-auto top-[3vw] gap-x-[0.4em] transition-[opacity,transform] duration-500 delay-[200ms] ease-[cubic-bezier(0.16,1,0.3,1)]
        ${isLoading 
          ? 'opacity-0 -translate-y-4 pointer-events-none' 
          : 'opacity-100 translate-y-0'
        }`}
      >
        {/* Theme Cycler Toggle Button */}
        <button
          className="inline-flex gap-x-[0.8em] items-center bg-none border-none p-0 cursor-pointer mr-[6px] group"
          onClick={cycleTheme}
          title="テーマを切り替え"
        >
          <span className="flex w-[2.5rem] h-[2.5rem] bg-inverse-text justify-center items-center rounded-full">
            <span className="overflow-hidden flex justify-center items-center relative z-[2]">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-[0.9rem] fill-primary group-hover:scale-x-[-1] transition-transform duration-300">
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0-2V4a8 8 0 1 1 0 16z"/>
              </svg>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="hidden">
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0-2V4a8 8 0 1 1 0 16z"/>
              </svg>
            </span>
          </span>
        </button>

        <div
          className="item flex gap-x-[0.5em] px-4 py-[0.7rem] bg-inverse-text rounded-[15vw] leading-none font-futura font-bold"
          onMouseEnter={() => setHoveredLang(currentLang === 'ja' ? 'en' : 'ja')}
          onMouseLeave={() => setHoveredLang(null)}
        >
          <button
            className={`text-primary cursor-pointer transition-opacity duration-200 ${activeLang === 'ja' ? 'opacity-100' : 'opacity-40'}`}
            onClick={() => onLangChange('ja')}
          >
            JA
          </button>
          <button
            className={`text-primary cursor-pointer transition-opacity duration-200 ${activeLang === 'en' ? 'opacity-100' : 'opacity-40'}`}
            onClick={() => onLangChange('en')}
          >
            EN
          </button>
        </div>
      </div>
    </aside>
  );
};
