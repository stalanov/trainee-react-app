import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { peopleService } from '../../../App';
import { Loader } from '../../shared/loader/Loader';
import { AlertMessage } from '../../shared/alert-message/AlertMessage';
import type { PersonUi } from '../../../types/person.type';
import type { ErrorMessage } from '../../../types/error-message.interface';
import './Person.css';

export const Person = () => {
  const [person, setPerson] = useState<PersonUi | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ErrorMessage | null>(null);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      peopleService
        .getPersonById(id)
        .then((person) => {
          setPerson(person || null);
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
        person && (
          <div className="columns is-centered">
            <div className="media person">
              <div className="media-left">
                <img className="person__portrait" src={person.portraitUrl} alt="person portrait" />
              </div>
              <div className="media-content person__content">
                <p className="title is-2 person__title">{person.name}</p>
                <div className="content">
                  <p>Birth year: {person.birth_year}</p>
                  <p>Gender: {person.gender}</p>
                  <p>Height: {person.height}</p>
                  <p>Mass: {person.mass}</p>
                  <p>Hair color: {person.hair_color}</p>
                  <p>Skin color: {person.skin_color}</p>
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </>
  );
};
