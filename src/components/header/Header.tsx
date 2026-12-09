import { useState } from 'react';
import { Link } from 'react-router';
import { NavItem } from './nav-item/NavItem';
import banner from '../../assets/banner.png';
import './Header.css';

interface HeaderProps {
  categories: string[];
}

export const Header = ({ categories }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">
          <img src={banner} alt="banner" width="280" />
        </Link>

        <button
          type="button"
          className={`navbar-burger burger ${isMenuOpen ? 'is-active' : ''}`}
          aria-label="menu"
          aria-expanded={isMenuOpen}
          aria-controls="navbarMain"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
      </div>

      <div id="navbarMain" className={`navbar-menu ${isMenuOpen ? 'is-active' : ''}`}>
        <div className="navbar-start">
          {categories.map((category) => (
            <NavItem key={category} value={category} />
          ))}
        </div>
      </div>
    </nav>
  );
};
