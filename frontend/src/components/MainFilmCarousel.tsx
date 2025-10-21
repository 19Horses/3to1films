import { PostType } from '../queries/useGetPosts';
import {
  useState,
  useEffect,
  useRef,
  forwardRef,
  useImperativeHandle,
} from 'react';

interface MainFilmCarouselProps {
  films: PostType[];
  onActiveIndexChange?: (index: number) => void;
  showCredits?: boolean;
  onImageClick?: () => void;
}

export interface MainFilmCarouselRef {
  scrollToFilm: (index: number) => void;
}

const MainFilmCarousel = forwardRef<MainFilmCarouselRef, MainFilmCarouselProps>(
  ({ films, onActiveIndexChange, showCredits = false, onImageClick }, ref) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
              const index = itemRefs.current.findIndex(
                (ref) => ref === entry.target
              );
              if (index !== -1) {
                setActiveIndex(index);
                onActiveIndexChange?.(index);
              }
            }
          });
        },
        {
          root: containerRef.current,
          threshold: [0.5, 0.75, 1],
          rootMargin: '-10% 0px -10% 0px',
        }
      );

      itemRefs.current.forEach((ref) => {
        if (ref) observer.observe(ref);
      });

      return () => {
        itemRefs.current.forEach((ref) => {
          if (ref) observer.unobserve(ref);
        });
      };
    }, [films, onActiveIndexChange]);

    useImperativeHandle(ref, () => ({
      scrollToFilm: (index: number) => {
        const targetRef = itemRefs.current[index];
        if (targetRef && containerRef.current) {
          targetRef.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      },
    }));

    useEffect(() => {
      // Add styles to hide scrollbar for webkit browsers
      const style = document.createElement('style');
      style.textContent = `
      .main-carousel-container::-webkit-scrollbar {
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
          flex: '0 0 30vw',
          height: '100%',
          transition: 'flex 0.5s ease-in-out',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
        <div
          ref={containerRef}
          className="main-carousel-container"
          style={
            {
              display: 'flex',
              flexDirection: 'column',
              overflowX: 'hidden',
              overflowY: 'auto',
              gap: '1rem',
              height: '100%',
              scrollSnapType: 'y mandatory',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            } as React.CSSProperties
          }
        >
          {films.map((film, index) => (
            <div
              key={film._id}
              ref={(el) => (itemRefs.current[index] = el)}
              style={{
                scrollSnapAlign: 'center',
                scrollSnapStop: 'always',
                minHeight: '80%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                paddingTop: index === 0 ? '10vh' : '0',
                paddingBottom: index === films.length - 1 ? '10vh' : '0',
                opacity: activeIndex === index ? 1 : 0.3,
                transition: 'opacity 0.5s ease-in-out',
              }}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={onImageClick}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onImageClick?.();
                  }
                }}
                style={{
                  cursor: onImageClick ? 'pointer' : 'default',
                }}
              >
                <img
                  src={film.image}
                  alt={film.title}
                  style={{
                    width: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
);

MainFilmCarousel.displayName = 'MainFilmCarousel';

export default MainFilmCarousel;
