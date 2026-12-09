import { Link } from 'react-router';
import './VehicleCard.css';
import type { VehicleUi } from '../../../types/vehicle.type';

interface VehicleCardProps {
  vehicle: VehicleUi;
}

export const VehicleCard = ({ vehicle }: VehicleCardProps) => {
  const link = '/vehicles/' + vehicle.id;

  return (
    <Link to={link}>
      <div className="vehicle-card vehicle-card__width">
        <p className="title is-4 vehicle-card__title">{vehicle.name}</p>
        <p className="subtitle is-6 vehicle-card__subtitle">Model: {vehicle.model}</p>
        <div className="vehicle-card__content">
          <p>Class: {vehicle.vehicle_class}</p>
          <p>Manufacturer: {vehicle.manufacturer}</p>
          <p>Cost: {vehicle.cost_in_credits}</p>
        </div>
      </div>
    </Link>
  );
};
