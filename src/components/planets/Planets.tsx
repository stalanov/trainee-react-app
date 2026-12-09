import { useCallback, useEffect, useState } from 'react';
import { PlanetCard } from './planet-card/PlanetCard';
import { PaginationBar } from '../shared/pagination-bar/PaginationBar';
import { Loader } from '../shared/loader/Loader';
import { AlertMessage } from '../shared/alert-message/AlertMessage';
import { planetsService } from '../../App';
import type { ErrorMessage } from '../../types/error-message.interface';
import type { PlanetUi } from '../../types/planet.type';

const PAGE_SIZE = 10;

export const Planets = () => {
  const [planets, setPlanets] = useState<PlanetUi[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ErrorMessage | null>(null);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);

  const goToPage = useCallback(async (page: number) => {
    setIsLoading(true);
    setError(null);
    setPage(page);

    try {
      const planets = await planetsService.getPlanetsPage(page);

      setCount(planetsService.count);
      setPlanets(planets ?? []);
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
          {planets.map((planet) => (
            <PlanetCard planet={planet} key={planet.id} />
          ))}
        </div>
      )}
      {!isLoading && paginationBar}
    </>
  );
};
