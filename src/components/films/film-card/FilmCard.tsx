import { Link } from 'react-router';
import type { FilmUi } from '../../../types/film.type';
import './FilmCard.css';

interface FilmCardProps {
  film: FilmUi;
}

export const FilmCard = ({ film }: FilmCardProps) => {
  const link = '/films/' + film.id;
  return (
    <Link to={link} className="film-card">
      <div className="media film-card__width">
        <div className="media-left">
          <img className="film-card__poster" src={film.posterUrl} alt="film poster" />
        </div>
        <div className="media-content film-card__content">
          <p className="title is-4 film-card__title">{film.title}</p>
          <p className="subtitle is-6 film-card__subtitle">Episode: {film.episode_id}</p>
          <div className="content">
            <p>
              Director <br />
              {film.director}
            </p>
            <p>
              Release date <br />
              {film.release_date}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};
