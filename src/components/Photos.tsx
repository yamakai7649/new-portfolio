import React, { useState } from 'react';

interface PhotoItem {
  title: string;
  label: string;
  img: string;
}

const ITEMS: PhotoItem[] = [
  { title: 'STREET EVENING', label: 'scene', img: '/images/street-evening.jpeg' },
  { title: 'GREEN ROAD', label: 'scene', img: '/images/green-road.jpeg' },
  { title: 'SCHOOL HALLWAY', label: 'memory', img: '/images/school-hallway.jpeg' },
  { title: 'DOG', label: 'life', img: '/images/dog.jpeg' },
  { title: 'CHILDHOOD', label: 'memory', img: '/images/childhood.jpeg' },
  { title: 'PIZZA SHOP', label: 'culture', img: '/images/pizza-shop.jpeg' },
  { title: 'FRIENDS NIGHT', label: 'memory', img: '/images/friends-night.jpeg' },
  { title: 'FESTIVAL NIGHT', label: 'night', img: '/images/festival-night.jpeg' },
];

const FRAME_STYLES = [
  { rotate: '-4deg', translateY: '1.2rem' },
  { rotate: '1.5deg', translateY: '-0.6rem' },
  { rotate: '-1.8deg', translateY: '0.35rem' },
  { rotate: '3.2deg', translateY: '1.1rem' },
];

const getOffsetItems = (offset: number) =>
  ITEMS.map((_, itemIndex) => ITEMS[(itemIndex + offset + ITEMS.length) % ITEMS.length]);

export const Photos: React.FC = () => {
  const [index, setIndex] = useState(0);

  const activeMeta = ITEMS[index];
  const swipers = [getOffsetItems(index - 1), getOffsetItems(index), getOffsetItems(index + 1), getOffsetItems(index + 2)];

  const renderSwiper = (items: PhotoItem[], frameIndex: number) => {
    const isActive = frameIndex === 1;
    const frameStyle = FRAME_STYLES[frameIndex];

    return (
      <div
        className={`swiper ${isActive ? 'is-active w-[46vw] md:w-[34vw] lg:w-[20vw] before:opacity-0' : 'w-[28vw] md:w-[26vw] lg:w-[16vw]'} aspect-square relative before:content-[''] before:absolute before:w-full before:h-full before:bg-[rgba(2,10,23,0.6)] before:z-2 before:pointer-events-none transition-[width,transform] duration-350 ease-out`}
        style={{
          transform: `rotate(${frameStyle.rotate}) translateY(${frameStyle.translateY})`,
        }}
      >
        <div className="swiper-wrapper relative w-full h-full">
          {items.map((item, itemIndex) => (
            <div
              key={`${frameIndex}-${item.title}`}
              className="swiper-slide absolute top-0 left-0 w-full h-full transition-opacity duration-300"
              style={{ display: itemIndex === 0 ? '' : 'none' }}
            >
              <div className="img aspect-square w-full h-full">
                <img src={item.img} alt={item.title} className="block w-full h-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section id="photos" className="min-h-[100dvh] w-full flex flex-col justify-center pt-16 pb-20 md:pt-24 md:pb-28 relative bg-secondary after:content-[''] after:w-full after:absolute after:h-[120px] after:bg-primary after:-bottom-[120px] after:z-0">
      <div className="w-[87vw] md:w-[87vw] lg:w-[91vw] lg:pr-[23vw] lg:pl-0 xl:pr-[20vw] mx-auto relative">
      <div className="lg:flex lg:justify-between lg:items-center">
          <h2 className="group c-appear__slideup font-futura text-[clamp(2.8125rem,2.19vw+2.2625rem,5rem)] font-semibold leading-none whitespace-nowrap overflow-hidden text-center text-primary">
            <span className="c-appear__slideup-target block transition-transform duration-500 ease-out translate-y-full group-[.is-fire]:translate-y-0">FRAGMENTS</span>
          </h2>
        </div>
      </div>

      <div className="relative flex flex-col items-center mt-[clamp(1.5rem,1vw+1.25rem,2.5rem)]">
        <div className="w-full overflow-x-hidden">
          <div className="swiper-container flex w-max -translate-x-[12vw] items-end gap-2 overflow-visible pt-4 pb-1 md:-translate-x-[7vw] lg:-translate-x-[3vw] lg:gap-[clamp(0.5rem,1vw+0.25rem,1.5rem)]">
            {renderSwiper(swipers[0], 0)}

            <div className="relative">
              {renderSwiper(swipers[1], 1)}
            </div>

            {renderSwiper(swipers[2], 2)}
            {renderSwiper(swipers[3], 3)}
          </div>

          <div className="pagination-wrapper z-2 mt-0 m-0 flex flex-col items-center justify-center">
            <div className="exhibition-title flex flex-wrap gap-x-2 gap-y-1 justify-center mt-[0.6rem] font-jost text-primary text-center">
              <span className="year text-primary font-bold uppercase">{activeMeta.label}</span>
              <div className="title text-primary">{activeMeta.title}</div>
            </div>
            <div className="exhibition-dots flex flex-wrap gap-2 justify-center mt-[0.8rem] font-futura max-w-full px-4">
              {ITEMS.map((item, dotIndex) => (
                <button
                  key={item.title}
                  type="button"
                  className={`min-w-[2rem] h-[1.6rem] rounded-full px-[0.55rem] text-[0.75rem] font-bold leading-none transition-all duration-200 ${dotIndex === index ? 'bg-primary text-inverse-text' : 'bg-transparent text-primary opacity-50 hover:opacity-100'}`}
                  onClick={() => setIndex(dotIndex)}
                  aria-label={`${item.title}を表示`}
                  aria-current={dotIndex === index ? 'true' : undefined}
                >
                  {String(dotIndex + 1).padStart(2, '0')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
