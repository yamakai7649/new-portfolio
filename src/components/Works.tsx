import React, { useEffect, useState } from 'react';
import { lockBodyScroll, unlockBodyScroll } from '../utils/bodyScrollLock';

interface ProjectItem {
  id: string;
  title: string;
  img: string;
  imgDark?: string;
  descJa: string;
  descEn: string;
  demoUrl?: string;
  githubUrl?: string;
  technologies: string[];
}

const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'diary',
    title: 'MINI DIARY',
    img: '/images/mini-diary.png',
    descJa: '日々の出来事や感情を、日記として投稿・共有できるSNS風Webアプリ。MERNスタックを用いて、投稿・画像アップロード・いいね・コメント・フォロー・通知などの基本機能を実装しています。',
    descEn: 'A social networking-style web app that lets users post and share daily events and feelings as diary entries. Built with the MERN stack, it implements core features such as posting, image uploads, likes, comments, follows, and notifications.',
    demoUrl: 'https://minidiary.onrender.com',
    githubUrl: 'https://github.com/yamakai7649/MiniDiary-Backend',
    technologies: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    id: 'portfolio',
    title: 'PORTFOLIO',
    img: '/images/portfolio-white.png',
    imgDark: '/images/portfolio-black.png',
    descJa: '自分の制作物とスキルを整理して見せるためのパーソナルポートフォリオサイト。ReactとTypeScriptを軸に、テーマ切り替え、日英切り替え、ローディング演出、モーダル表示、レスポンシブな写真セクションを組み込んで構築しています。',
    descEn: 'A personal portfolio site built to present my projects and skills in a structured way. It is implemented with React and TypeScript, and includes theme switching, Japanese/English toggling, loading motion, modal views, and a responsive photo section.',
    githubUrl: 'https://github.com/yamakai7649/new-portfolio',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Responsive UI'],
  },
];

interface WorksProps {
  currentLang: 'ja' | 'en';
  theme: 'mono-light' | 'mono-dark';
}

const ArrowIcon: React.FC = () => (
  <span className="flex w-[2.5rem] h-[2.5rem] bg-inverse-text justify-center items-center rounded-full relative before:content-[''] before:w-full before:h-full before:bg-inherit before:absolute before:rounded-full before:transition-all before:duration-400 before:ease-in-out group-hover:before:scale-[1.2]">
    <div className="overflow-hidden flex justify-center items-center relative">
      <svg className="w-[0.9rem] fill-primary transition-transform duration-0 ease-in-out group-hover:duration-200 group-hover:translate-x-[140%]" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 17.9 13.3">
        <path d="M17.4,7.3c.4-.4.4-.9,0-1.3L11.8.5c-.4-.4-1.1-.4-1.6,0s-.4,1.1,0,1.6l3.4,3.3H1.4c-.6,0-1.1.4-1.1,1.1,0,.6.5,1.1,1.1,1.1h12.3l-3.4,3.7h0c-.5.5-.4,1.1,0,1.6s1,.4,1.5,0h0l5.7-5.7h0Z" />
      </svg>
      <svg className="w-[0.9rem] fill-primary absolute transition-transform duration-0 ease-in-out group-hover:duration-200 -translate-x-[140%] group-hover:translate-x-0" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 17.9 13.3">
        <path d="M17.4,7.3c.4-.4.4-.9,0-1.3L11.8.5c-.4-.4-1.1-.4-1.6,0s-.4,1.1,0,1.6l3.4,3.3H1.4c-.6,0-1.1.4-1.1,1.1,0,.6.5,1.1,1.1,1.1h12.3l-3.4,3.7h0c-.5.5-.4,1.1,0,1.6s1,.4,1.5,0h0l5.7-5.7h0Z" />
      </svg>
    </div>
  </span>
);

export const Works: React.FC<WorksProps> = ({ currentLang, theme }) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const getProjectImage = (project: ProjectItem) => {
    if (theme === 'mono-dark' && project.imgDark) {
      return project.imgDark;
    }
    return project.img;
  };

  useEffect(() => {
    if (!selectedProject) {
      return;
    }

    lockBodyScroll();
    return () => {
      unlockBodyScroll();
    };
  }, [selectedProject]);

  const openModal = (project: ProjectItem) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  const renderProjectLinks = (project: ProjectItem) => (
    <div className="flex flex-wrap justify-start items-center gap-6 mt-6">
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target={project.demoUrl.startsWith('#') ? '_self' : '_blank'}
          rel="noreferrer"
          className="group inline-flex gap-x-[0.8em] items-center font-futura text-[clamp(1rem,0.25vw+0.9375rem,1.25rem)] font-bold text-inverse-text cursor-pointer"
          onClick={project.demoUrl.startsWith('#') ? closeModal : undefined}
        >
          <span className="text">LIVE DEMO</span>
          <ArrowIcon />
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex gap-x-[0.8em] items-center font-futura text-[clamp(1rem,0.25vw+0.9375rem,1.25rem)] font-bold text-inverse-text cursor-pointer"
        >
          <span className="text">GITHUB</span>
          <ArrowIcon />
        </a>
      )}
    </div>
  );

  return (
    <section id="works" className="min-h-[100dvh] w-full flex flex-col justify-center pt-16 pb-20 md:pt-24 md:pb-28 relative bg-inverse-bg">
      <div className="w-[87vw] md:w-[87vw] lg:w-[91vw] lg:pr-[23vw] lg:pl-0 xl:pr-[20vw] mx-auto relative">
        <h2 className="group c-appear__slideup font-futura text-[clamp(2.8125rem,2.19vw+2.2625rem,5rem)] font-semibold text-secondary leading-none whitespace-nowrap overflow-hidden">
          <span className="c-appear__slideup-target block transition-transform duration-500 ease-out translate-y-full group-[.is-fire]:translate-y-0">WORKS</span>
        </h2>

        <div className="mt-8 md:mt-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            {PROJECTS_DATA.map((project) => (
              <div key={project.id} className="flex flex-col gap-4">
                <h3 className="font-futura text-[clamp(1.2rem,0.4vw+1.1rem,1.6rem)] font-bold tracking-[0.08em] text-inverse-text mb-2">{project.title}</h3>
                <div
                  className="w-full relative rounded-[1.5rem] overflow-hidden aspect-[16/10] transition-transform duration-400 ease-in-out hover:scale-105 group"
                  onClick={() => openModal(project)}
                  style={{ cursor: 'pointer' }}
                >
                  <img src={getProjectImage(project)} alt={project.title} className="w-full h-full object-cover transition-transform duration-400 ease-in-out group-hover:scale-108" />
                  <div className="absolute inset-0 bg-primary/40 backdrop-blur-[4px] flex justify-center items-center opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100">
                    <span className="font-futura text-inverse-text text-[1rem] font-bold tracking-[0.1em]">VIEW DETAILS</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedProject && (
        <div className="fixed inset-0 z-[1100] flex justify-center items-center p-4 md:p-8">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[8px]" onClick={closeModal}></div>
          <div className="relative bg-primary w-full max-w-[45rem] md:max-w-[52rem] max-h-[90dvh] rounded-[2rem] border border-white/20 overflow-y-auto z-1 shadow-[0_20px_50px_rgba(0,0,0,0.3)] animate-modal-up">
            <button className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 bg-white/10 border-none rounded-full cursor-pointer flex flex-col justify-center items-center gap-[4px] z-10 transition-colors duration-200 hover:bg-white/20" onClick={closeModal} aria-label="閉じる">
              <span className="block w-[1.25rem] h-[2px] bg-inverse-text transition-transform duration-200 translate-y-[3px] rotate-[45deg]"></span>
              <span className="block w-[1.25rem] h-[2px] bg-inverse-text transition-transform duration-200 -translate-y-[3px] rotate-[-45deg]"></span>
            </button>
            <div className="pt-18 px-6 pb-10 md:p-12 flex flex-col md:flex-row md:items-start gap-6 md:gap-10">
              <div className="w-full aspect-[16/10] rounded-[1rem] overflow-hidden md:w-[48%] md:shrink-0">
                <img src={getProjectImage(selectedProject)} alt={selectedProject.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col gap-4 md:w-[52%] md:grow md:gap-5">
                <h3 className="font-futura text-[clamp(1.4rem,0.5vw+1.2rem,1.8rem)] font-bold tracking-[0.08em] text-inverse-text">{selectedProject.title}</h3>
                <div className="flex flex-wrap gap-2 mt-1">
                  {selectedProject.technologies.map((tech) => (
                    <span key={tech} className="font-futura text-[clamp(0.75rem,0.15vw+0.7rem,0.875rem)] font-bold tracking-[0.05em] text-primary border border-inverse-text px-[0.8rem] py-[0.3rem] rounded-full bg-inverse-text">{tech}</span>
                  ))}
                </div>
                <div className="text-[clamp(0.95rem,0.2vw+0.9rem,1.15rem)] leading-[1.8] text-inverse-text opacity-90">
                  {currentLang === 'ja' ? (
                    <p>{selectedProject.descJa}</p>
                  ) : (
                    <p>{selectedProject.descEn}</p>
                  )}
                </div>
                {renderProjectLinks(selectedProject)}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
