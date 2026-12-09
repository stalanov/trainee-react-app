import { useCallback, useEffect, useState } from 'react';
import { PaginationBar } from '../shared/pagination-bar/PaginationBar';
import { SpecieCard } from './specie-card/SpecieCard';
import { Loader } from '../shared/loader/Loader';
import { AlertMessage } from '../shared/alert-message/AlertMessage';
import { speciesService } from '../../App';
import type { SpeciesUi } from '../../types/species.type';
import type { ErrorMessage } from '../../types/error-message.interface';

const PAGE_SIZE = 10;

export const Species = () => {
  const [species, setSpecies] = useState<SpeciesUi[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ErrorMessage | null>(null);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);

  const goToPage = useCallback(async (page: number) => {
    setIsLoading(true);
    setError(null);
    setPage(page);

    try {
      const species = await speciesService.getSpeciesPage(page);

      setCount(speciesService.count);
      setSpecies(species ?? []);
    } catch (error: unknown) {
      setError({
        title: 'Oops, something went wrong',
        text: 'Probably a problem with network or API. Please try again later.',
        message: error instanceof Error ? error.message : String(error),
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void goToPage(1);
  }, [goToPage]);

  const closeMessage = () => {
    setError(null);
  };

  const total = Math.ceil(count / PAGE_SIZE);

  const paginationBar = !error && total > 0 && <PaginationBar current={page} total={total} goToPage={goToPage} />;

  return (
    <>
      {paginationBar}
      {error && <AlertMessage error={error} close={closeMessage} />}
      {isLoading ? (
        <Loader />
      ) : (
        <div className="columns is-multiline is-centered">
          {species.map((specie) => (
            <SpecieCard specie={specie} key={specie.id} />
          ))}
        </div>
      )}
      {!isLoading && paginationBar}
    </>
  );
};
