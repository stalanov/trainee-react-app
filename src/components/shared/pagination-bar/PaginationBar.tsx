import { PaginationLink } from './PaginationLink';
import { PaginationEllipsis } from './PaginationEllipsis';
import './PaginationBar.css';

interface PaginationBarProps {
  current: number;
  total: number;
  goToPage: (page: number) => void;
}

export const PaginationBar = ({ current, total, goToPage }: PaginationBarProps) => {
  const isFirstPageCurrent = current === 1;
  const isLastPageCurrent = current === total;

  const previousPage = current - 1;
  const nextPage = current + 1;

  const paginationList = [
    <PaginationLink number={1} current={isFirstPageCurrent} key="1" goToPage={goToPage} />,
    ...(previousPage >= 3 ? [<PaginationEllipsis key="2" />] : []),
    ...(previousPage >= 2 ? [<PaginationLink number={previousPage} key="3" goToPage={goToPage} />] : []),
    ...(!isFirstPageCurrent && !isLastPageCurrent ? [<PaginationLink number={current} current key="4" />] : []),
    ...(nextPage <= total - 1 ? [<PaginationLink number={nextPage} key="5" goToPage={goToPage} />] : []),
    ...(nextPage <= total - 2 ? [<PaginationEllipsis key="6" />] : []),
    ...(total > 1 ? [<PaginationLink number={total} current={isLastPageCurrent} key="7" goToPage={goToPage} />] : []),
  ];

  return (
    <div className="columns is-centered pagination-bar">
      <nav className="pagination is-centered" role="navigation" aria-label="pagination">
        <button
          type="button"
          className="pagination-previous"
          disabled={isFirstPageCurrent}
          onClick={() => goToPage(previousPage)}
        >
          Previous
        </button>

        <button
          type="button"
          className="pagination-next"
          disabled={isLastPageCurrent}
          onClick={() => goToPage(nextPage)}
        >
          Next page
        </button>

        <ul className="pagination-list">{paginationList}</ul>
      </nav>
    </div>
  );
};
