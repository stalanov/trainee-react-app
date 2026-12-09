import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { speciesService } from '../../../App';
import { Loader } from '../../shared/loader/Loader';
import { AlertMessage } from '../../shared/alert-message/AlertMessage';
import type { SpeciesUi } from '../../../types/species.type';
import type { ErrorMessage } from '../../../types/error-message.interface';
import './Specie.css';

export const Specie = () => {
  const [specie, setSpecie] = useState<SpeciesUi | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ErrorMessage | null>(null);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      speciesService
        .getSpecieById(id)
        .then((specie) => {
          setSpecie(specie);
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
        specie && (
          <div className="columns is-centered">
            <div className="specie">
              <p className="title is-2 specie__title">{specie.name}</p>
              <div className="specie__content">
                <p>Classification: {specie.classification}</p>
                <p>Designation: {specie.designation}</p>
                <p>Average height: {specie.average_height}</p>
                <p>Average lifespan: {specie.average_lifespan}</p>
                <p>Language: {specie.language}</p>
                <p>Skin colors: {specie.skin_colors}</p>
                <p>Hair colors: {specie.hair_colors}</p>
                <p>Eye colors: {specie.eye_colors}</p>
              </div>
            </div>
          </div>
        )
      )}
    </>
  );
};
