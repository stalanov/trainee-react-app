import { Link } from 'react-router';
import './SpecieCard.css';
import type { SpeciesUi } from '../../../types/species.type';

interface SpecieCardProps {
  specie: SpeciesUi;
}

export const SpecieCard = ({ specie }: SpecieCardProps) => {
  const link = '/species/' + specie.id;

  return (
    <Link to={link}>
      <div className="specie-card specie-card__width">
        <p className="title is-4 specie-card__title">{specie.name}</p>
        <div className="specie-card__content">
          <p>Classification: {specie.classification}</p>
          <p>Designation: {specie.designation}</p>
          <p>Average lifespan: {specie.average_lifespan}</p>
          <p>Language: {specie.language}</p>
        </div>
      </div>
    </Link>
  );
};
