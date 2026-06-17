import React, { useState, useEffect } from 'react';
import { lockBodyScroll, unlockBodyScroll } from '../utils/bodyScrollLock';

interface HeroProps {
  isLoading: boolean;
  isFadeOut: boolean;
  isSkipped: boolean;
  onFadeOutStart: () => void;
  onLoadingComplete: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  isLoading,
  isFadeOut,
  isSkipped,
  onFadeOutStart,
  onLoadingComplete,
}) => {
  const [displayedText, setDisplayedText] = useState(isSkipped ? 'HELLO!!' : 'LOADING');
  const introTransitionClass = isLoading
    ? 'transition-all ease-[cubic-bezier(0.76,0,0.24,1)]'
    : 'transition-none';

  // テキストのスクランブル（シャッフル）制御
  useEffect(() => {
    if (!isFadeOut) {
      return;
    }

    const targetText = 'HELLO!!';
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+{}|:<>?';
    let iteration = 0;
    const maxIterations = 20; // 50ms * 20 = 1000ms (スライド上昇と完全同期)

    const interval = setInterval(() => {
      setDisplayedText(() => {
        // 前半 (13回目まで: 約650ms) はすべてシャッフル、後半 (14〜20回目: 残り350ms) で一気に解読
        let revealCharCount = 0;
        if (iteration > 13) {
          revealCharCount = iteration - 13; // 1〜7文字
        }

        return targetText
          .split('')
          .map((_, index) => {
            if (index < revealCharCount) {
              return targetText[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('');
      });

      iteration++;
      if (iteration >= maxIterations) {
        clearInterval(interval);
        setDisplayedText(targetText);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [isFadeOut]);

  // ローディング表示とフェードアウトのタイマー制御
  useEffect(() => {
    if (!isLoading) return; // スキップ時はタイマー不要

    // 1.5秒時点でスライドアップを開始する
    const fadeTimer = setTimeout(() => {
      onFadeOutStart();
    }, 1500);

    // 3.25秒時点でローディングを完了とする（スライドアップ完了 ➔ 250msの間 ➔ 文字スライド＆説明文表示完了に同期）
    const completeTimer = setTimeout(() => {
      onLoadingComplete();
    }, 3250);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading]);

  // ロード中のスクロール禁止制御
  useEffect(() => {
    if (!isLoading) return;

    lockBodyScroll();
    return () => {
      unlockBodyScroll();
    };
  }, [isLoading]);



  const renderChar = (char: string, index: number) => (
    <span
      key={index}
      style={{
        transitionDelay: isSkipped ? '0ms' : `${400 + index * 50}ms`,
      }}
      className={`inline-block transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]
        ${isLoading 
          ? 'opacity-0 blur-[0.8rem] translate-y-[2rem]' 
          : 'opacity-100 blur-0 translate-y-0'
        }`}
    >
      <span className="relative inline-block select-none text-3d-parent">
        {/* 影レイヤー（1層） */}
        <span style={{ transform: 'translate(var(--shadow-x), var(--shadow-y))' }} className="absolute left-0 top-0 text-3d-shadow" aria-hidden="true">{char}</span>
        {/* 本体となる手前の文字 */}
        <span className="relative z-1 text-3d-front">
          {char}
        </span>
      </span>
    </span>
  );

  return (
    <section className="h-[100svh] relative overflow-hidden bg-secondary text-primary" id="top">
      {/* スライド＆拡張する枠線コンテナ */}
      <div 
        style={{
          transitionDuration: isSkipped ? '0ms' : '1000ms',
        }}
        className={`px-[2.8rem] pt-[0.9rem] pb-[1.1rem] absolute left-1/2 z-2 flex items-center justify-center text-center -translate-x-1/2 ${introTransitionClass}
          ${isFadeOut 
            ? 'top-[36%] -translate-y-1/2 w-[min(25rem,86vw)] min-[768px]:w-[27rem] min-h-[8rem] pt-[1.5rem] pb-[1.5rem]' 
            : 'top-1/2 -translate-y-1/2 w-[14.5rem] min-h-[3rem]'
          }`} 
        aria-hidden="true"
      >
        {/* 左角括弧 [ */}
        <div className="absolute left-[1.0rem] top-0 h-full w-[0.55rem] border-t-[3px] border-b-[3px] border-l-[3px] border-solid border-primary" />

        {/* 右角括弧 ] */}
        <div className="absolute right-[1.0rem] top-0 h-full w-[0.55rem] border-t-[3px] border-b-[3px] border-r-[3px] border-solid border-primary" />

        {/* LOADING / HELLO!! テキスト (スクランブル) */}
        <span
          style={{
            transitionDuration: isSkipped ? '0ms' : '500ms',
          }}
          className={`absolute font-futura text-[0.78rem] font-bold tracking-[0.16em] uppercase text-primary ${introTransitionClass} ${isSkipped ? 'delay-0' : 'delay-[1250ms]'} ${
            isFadeOut 
              ? 'translate-y-[-2.3rem] opacity-100 blur-0 scale-100 text-[#000]' 
              : 'translate-y-0 opacity-100 blur-0 scale-100'
          }`}
        >
          {displayedText}
        </span>

        {/* 自己紹介文 (HELLO!! の下に表示される) */}
        <p
          style={{
            transitionDuration: isSkipped ? '0ms' : '500ms',
          }}
          className={`absolute font-jost text-[0.78rem] font-medium tracking-[0.08em] leading-[1.45] uppercase max-w-[14rem] text-primary ${introTransitionClass} ${isSkipped ? 'delay-0' : 'delay-[1250ms]'}
            ${isFadeOut 
              ? 'opacity-[0.78] blur-0 translate-y-[1.3rem]' 
              : 'opacity-0 blur-[0.5rem] translate-y-[2.3rem] pointer-events-none'
            }`}
        >
          Kai Yamamoto, a student learning web development.
        </p>
      </div>

      <div 
        id="js-portfolio-text"
        className="font-jost text-[clamp(5.8rem,15.5vw,16.5rem)] max-[768px]:text-[clamp(4.2rem,19vw,8.8rem)] font-semibold leading-none
          absolute left-[4vw] lg:left-[5vw] bottom-[1.5rem] lg:bottom-[2rem] z-1 flex flex-col md:flex-row select-none"
      >
        <div className="flex">
          {'PORT'.split('').map((char, idx) => renderChar(char, idx))}
        </div>
        <div className="flex">
          {'FOLIO'.split('').map((char, idx) => renderChar(char, idx + 4))}
        </div>
      </div>

      <div 
        className={`absolute bottom-0 right-[4vw] lg:right-[5vw] flex flex-col justify-center items-center gap-[0.5em] z-1
          ${introTransitionClass}
          ${isSkipped 
            ? 'duration-0 delay-0 opacity-100 blur-0 translate-y-0' 
            : `duration-[800ms] delay-[600ms]
               ${isLoading 
                 ? 'opacity-0 blur-[1.1rem] translate-y-[3rem]' 
                 : 'opacity-100 blur-0 translate-y-0'
               }`
          }`}
      >
        <span className="text-[clamp(0.6875rem,0.31vw+0.6125rem,1rem)] [writing-mode:vertical-rl] tracking-[0.04em] before:content-[''] before:w-[0.6em] before:h-[0.6em] before:bg-primary before:rounded-[15vw] before:inline-flex before:mb-[0.5em]">SCROLL</span>
        <span className="animate-scroll-indicate w-[2px] block h-[4.5rem] bg-primary"></span>
      </div>
    </section>
  );
};
