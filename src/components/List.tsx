import React from 'react';

export const List: React.FC = () => {
  return (
    <section id="list" className="relative min-h-[100dvh] flex flex-col justify-between items-center w-full bg-inverse-bg">
      <div className="my-auto w-full max-w-[680px] px-6 py-12 text-center flex flex-col items-center font-futura">
        {/* THANKS MESSAGE */}
        <div className="mb-8">
          <h2 className="group c-appear__slideup text-[clamp(1.6rem,3.5vw+1.1rem,2.6rem)] leading-[1.2] font-bold tracking-[0.02em] mb-0 text-center font-futura text-inverse-text overflow-hidden">
            <span className="c-appear__slideup-target block transition-transform duration-500 ease-out translate-y-full group-[.is-fire]:translate-y-0">
              THANK YOU<br />
              FOR VISITING.
            </span>
          </h2>
        </div>

        {/* LIST LAYOUT */}
        <div className="flex flex-col w-full max-w-[380px] mt-10 gap-4 md:gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 py-1 text-inverse-text transition-opacity duration-200 text-[clamp(0.9rem,0.15vw+0.85rem,1.1rem)] font-futura">
            <span className="label w-[5.5rem] md:w-[8.5rem] shrink-0 font-futura font-bold tracking-[0.05em] text-inverse-text text-left">Mail</span>
            <span className="val min-w-0 flex-1 flex justify-start items-center opacity-85 font-medium gap-2 text-inverse-text break-all">haishanben8@gmail.com</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 py-1 text-inverse-text transition-opacity duration-200 text-[clamp(0.9rem,0.15vw+0.85rem,1.1rem)] font-futura">
            <span className="label w-[5.5rem] md:w-[8.5rem] shrink-0 font-futura font-bold tracking-[0.05em] text-inverse-text text-left">GitHub</span>
            <span className="val min-w-0 flex-1 flex justify-start items-center opacity-85 font-medium gap-2 text-inverse-text">@yamakai7649</span>
            <a href="https://github.com/yamakai7649" target="_blank" rel="noreferrer" className="inline-flex gap-[0.8em] items-center group/btn cursor-pointer">
              <span className="arrow flex w-10 h-10 bg-inverse-text justify-center items-center rounded-full relative before:content-[''] before:w-full before:h-full before:bg-inherit before:absolute before:rounded-full before:transition-all before:duration-400 before:ease-in-out group-hover/btn:before:scale-120">
                <div className="arrow-box overflow-hidden flex justify-center items-center relative -rotate-45">
                  <svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 17.9 13.3" className="w-[0.9rem] fill-primary transition-transform duration-0 ease-in-out group-hover/btn:duration-200 group-hover/btn:translate-x-full">
                    <path d="M17.4,7.3c.4-.4.4-.9,0-1.3L11.8.5c-.4-.4-1.1-.4-1.6,0s-.4,1.1,0,1.6l3.4,3.3H1.4c-.6,0-1.1.4-1.1,1.1,0,.6.5,1.1,1.1,1.1h12.3l-3.4,3.7h0c-.5.5-.4,1.1,0,1.6s1,.4,1.5,0h0l5.7-5.7h0Z" />
                  </svg>
                  <svg className="is-clone absolute -translate-x-[140%] transition-transform duration-0 ease-in-out group-hover/btn:duration-200 group-hover/btn:translate-x-0 w-[0.9rem] fill-primary" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 17.9 13.3">
                    <path d="M17.4,7.3c.4-.4.4-.9,0-1.3L11.8.5c-.4-.4-1.1-.4-1.6,0s-.4,1.1,0,1.6l3.4,3.3H1.4c-.6,0-1.1.4-1.1,1.1,0,.6.5,1.1,1.1,1.1h12.3l-3.4,3.7h0c-.5.5-.4,1.1,0,1.6s1,.4,1.5,0h0l5.7-5.7h0Z" />
                  </svg>
                </div>
              </span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 py-1 text-inverse-text transition-opacity duration-200 text-[clamp(0.9rem,0.15vw+0.85rem,1.1rem)] font-futura">
            <span className="label w-[5.5rem] md:w-[8.5rem] shrink-0 font-futura font-bold tracking-[0.05em] text-inverse-text text-left">Wantedly</span>
            <span className="val min-w-0 flex-1 flex justify-start items-center opacity-85 font-medium gap-2 text-inverse-text">View profile</span>
            <a href="https://www.wantedly.com/id/yama_kai_76" target="_blank" rel="noreferrer" className="inline-flex gap-[0.8em] items-center group/btn cursor-pointer">
              <span className="arrow flex w-10 h-10 bg-inverse-text justify-center items-center rounded-full relative before:content-[''] before:w-full before:h-full before:bg-inherit before:absolute before:rounded-full before:transition-all before:duration-400 before:ease-in-out group-hover/btn:before:scale-120">
                <div className="arrow-box overflow-hidden flex justify-center items-center relative -rotate-45">
                  <svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 17.9 13.3" className="w-[0.9rem] fill-primary transition-transform duration-0 ease-in-out group-hover/btn:duration-200 group-hover/btn:translate-x-full">
                    <path d="M17.4,7.3c.4-.4.4-.9,0-1.3L11.8.5c-.4-.4-1.1-.4-1.6,0s-.4,1.1,0,1.6l3.4,3.3H1.4c-.6,0-1.1.4-1.1,1.1,0,.6.5,1.1,1.1,1.1h12.3l-3.4,3.7h0c-.5.5-.4,1.1,0,1.6s1,.4,1.5,0h0l5.7-5.7h0Z" />
                  </svg>
                  <svg className="is-clone absolute -translate-x-[140%] transition-transform duration-0 ease-in-out group-hover/btn:duration-200 group-hover/btn:translate-x-0 w-[0.9rem] fill-primary" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 17.9 13.3">
                    <path d="M17.4,7.3c.4-.4.4-.9,0-1.3L11.8.5c-.4-.4-1.1-.4-1.6,0s-.4,1.1,0,1.6l3.4,3.3H1.4c-.6,0-1.1.4-1.1,1.1,0,.6.5,1.1,1.1,1.1h12.3l-3.4,3.7h0c-.5.5-.4,1.1,0,1.6s1,.4,1.5,0h0l5.7-5.7h0Z" />
                  </svg>
                </div>
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Footer Link */}
      <div className="w-full">
        <div className="w-[87vw] lg:w-[91vw] mx-auto relative">
          <div className="flex flex-wrap font-futura items-center justify-center md:justify-start gap-x-[0.8rem] gap-y-2 bg-primary py-4 md:py-6 lg:py-8 relative w-full text-center md:text-left">
            <span className="copy-right text-[clamp(0.75rem,0.13vw+0.7125rem,0.875rem)] opacity-60 tracking-[0.04em] text-inverse-text">© 2026 Kai Yamamoto</span>
            <a href="#top" className="privacy-policy text-[clamp(0.625rem,0.13vw+0.5875rem,0.75rem)] tracking-[0.04em] text-inverse-text hover:underline">
              BACK TO TOP
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
