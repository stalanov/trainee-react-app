import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { starshipsService } from '../../../App';
import { Loader } from '../../shared/loader/Loader';
import { AlertMessage } from '../../shared/alert-message/AlertMessage';
import type { StarshipUi } from '../../../types/starship.type';
import type { ErrorMessage } from '../../../types/error-message.interface';
import './Starship.css';

export const Starship = () => {
  const [starship, setStarship] = useState<StarshipUi | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ErrorMessage | null>(null);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      starshipsService
        .getStarshipById(id)
        .then((starship) => {
          setStarship(starship);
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
        starship && (
          <div className="columns is-centered">
            <div className="media starship">
              <div className="media-left">
                <img className="starship__picture" src={starship.pictureUrl} alt="starship img" />
              </div>
              <div className="media-content starship__content">
                <p className="title is-2 starship__title">{starship.name}</p>
                <p className="subtitle is-6 starship__subtitle">Model: {starship.model}</p>
                <div className="content">
                  <p>Manufacturer: {starship.manufacturer}</p>
                  <p>Class: {starship.starship_class}</p>
                  <p>Cost: {starship.cost_in_credits}</p>
                  <p>Length: {starship.length}</p>
                  <p>Max atmo speed: {starship.max_atmosphering_speed}</p>
                  <p>Crew: {starship.crew}</p>
                  <p>Passengers: {starship.passengers}</p>
                  <p>Cargo capacity: {starship.cargo_capacity}</p>
                  <p>Consumables: {starship.consumables}</p>
                  <p>Hyperdrive rating: {starship.hyperdrive_rating}</p>
                  <p>MGLT: {starship.MGLT}</p>
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </>
  );
};
