import React from 'react';

interface SkillCategory {
  en: string;
  ja: string;
}

const SKILL_CATEGORIES: SkillCategory[] = [
  { en: 'FRONTEND', ja: 'HTML / CSS / JavaScript' },
  { en: 'LEARNING', ja: 'React / TypeScript / Next.js / Tailwind CSS' },
  { en: 'TOOLS', ja: 'Git / GitHub / VS Code / Claude Code / ChatGPT' },
];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="min-h-[100dvh] w-full flex flex-col justify-center pt-16 pb-20 md:pt-24 md:pb-28 relative overflow-hidden lg:pr-[23vw] xl:pr-[20vw] bg-secondary text-primary z-0">
      <div className="px-[6vw] py-0 md:py-[2.5vw] lg:px-[5vw] lg:mx-auto lg:max-w-[700px] bg-primary relative">
        <div className="w-full">
          {/* Decorative circles */}
          <span className="aspect-square bg-primary rounded-full absolute z-[-1] w-[46vw] lg:w-[30vw] xl:w-[26vw] top-[-10vw] lg:top-[-6vw] left-[-7vw] lg:left-[-6vw]"></span>
          <span className="aspect-square bg-primary rounded-full absolute z-[-1] w-[46vw] lg:w-[30vw] xl:w-[26vw] top-[-10vw] lg:top-[-6vw] left-1/2 -translate-x-1/2"></span>
          <span className="aspect-square bg-primary rounded-full absolute z-[-1] w-[46vw] lg:w-[30vw] xl:w-[26vw] top-[-10vw] lg:top-[-6vw] right-[-7vw] lg:right-[-6vw]"></span>
          <span className="aspect-square bg-primary rounded-full absolute z-[-1] w-[46vw] lg:w-[30vw] xl:w-[26vw] bottom-[-10vw] lg:bottom-[-6vw] left-[-7vw] lg:left-[-6vw]"></span>
          <span className="aspect-square bg-primary rounded-full absolute z-[-1] w-[46vw] lg:w-[30vw] xl:w-[26vw] bottom-[-10vw] lg:bottom-[-6vw] left-1/2 -translate-x-1/2"></span>
          <span className="aspect-square bg-primary rounded-full absolute z-[-1] w-[46vw] lg:w-[30vw] xl:w-[26vw] bottom-[-10vw] lg:bottom-[-6vw] right-[-7vw] lg:right-[-6vw]"></span>

          <div className="w-full max-w-[340px] md:max-w-[640px] mx-auto text-left">
            <h2 className="group c-appear__slideup font-futura text-[clamp(2.0rem,2.19vw+2.2625rem,5rem)] font-semibold text-secondary leading-none whitespace-nowrap overflow-hidden">
              <span className="c-appear__slideup-target block transition-transform duration-500 ease-out translate-y-full group-[.is-fire]:translate-y-0">
                SKILLS &amp; <br className="md:hidden" /> TOOLS
              </span>
            </h2>

            <div className="mt-[0.8rem] md:mt-[1.5rem] md:pt-[1.5%] w-full">
              <div className="w-full">
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-[0.5rem] md:gap-[1.6rem] w-full max-w-full text-left">
                  {SKILL_CATEGORIES.map((cat, idx) => (
                    <li key={idx} className="rounded-[30px] text-inverse-text">
                      <div className="relative px-[1rem] py-[0.8rem] md:px-[1.2rem] md:py-[2rem] lg:px-[1.6rem] lg:py-[2.8rem] flex flex-col gap-[0.4rem] md:gap-[0.8rem]">
                        <span className="font-futura text-[clamp(1.0rem,0.4vw+1.0rem,1.6rem)] font-bold leading-[1.2] tracking-[0.06em]">{cat.en}</span>
                        <p className="text-[clamp(0.8rem,0.2vw+0.8rem,1.15rem)] tracking-[0.04em] leading-[1.5] opacity-85">{cat.ja}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
