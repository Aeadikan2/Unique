import React, { useState } from 'react';
import Header from './Header'; // ✅ Import the Header component

const Main = () => {
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPage = 4;

  const handleNext = () => {
    if (startIndex + itemsPerPage < drinks.length) {
      setStartIndex(startIndex + 1);
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  const visibleDrinks = drinks.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div style={styles.page}>

      {/* ✅ Display the Header component at the top */}
      <Header />

      {/* Intro Section */}
      <div style={styles.wrapper}>
        <h1 style={styles.header}>Welcome to UniqueDrinks🍹</h1>
        <p style={styles.text}>Explore our unique collection of drinks and find your favorite!</p>
        <p style={styles.text}>We offer a wide range of beverages, from classic favorites to exotic new flavors.</p>
      </div>

      {/* Carousel Section */}
      <div style={styles.carousel}>
        <button onClick={handlePrev} disabled={startIndex === 0} style={styles.button}>⬅️</button>

        <div style={styles.gallery}>
          {visibleDrinks.map((drink, index) => (
            <div key={index} style={styles.card}>
              <img src={drink.src} alt={drink.name} style={styles.image} />
              <p style={styles.caption}>{drink.name}</p>
            </div>
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={startIndex + itemsPerPage >= drinks.length}
          style={styles.button}
        >
          ➡️
        </button>
      </div>
    </div>
  );
};

export default Main;

// Drinks Array
const drinks = [
  { name: "Berry Smoothie", src: "https://plus.unsplash.com/premium_photo-1663089587926-ff5a03d17b48?w=500&auto=format&fit=crop&q=60" },
  { name: "Tropical Mix", src: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=500&auto=format&fit=crop&q=60" },
  { name: "Lime & Mint", src: "https://plus.unsplash.com/premium_photo-1675011652821-7588c110c86d?w=500&auto=format&fit=crop&q=60" },
  { name: "Citrus Delight", src: "https://images.unsplash.com/photo-1654084767590-a38c7f0f5bd3?w=500&auto=format&fit=crop&q=60" },
  { name: "Peach Paradise", src: "https://images.unsplash.com/photo-1653542773369-51cce8d08250?w=500&auto=format&fit=crop&q=60" },
  { name: "Mango Splash", src: "https://plus.unsplash.com/premium_photo-1681826698463-7653724a5214?w=500&auto=format&fit=crop&q=60" },
  { name: "Coconut Twist", src: "https://images.unsplash.com/photo-1604298331663-de303fbc7059?w=500&auto=format&fit=crop&q=60" },
  { name: "Berry Blast", src: "https://images.unsplash.com/photo-1600718374662-0483d2b9da44?w=500&auto=format&fit=crop&q=60" },
];

// Styles
const styles: {
  page: React.CSSProperties;
  wrapper: React.CSSProperties;
  header: React.CSSProperties;
  text: React.CSSProperties;
  gallery: React.CSSProperties;
  card: React.CSSProperties;
  image: React.CSSProperties;
  caption: React.CSSProperties;
  carousel: React.CSSProperties;
  button: React.CSSProperties;
} = {
  page: {
    fontFamily: 'Arial, sans-serif',
    minHeight: '50vh',
  },
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  header: {
    color: '#000',
    textAlign: 'center',
    marginBottom: 20,
  },
  text: {
    color: '#000',
    fontSize: '18px',
    textAlign: 'center',
    maxWidth: 600,
  },
  carousel: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    flexWrap: 'nowrap',
  },
  gallery: {
    display: 'flex',
    gap: 30,
    overflow: 'hidden',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: 200,
  },
  image: {
    width: '100%',
    borderRadius: 10,
    objectFit: 'cover',
  },
  caption: {
    marginTop: 10,
    color: '#fff',
    fontWeight: 'bold',
  },
  button: {
    padding: '10px 15px',
    fontSize: '20px',
    backgroundColor: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    height: 50,
  },
};

