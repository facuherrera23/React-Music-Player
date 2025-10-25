import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from '../styles/Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navContent}>
        <div className={styles.logo}>
          <h2>React Music</h2>
        </div>
        <ul className={styles.navLinks}>
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
              }
            >
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/form" 
              className={({ isActive }) => 
                isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
              }
            >
              Registro
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/player" 
              className={({ isActive }) => 
                isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
              }
            >
              Reproductor
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;