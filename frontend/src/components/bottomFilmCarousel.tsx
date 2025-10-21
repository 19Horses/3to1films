import { PostType } from '../queries/useGetPosts';
import { useEffect } from 'react';

interface BottomFilmCarouselProps {
  films: PostType[];
  activeIndex?: number;
  onFilmClick?: (index: number) => void;
}

function BottomFilmCarousel({
  films,
  activeIndex,
  onFilmClick,
}: BottomFilmCarouselProps) {
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateX(100px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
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
        position: 'fixed',
        bottom: '3vh',
        right: '5vh',
        width: '50vw',
        animation: 'fadeIn 0.5s ease-in-out',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
      <div
        style={{
          display: 'flex',
          overflowX: 'auto',
          overflowY: 'hidden',
          gap: '1rem',
          justifyContent: 'flex-end',
        }}
      >
        {films.map((film, index) => (
          <div
            key={film._id}
            role="button"
            tabIndex={0}
            onClick={() => onFilmClick?.(index)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onFilmClick?.(index);
              }
            }}
            style={{ cursor: 'pointer' }}
          >
            <img
              src={film.image}
              alt={film.title}
              style={{
                height: '10vh',
                objectFit: 'cover',
                opacity: activeIndex === index ? 1 : 0.5,
                transition: 'opacity 0.3s ease-in-out',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default BottomFilmCarousel;
