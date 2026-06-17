import React from 'react';

interface ProfileProps {
  currentLang: 'ja' | 'en';
}

export const Profile: React.FC<ProfileProps> = ({ currentLang }) => {
  return (
    <section id="profile" className="min-h-[100dvh] w-full flex flex-col justify-center pt-16 pb-20 md:pt-24 md:pb-28 relative text-center bg-inverse-bg">
      <div className="w-[87vw] mx-auto relative lg:w-[91vw] lg:pr-[23vw] lg:pl-0 xl:pr-[20vw]">
        <h2 className="group c-appear__slideup font-futura text-[clamp(2.8125rem,2.19vw+2.2625rem,5rem)] font-semibold text-secondary leading-none whitespace-nowrap overflow-hidden">
          <span className="c-appear__slideup-target block transition-transform duration-500 ease-out translate-y-full group-[.is-fire]:translate-y-0">ABOUT ME</span>
        </h2>
        <div className="mt-[clamp(1.5rem,1vw+1.25rem,2.5rem)]">
          <h3 className="font-futura font-bold text-[clamp(1.25rem,0.5vw+1.15rem,1.75rem)] leading-none text-inverse-text">Kai Yamamoto</h3>
          <div className="w-[clamp(6.25rem,3.5vw+5.25rem,10rem)] aspect-square mx-auto mt-4 overflow-hidden rounded-full border border-solid border-inverse-text/10">
            <img src="images/profile.jpeg" alt="Kaiのプロフィールのイラスト" className="w-full h-full object-cover" />
          </div>
          <div className="text-left md:text-center text-inverse-text leading-[1.85] text-[clamp(0.9rem,0.2vw+0.85rem,1.05rem)] mt-4">
            {currentLang === 'ja' ? (
              <p>
                神奈川県在住。<br className="hidden md:block" />
                中央大学 国際情報学部の3年生。<br className="hidden md:block" />
                大学1年生の頃にプログラミングに興味を持ち、現在はWebエンジニアを目指して学習中。<br className="hidden md:block" />
                趣味はアニメ、映画、ゲーム、読書、服、音楽、サッカーなど。<br className="hidden md:block" />
                まだできることは多くないけれど、分からないことを調べながら、少しずつできることを増やしている。<br className="hidden md:block" />
                これからも手を動かしながら学び続け、Webエンジニアとして成長していきたい！
              </p>
            ) : (
              <p>
                Based in Kanagawa.<br className="hidden md:block" />
                A junior (3rd-year student) at Chuo University, Faculty of Global Informatics.<br className="hidden md:block" />
                I became interested in programming during my freshman year, and am currently studying to become a Web Engineer.<br className="hidden md:block" />
                My hobbies include anime, movies, gaming, reading, fashion, music, and soccer.<br className="hidden md:block" />
                Although there is still a lot for me to learn, I am gradually expanding my capabilities by researching whatever I don't know.<br className="hidden md:block" />
                I want to continue learning by doing and grow as a Web Engineer.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
