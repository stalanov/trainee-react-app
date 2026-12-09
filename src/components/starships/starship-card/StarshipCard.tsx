import { Link } from 'react-router';
import type { StarshipUi } from '../../../types/starship.type';
import './StarshipCard.css';

interface StarshipCardProps {
  starship: StarshipUi;
}

export const StarshipCard = ({ starship }: StarshipCardProps) => {
  const link = '/starships/' + starship.id;

  return (
    <Link to={link} className="starship-card">
      <p className="title is-4 starship-card__title">{starship.name}</p>
      <p className="subtitle is-6 starship-card__subtitle">Model: {starship.model}</p>
      <div className="media starship-card__width">
        <div className="media-left">
          <img className="starship-card__picture" src={starship.pictureUrl} alt="starship img" />
        </div>
        <div className="media-content starship-card__content">
          <div className="content">
            <p>
              Class <br />
              {starship.starship_class}
            </p>
            <p>
              Manufacturer <br />
              {starship.manufacturer}
            </p>
            <p>
              Cost <br />
              {starship.cost_in_credits}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};
