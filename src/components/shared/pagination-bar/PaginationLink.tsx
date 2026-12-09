interface PaginationLinkProps {
  current?: boolean;
  number: number;
  goToPage?: (page: number) => void;
}

export const PaginationLink = ({ current, number, goToPage }: PaginationLinkProps) => {
  const classes = 'pagination-link' + (current ? ' is-current' : '');

  const goToSpecPage = () => {
    if (!current && goToPage) {
      goToPage(number);
    }
  };

  return (
    <li className={classes} aria-label={'Goto page ' + number} onClick={goToSpecPage}>
      {number}
    </li>
  );
};
