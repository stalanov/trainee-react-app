import { Link } from 'react-router';
import './NavItem.css';

interface NavItemProps {
  value: string;
}

export const NavItem = ({ value }: NavItemProps) => {
  const label = value.charAt(0).toUpperCase() + value.slice(1);

  return (
    <Link to={`/${value}`} className="navbar-item">
      {label}
    </Link>
  );
};
