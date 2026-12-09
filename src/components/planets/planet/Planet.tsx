import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { planetsService } from '../../../App';
import { Loader } from '../../shared/loader/Loader';
import { AlertMessage } from '../../shared/alert-message/AlertMessage';
import type { PlanetUi } from '../../../types/planet.type';
import type { ErrorMessage } from '../../../types/error-message.interface';
import './Planet.css';

export const Planet = () => {
  const [planet, setPlanet] = useState<PlanetUi | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ErrorMessage | null>(null);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      planetsService
        .getPlanetById(id)
        .then((planet) => {
          setPlanet(planet || null);
        })
        .catch((error) => {
          setError({
            title: 'Ops, something wrong',
            text: 'Probably problem with network or API, please try again later. ',
            message: error.message,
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
        planet && (
          <div className="columns is-centered">
            <div className="media planet">
              <div className="media-left">
                <img className="planet__picture" src={planet.pictureUrl} alt="planet img" />
              </div>
              <div className="media-content planet__content">
                <p className="title is-2 planet__title">{planet.name}</p>
                <div className="content">
                  <p>Rotation period: {planet.rotation_period}</p>
                  <p>Orbital period: {planet.orbital_period}</p>
                  <p>Diameter: {planet.diameter}</p>
                  <p>Climate: {planet.climate}</p>
                  <p>Gravity: {planet.gravity}</p>
                  <p>Terrain: {planet.terrain}</p>
                  <p>Surface water: {planet.surface_water}</p>
                  <p>Population: {planet.population}</p>
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </>
  );
};
