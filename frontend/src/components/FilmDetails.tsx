import { PostType } from '../queries/useGetPosts';

interface FilmDetailsProps {
  film: PostType;
  showCredits: boolean;
  onToggleCredits: () => void;
}

function FilmDetails({ film, showCredits, onToggleCredits }: FilmDetailsProps) {
  return (
    <div
      style={{
        flex: '0 0 30vw',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        fontSize: '1.5rem',
        color: 'black',
        transition: 'flex 0.5s ease-in-out, padding 1s ease-in-out',
        transitionDelay: '0.05s',
        paddingTop: showCredits ? '14vh' : '50vh',
        paddingRight: '3vh',
        overflowY: 'auto',
      }}
    >
      <div style={{ fontWeight: 'bold', fontSize: '1.5rem' }}>{film.title}</div>
      <div style={{ fontSize: '1rem' }}>{film.director}</div>
      <div style={{ fontSize: '1rem' }}>shown at {film.exhibitionDate}</div>
      <div style={{ fontSize: '1rem', whiteSpace: 'pre-line' }}>
        {film.synposis}
      </div>
      <div
        role="button"
        tabIndex={0}
        onClick={onToggleCredits}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggleCredits();
          }
        }}
        style={{
          fontSize: '1rem',
          backgroundColor: 'transparent',
          color: 'red',
          cursor: 'pointer',
          alignSelf: 'flex-start',
          marginTop: '0.5rem',
        }}
      >
        {showCredits ? 'See less' : 'See more'}
      </div>

      <div
        style={{
          fontSize: '1rem',
          whiteSpace: 'pre-line',
          opacity: showCredits ? 1 : 0,
          transition: 'opacity 0.5s ease-in-out',
          transitionDelay: '0.5s',
        }}
      >
        {film.credits}
      </div>
    </div>
  );
}

export default FilmDetails;
