import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { vehiclesService } from '../../../App';
import { Loader } from '../../shared/loader/Loader';
import { AlertMessage } from '../../shared/alert-message/AlertMessage';
import type { VehicleUi } from '../../../types/vehicle.type';
import type { ErrorMessage } from '../../../types/error-message.interface';
import './Vehicle.css';

export const Vehicle = () => {
  const [vehicle, setVehicle] = useState<VehicleUi | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ErrorMessage | null>(null);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      vehiclesService
        .getVehicleById(id)
        .then((vehicle) => {
          setVehicle(vehicle);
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
        vehicle && (
          <div className="columns is-centered">
            <div className="vehicle">
              <p className="title is-2 vehicle__title">{vehicle.name}</p>
              <p className="subtitle is-6 vehicle__subtitle">Model: {vehicle.model}</p>
              <div className="vehicle__content">
                <p>Manufacturer: {vehicle.manufacturer}</p>
                <p>Class: {vehicle.vehicle_class}</p>
                <p>Cost: {vehicle.cost_in_credits}</p>
                <p>Length: {vehicle.length}</p>
                <p>Max atmo speed: {vehicle.max_atmosphering_speed}</p>
                <p>Crew: {vehicle.crew}</p>
                <p>Cargo capacity: {vehicle.cargo_capacity}</p>
                <p>Consumables: {vehicle.consumables}</p>
              </div>
            </div>
          </div>
        )
      )}
    </>
  );
};
