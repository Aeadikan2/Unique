// import { useNavigate } from 'react-router-dom';
import {  motion } from 'framer-motion'; // make sure to `npm install framer-motion`

const Header = () => {

  return (
    <motion.div
      style={styles.wrapper}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        style={styles.header}
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 200 }}
      >
        <motion.img
          src="/WhatsApp Image 2025-06-16 at 01.45.46_70e937b8.jpg"
          alt="owner"
          style={styles.image}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>

      <motion.div
        style={styles.side}
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <h1 style={styles.heading}>Hi! My name is Edikan Emmanuel</h1>
        <p style={styles.text}>
          I'm the CEO of <strong style={{ color: '#ff9de2' }}>UniqueDrinks🍹</strong>. Let’s go on a tour of my website!
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Header;

const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    // minHeight: '60vh',
    maxWidth: 1200,
    margin: '0 auto',
    color: '#000',
    gap: 40,
    flexWrap: 'wrap' as const,
  },
  header: {
    flex: 1,
    padding: 20,
    borderRadius: 10,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: '50%',
    objectFit: 'cover' as const,
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
    cursor: 'pointer',
  },
  side: {
    flex: 1,
    padding: 20,
    borderRadius: 10,
    textAlign: 'left' as const,
    color: '#000',
  },
  heading: {
    fontSize: '2.2rem',
    marginBottom: 10,
  },
  text: {
    color: '#000',
    fontSize: '1.2rem',
    lineHeight: 1.6,
    maxWidth: 500,
  },
} as const;
