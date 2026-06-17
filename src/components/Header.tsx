import React, { useState } from 'react';
import { lockBodyScroll, unlockBodyScroll } from '../utils/bodyScrollLock';

interface HeaderProps {
  currentSection: string;
  currentLang: 'ja' | 'en';
  onLangChange: (lang: 'ja' | 'en') => void;
  theme: 'mono-light' | 'mono-dark';
  onThemeChange: (theme: 'mono-light' | 'mono-dark') => void;
  isLoading: boolean;
  isAtTop: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentSection,
  currentLang,
  onLangChange,
  theme,
  onThemeChange,
  isLoading,
  isAtTop,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredLang, setHoveredLang] = useState<'ja' | 'en' | null>(null);

  const activeLang = hoveredLang !== null ? hoveredLang : currentLang;

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      lockBodyScroll();
    } else {
      unlockBodyScroll();
    }
  };

  const handleLinkClick = () => {
    setIsOpen(false);
    unlockBodyScroll();
  };

  const themes: ('mono-light' | 'mono-dark')[] = ['mono-light', 'mono-dark'];
  const cycleTheme = () => {
    const nextIdx = (themes.indexOf(theme) + 1) % themes.length;
    onThemeChange(themes[nextIdx]);
  };

  return (
    <>
      <header className="fixed top-[6vw] left-[6vw] z-[1001] lg:hidden">
        <div className={`w-max max-w-[calc(100vw-8.5rem)] md:w-[14rem] md:max-w-none transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${isLoading 
            ? 'opacity-0 -translate-y-4 pointer-events-none' 
            : currentSection === 'top' && isAtTop
              ? 'opacity-100 translate-y-0 visible' 
              : 'opacity-0 translate-y-0 invisible pointer-events-none'
          }`}
        >
          <span className="font-futura text-[18px] font-black text-primary tracking-[0.03em] whitespace-nowrap">
            K. YAMAMOTO
          </span>
        </div>
      </header>

      {/* Mobile drawer toggle */}
      <div className="lg:hidden">
        <button
          type="button"
          className={`pl-[0.9em] pr-[2.3em] py-[0.5em] bg-inverse-text leading-none font-bold fixed top-[6vw] right-[6vw] rounded-[15vw] z-[1003] cursor-pointer transition-[opacity,transform] duration-500 delay-[200ms] ease-[cubic-bezier(0.16,1,0.3,1)]
            ${isLoading 
              ? 'opacity-0 -translate-y-4 pointer-events-none' 
              : 'opacity-100 translate-y-0'
            }`}
          id="js-drawer-toggle"
          aria-controls="drawer-menu"
          aria-expanded={isOpen ? 'true' : 'false'}
          aria-label="メニューを開く"
          onClick={toggleMenu}
        >
          <div className="font-futura text-[14px] tracking-[0.04em] text-primary relative overflow-hidden h-[1em]">
            <span className="block transition-[margin] duration-200 ease" style={{ marginTop: isOpen ? '-1em' : '0' }}>MENU</span>
            <span className="block">CLOSE</span>
          </div>
          <span className="w-[0.6em] h-[0.6em] bg-primary rounded-[15vw] absolute right-[0.78em] top-1/2 transition-all duration-200 ease" style={{ transform: `translateY(-50%) scale(${isOpen ? 1.4 : 1})` }}></span>
        </button>

        {/* Mobile drawer overlay menu */}
        <div className={`fixed z-[1002] inset-0 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} id="drawer-menu">
          <div className={`absolute inset-0 bg-secondary/60 transition-opacity duration-200 ease ${isOpen ? 'opacity-100' : 'opacity-0'}`} onClick={toggleMenu}></div>
          <div className={`bg-primary z-3 relative text-inverse-text px-[6vw] pt-[10vw] pb-[6vw] -mt-[4vw] rounded-b-[8vw] max-h-[90dvh] overflow-y-auto transition-transform duration-300 ease-out ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}>
            <div className="w-max max-w-full">
              <span className="font-futura text-[20px] font-black text-inverse-text tracking-[0.03em] whitespace-nowrap">
                K. YAMAMOTO
              </span>
            </div>
            
            <div className="mt-[2.8rem] flex justify-end gap-x-[0.4em]">
              {/* Theme Cycler Toggle for mobile */}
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

            <nav className="bg-secondary/15 p-[6vw] rounded-[5vw] mt-[1.1rem]">
              <ul className="relative flex flex-col gap-y-[1em]">
                <li className={`font-futura font-bold pl-[1.5rem] text-[20px] leading-none relative cursor-pointer ${currentSection === 'top' ? "before:content-[''] before:w-[0.4em] before:h-[0.4em] before:bg-inverse-text before:rounded-[15vw] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2" : ""}`}>
                  <a href="#top" className="block cursor-pointer" onClick={handleLinkClick}>TOP</a>
                </li>
                <li className={`font-futura font-bold pl-[1.5rem] text-[20px] leading-none relative cursor-pointer ${currentSection === 'profile' ? "before:content-[''] before:w-[0.4em] before:h-[0.4em] before:bg-inverse-text before:rounded-[15vw] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2" : ""}`}>
                  <a href="#profile" className="block cursor-pointer" onClick={handleLinkClick}>ABOUT ME</a>
                </li>
                <li className={`font-futura font-bold pl-[1.5rem] text-[20px] leading-none relative cursor-pointer ${currentSection === 'works' ? "before:content-[''] before:w-[0.4em] before:h-[0.4em] before:bg-inverse-text before:rounded-[15vw] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2" : ""}`}>
                  <a href="#works" className="block cursor-pointer" onClick={handleLinkClick}>WORKS</a>
                </li>
                <li className={`font-futura font-bold pl-[1.5rem] text-[20px] leading-none relative cursor-pointer ${currentSection === 'skills' ? "before:content-[''] before:w-[0.4em] before:h-[0.4em] before:bg-inverse-text before:rounded-[15vw] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2" : ""}`}>
                  <a href="#skills" className="block cursor-pointer" onClick={handleLinkClick}>SKILLS</a>
                </li>
                <li className={`font-futura font-bold pl-[1.5rem] text-[20px] leading-none relative cursor-pointer ${currentSection === 'photos' ? "before:content-[''] before:w-[0.4em] before:h-[0.4em] before:bg-inverse-text before:rounded-[15vw] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2" : ""}`}>
                  <a href="#photos" className="block cursor-pointer" onClick={handleLinkClick}>FRAGMENTS</a>
                </li>
                <li className={`font-futura font-bold pl-[1.5rem] text-[20px] leading-none relative cursor-pointer ${currentSection === 'list' ? "before:content-[''] before:w-[0.4em] before:h-[0.4em] before:bg-inverse-text before:rounded-[15vw] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2" : ""}`}>
                  <a href="#list" className="block cursor-pointer" onClick={handleLinkClick}>LINKS</a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};
