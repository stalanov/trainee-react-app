import { useCallback, useEffect, useState } from 'react';
import { PaginationBar } from '../shared/pagination-bar/PaginationBar';
import { PersonCard } from './person-card/PersonCard';
import { Loader } from '../shared/loader/Loader';
import { AlertMessage } from '../shared/alert-message/AlertMessage';
import { peopleService } from '../../App';
import type { ErrorMessage } from '../../types/error-message.interface';
import type { PersonUi } from '../../types/person.type';

const PAGE_SIZE = 10;

export const People = () => {
  const [people, setPeople] = useState<PersonUi[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ErrorMessage | null>(null);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);

  const goToPage = useCallback(async (page: number) => {
    setIsLoading(true);
    setError(null);
    setPage(page);

    try {
      const people = await peopleService.getPeoplePage(page);

      setCount(peopleService.count);
      setPeople(people ?? []);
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
          {people.map((person) => (
            <PersonCard person={person} key={person.id} />
          ))}
        </div>
      )}

      {!isLoading && paginationBar}
    </>
  );
};
