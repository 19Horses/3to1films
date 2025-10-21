import { useGetPost } from '../queries/useGetPosts';
import BottomFilmCarousel from '../components/bottomFilmCarousel';
import MainFilmCarousel, {
  MainFilmCarouselRef,
} from '../components/MainFilmCarousel';
import TextFilmCarousel from '../components/TextFilmCarousel';
import FilmDetails from '../components/FilmDetails';
import { useState, useRef } from 'react';

function Work() {
  const { data, isLoading, isError } = useGetPost();
  const [activeIndex, setActiveIndex] = useState(0);
  const [showCredits, setShowCredits] = useState(false);
  const mainCarouselRef = useRef<MainFilmCarouselRef>(null);

  console.log(data);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Error!</p>;
  }

  const handleFilmClick = (index: number) => {
    mainCarouselRef.current?.scrollToFilm(index);
  };

  const currentFilm = data?.[activeIndex];

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'center',
          gap: '3vh',
          height: '100vh',
          width: '100vw',
          position: 'fixed',
          top: 0,
          left: 0,
        }}
      >
        <TextFilmCarousel
          films={data || []}
          activeIndex={activeIndex}
          onFilmClick={handleFilmClick}
          showCredits={showCredits}
        />
        <MainFilmCarousel
          ref={mainCarouselRef}
          films={data || []}
          onActiveIndexChange={setActiveIndex}
          showCredits={showCredits}
          onImageClick={() => setShowCredits(true)}
        />
        {currentFilm && (
          <FilmDetails
            film={currentFilm}
            showCredits={showCredits}
            onToggleCredits={() => setShowCredits(!showCredits)}
          />
        )}
      </div>
      {showCredits && (
        <BottomFilmCarousel
          films={data || []}
          activeIndex={activeIndex}
          onFilmClick={handleFilmClick}
        />
      )}
    </>
  );
}

export default Work;
