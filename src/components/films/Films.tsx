import { useEffect, useState } from 'react';
import { FilmCard } from './film-card/FilmCard';
import { Loader } from '../shared/loader/Loader';
import { filmsService } from '../../App';
import { AlertMessage } from '../shared/alert-message/AlertMessage';
import type { FilmUi } from '../../types/film.type';
import type { ErrorMessage } from '../../types/error-message.interface';

export const Films = () => {
  const [films, setFilms] = useState<FilmUi[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ErrorMessage | null>(null);

  useEffect(() => {
    filmsService
      .getFilmsPage(1)
      .then((films) => {
        const sortedFilms = films ? [...films].sort((a, b) => a.episode_id - b.episode_id) : [];

        setFilms(sortedFilms);
      })
      .catch((error: unknown) => {
        setError({
          title: 'Oops, something went wrong',
          text: 'Probably a problem with network or API. Please try again later.',
          message: error instanceof Error ? error.message : String(error),
        });
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const closeMessage = () => {
    setError(null);
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      {error && <AlertMessage error={error} close={closeMessage} />}

      <div className="columns is-multiline is-centered">
        {films.map((film) => (
          <FilmCard film={film} key={film.episode_id} />
        ))}
      </div>
    </>
  );
};
