import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faEnvelope,
  faUser,
  faPhone,
  faMapMarkerAlt,
  faCopy,
} from '@fortawesome/free-solid-svg-icons';
import {
  faFacebookF,
  faTwitter,
  faInstagram,
} from '@fortawesome/free-brands-svg-icons';
import { library } from '@fortawesome/fontawesome-svg-core';

// Add icons to library
library.add(
  faEnvelope,
  faUser,
  faPhone,
  faMapMarkerAlt,
  faFacebookF,
  faTwitter,
  faInstagram,
  faCopy
);

const Contact = () => {
  const [copyMessage, setCopyMessage] = useState('');

  // copy text to clipboard & show message for 2 seconds
  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopyMessage(`${label} copied to clipboard!`);
      setTimeout(() => setCopyMessage(''), 2000);
    });
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.backdrop}></div>
      <div style={styles.contactCard}>
        <h1 style={styles.header}>Place your Order Now!</h1>

        <div style={styles.infoRow}>
          <FontAwesomeIcon icon="user" style={styles.icon} />
          <span style={styles.infoText}>UniqueDrinks Ltd.</span>
        </div>

        <div
          style={styles.infoRow}
          onClick={() =>
            handleCopy('contact@uniquedrinks.com', 'Email address')
          }
          title="Click to copy email"
        >
          <FontAwesomeIcon icon="envelope" style={styles.icon} />
          <a
            href="mailto:contact@uniquedrinks.com"
            style={styles.link}
            onClick={(e) => e.preventDefault()}
          >
            contact@uniquedrinks.com
          </a>
          <FontAwesomeIcon icon="copy" style={styles.copyIcon} />
        </div>

        <div
          style={styles.infoRow}
          onClick={() => handleCopy('+1234567890', 'Phone number')}
          title="Click to copy phone number"
        >
          <FontAwesomeIcon icon="phone" style={styles.icon} />
          <a
            href="tel:+1234567890"
            style={styles.link}
            onClick={(e) => e.preventDefault()}
          >
            +234 90 3838 5075
          </a>
          <FontAwesomeIcon icon="copy" style={styles.copyIcon} />
        </div>

        <div style={styles.infoRow}>
          <FontAwesomeIcon icon="map-marker-alt" style={styles.icon} />
          <span style={styles.infoText}>Under Construction</span>
        </div>

        <div style={styles.socialRow}>
          <a
            href="https://facebook.com/uniquedrinks"
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...styles.socialIcon, backgroundColor: '#3b5998' }}
            aria-label="Facebook"
          >
            <FontAwesomeIcon icon={['fab', 'facebook-f']} />
          </a>
          <a
            href="https://twitter.com/uniquedrinks"
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...styles.socialIcon, backgroundColor: '#1da1f2' }}
            aria-label="Twitter"
          >
            <FontAwesomeIcon icon={['fab', 'twitter']} />
          </a>
          <a
            href="https://instagram.com/uniquedrinks"
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...styles.socialIcon, backgroundColor: '#e1306c' }}
            aria-label="Instagram"
          >
            <FontAwesomeIcon icon={['fab', 'instagram']} />
          </a>
        </div>

        {copyMessage && <div style={styles.copyMessage}>{copyMessage}</div>}

        <p style={styles.footerNote}>
          We’re here to serve you the best drinks! Reach out anytime.
        </p>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  wrapper: {
    position: 'relative',
    minHeight: '70vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center', 
    backgroundImage:
      'url("https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backdropFilter: 'blur(12px)',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    zIndex: 0,
  },
  contactCard: {
    position: 'relative',
    zIndex: 1,
    background: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,              
    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
    backdropFilter: 'blur(15px)',
    WebkitBackdropFilter: 'blur(15px)',
    border: '1px solid rgba(255, 255, 255, 0.18)',
    padding: '40px 30px',
    maxWidth: 400,
    width: '100%',
    color: '#fff',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    textAlign: 'center',
  },
  header: {
    marginBottom: 30,
    fontSize: 32,
    fontWeight: 700,
    color: '#fff',
  },
  infoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 15,
    fontSize: 18,
    marginBottom: 20,
    justifyContent: 'center',
    cursor: 'default',
    userSelect: 'text',
  },
  icon: {
    fontSize: 22,
    color: '#000',
    flexShrink: 0,
  },
  infoText: {
    color: '#fff',
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    fontWeight: '600',
    userSelect: 'text',
  },
  copyIcon: {
    marginLeft: 8,
    fontSize: 16,
    color: '#000',
    cursor: 'pointer',
    flexShrink: 0,
  },
  socialRow: {
    marginTop: 30,
    display: 'flex',
    justifyContent: 'center',
    gap: 20,
  },
  socialIcon: {
    color: '#fff',
    width: 40,
    height: 40,
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 20,
    textDecoration: 'none',
    transition: 'transform 0.3s ease',
  },
  copyMessage: {
    marginTop: 15,
    fontSize: 14,
    color: '#ff9de2',
    fontWeight: '600',
  },
  footerNote: {
    marginTop: 30,
    fontSize: 14,
    fontStyle: 'italic',
    color: '#ddd',
  },

  // Responsive styles should be handled in external CSS or with a CSS-in-JS library that supports media queries.
};

export default Contact;
