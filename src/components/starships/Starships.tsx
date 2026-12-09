import { useCallback, useEffect, useState } from 'react';
import { PaginationBar } from '../shared/pagination-bar/PaginationBar';
import { StarshipCard } from './starship-card/StarshipCard';
import { Loader } from '../shared/loader/Loader';
import { AlertMessage } from '../shared/alert-message/AlertMessage';
import { starshipsService } from '../../App';
import type { StarshipUi } from '../../types/starship.type';
import type { ErrorMessage } from '../../types/error-message.interface';

const PAGE_SIZE = 10;

export const Starships = () => {
  const [starships, setStarships] = useState<StarshipUi[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ErrorMessage | null>(null);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);

  const goToPage = useCallback(async (page: number) => {
    setIsLoading(true);
    setError(null);
    setPage(page);

    try {
      const starships = await starshipsService.getStarshipsPage(page);

      setCount(starshipsService.count);
      setStarships(starships);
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
          {starships.map((starship) => (
            <StarshipCard starship={starship} key={starship.id} />
          ))}
        </div>
      )}
      {!isLoading && paginationBar}
    </>
  );
};
