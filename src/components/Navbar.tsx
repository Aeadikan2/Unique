import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false); // for mobile toggle

  return (
    <nav style={styles.navbar}>
      {/* Logo/Brand */}
      <div style={styles.brand} onClick={() => navigate('/')}>
        UniqueDrinks🍹
      </div>

      {/* Toggle Button for mobile */}
      <button
        style={styles.toggleButton}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle Menu"
      >
        ☰
      </button>

      {/* Links */}
      <div style={{ ...styles.links, ...(isMenuOpen ? styles.linksOpen : {}) }}>
        <span style={styles.link} onClick={() => navigate('/')}>Home</span>
        <span style={styles.link} onClick={() => navigate('/menu')}>Menu</span>
        <span style={styles.link} onClick={() => navigate('/contact')}>Contact</span>
        {/* add more links as needed */}
      </div>
    </nav>
  );
};

export default Navbar;

const styles: {
  navbar: React.CSSProperties;
  brand: React.CSSProperties;
  links: React.CSSProperties;
  link: React.CSSProperties;
  toggleButton: React.CSSProperties;
  linksOpen: React.CSSProperties;
} = {
  navbar: {
    backgroundColor: '#222',
    padding: '10px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative',
  },
  brand: {
    color: '#ff9de2',
    cursor: 'pointer',
    fontSize: '1.5rem',
    fontWeight: 'bold',
  },
  toggleButton: {
    background: 'none',
    border: 'none',
    color: '#ff9de2',
    fontSize: '1.5rem',
    cursor: 'pointer',
    display: 'none',
  },
  links: {
    display: 'flex',
    gap: '20px',
  },
  link: {
    color: '#fff',
    cursor: 'pointer',
    padding: '8px 12px',
    borderRadius: '8px',
    transition: 'background 0.3s',
  },
  linksOpen: {
    flexDirection: 'column',
    position: 'absolute',
    top: '60px',
    right: 0,
    backgroundColor: '#222',
    padding: '10px',
    width: '100%',
  },
};

// Small screen styles
const mediaQuery = '@media (max-width: 768px)';

function addMediaQueryStyle<T extends React.CSSProperties>(
  style: T,
  query: string,
  value: React.CSSProperties
): T & { [key: string]: React.CSSProperties } {
  return { ...style, [query]: value };
}

styles.toggleButton = addMediaQueryStyle(styles.toggleButton, mediaQuery, { display: 'block' });
styles.links = addMediaQueryStyle(styles.links, mediaQuery, { display: 'none', flexDirection: 'column' });
styles.linksOpen = addMediaQueryStyle(styles.linksOpen, mediaQuery, { display: 'flex' });
