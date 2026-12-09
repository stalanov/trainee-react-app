import { Link } from 'react-router';
import type { PersonUi } from '../../../types/person.type';
import './PersonCard.css';

interface PersonCardProps {
  person: PersonUi;
}

export const PersonCard = ({ person }: PersonCardProps) => {
  const link = '/people/' + person.id;
  return (
    <Link to={link} className="person-card">
      <p className="title is-4 person-card__title">{person.name}</p>
      <div className="media person-card__width">
        <div className="media-left">
          <img className="person-card__poster" src={person.portraitUrl} alt="person portrait" />
        </div>
        <div className="media-content person-card__content">
          <div className="content">
            <p>
              Birth year <br />
              {person.birth_year}
            </p>
            <p>
              Gender <br />
              {person.gender}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};
