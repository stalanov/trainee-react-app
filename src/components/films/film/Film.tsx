import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { filmsService } from '../../../App';
import { Loader } from '../../shared/loader/Loader';
import { AlertMessage } from '../../shared/alert-message/AlertMessage';
import type { ErrorMessage } from '../../../types/error-message.interface';
import type { FilmUi } from '../../../types/film.type';
import './Film.css';

export const Film = () => {
  const [film, setFilm] = useState<FilmUi | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ErrorMessage | null>(null);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      filmsService
        .getFilmById(id)
        .then((film) => {
          setFilm(film || null);
        })
        .catch((error) => {
          setError({
            title: 'Ops, something wrong',
            text: 'Probably problem with network or API, please try again later. ',
            message: error instanceof Error ? error.message : String(error),
          });
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  });

  const closeMessage = () => {
    setError(null);
  };

  return (
    <>
      {error && <AlertMessage error={error} close={closeMessage} />}
      {isLoading ? (
        <Loader />
      ) : (
        !error &&
        film && (
          <div className="columns is-centered">
            <div className="media film">
              <div className="media-left">
                <img className="film__poster" src={film.posterUrl} alt="film poster" />
              </div>
              <div className="media-content film__content">
                <p className="title is-2 film__title">
                  Star Wars: Episode {film.episode_id} - {film.title}
                </p>
                <p className="subtitle is-4 film__subtitle">Release date: {film.release_date}</p>
                <div className="content">
                  <p>
                    Director <br />
                    {film.director}
                  </p>
                  <p>
                    Producers <br />
                    {film.producer}
                  </p>
                  <p>
                    Description <br />
                    {film.opening_crawl}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </>
  );
};
