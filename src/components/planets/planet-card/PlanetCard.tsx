import { Link } from 'react-router';
import type { PlanetUi } from '../../../types/planet.type';
import './PlanetCard.css';

interface PlanetCardProps {
  planet: PlanetUi;
}

export const PlanetCard = ({ planet }: PlanetCardProps) => {
  const link = '/planets/' + planet.id;

  return (
    <Link to={link} className="planet-card">
      <p className="title is-4 planet-card__title">{planet.name}</p>
      <div className="media planet-card__width">
        <div className="media-left">
          <img className="planet-card__picture" src={planet.pictureUrl} alt="planet img" />
        </div>
        <div className="media-content planet-card__content">
          <div className="content">
            <p>
              Diameter <br />
              {planet.diameter}
            </p>
            <p>
              Climate <br />
              {planet.climate}
            </p>
            <p>
              Gravity <br />
              {planet.gravity}
            </p>
            <p>
              Population <br />
              {planet.population}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};
