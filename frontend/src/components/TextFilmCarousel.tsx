import { PostType } from '../queries/useGetPosts';
import { useEffect, useRef } from 'react';

interface TextFilmCarouselProps {
  films: PostType[];
  activeIndex?: number;
  onFilmClick?: (index: number) => void;
  showCredits?: boolean;
}

function TextFilmCarousel({
  films,
  activeIndex,
  onFilmClick,
  showCredits = false,
}: TextFilmCarouselProps) {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll the active item to the center
    if (activeIndex !== undefined && itemRefs.current[activeIndex]) {
      const timer = setTimeout(() => {
        const item = itemRefs.current[activeIndex];
        if (item) {
          item.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
            inline: 'nearest',
          });
        }
      }, 50);

      return () => clearTimeout(timer);
    }
  }, [activeIndex]);

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      .text-carousel-container::-webkit-scrollbar {
        display: none;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div
      style={{
        flex: showCredits ? '0 0 0vw' : '0 0 30vw',
        width: showCredits ? 0 : 'auto',
        opacity: showCredits ? 0 : 1,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'flex 0.5s ease-in-out, opacity 0.25s ease-in-out',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            'linear-gradient(to bottom, rgba(255,255,255,0.8), transparent, transparent, rgba(255,255,255,0.8))',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
      <div
        ref={containerRef}
        className="text-carousel-container"
        style={
          {
            display: 'flex',
            flexDirection: 'column',
            overflowX: 'hidden',
            overflowY: 'auto',
            gap: '.5rem',
            height: '100%',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            paddingTop: '40vh',
            paddingBottom: '40vh',
          } as React.CSSProperties
        }
      >
        {films.map((film, index) => (
          <div
            key={film._id}
            ref={(el) => (itemRefs.current[index] = el)}
            role="button"
            tabIndex={0}
            onClick={() => onFilmClick?.(index)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onFilmClick?.(index);
              }
            }}
            style={{
              fontSize: '1.2rem',
              fontWeight: 'normal',
              opacity: activeIndex === index ? 1 : 0.3,
              transition:
                'opacity 0.3s ease-in-out, font-weight 0.3s ease-in-out',
              cursor: 'pointer',
              color: 'black',
              textAlign: 'right',
            }}
          >
            {film.title}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TextFilmCarousel;
