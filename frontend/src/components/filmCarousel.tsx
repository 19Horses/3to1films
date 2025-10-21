import { PostType } from '../queries/useGetPosts';

interface BottomFilmCarouselProps {
  films: PostType[];
}

function BottomFilmCarousel({ films }: FilmCarouselProps) {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: '3vh',
        right: '3vh',
        width: '60vw',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '100%',
          background:
            'linear-gradient(to right, rgba(255,255,255,0.8), transparent,  transparent, rgba(255,255,255,0.8))',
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
        {films.map((film) => (
          <div key={film._id}>
            <img
              src={film.image}
              alt={film.title}
              style={{ height: '10vh', objectFit: 'cover' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default FilmCarousel;
