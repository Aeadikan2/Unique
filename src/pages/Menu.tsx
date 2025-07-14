import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

const Menu = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)

  const drinks = [
    { name: 'Berry Smoothie', price: '$5.99', img: "https://plus.unsplash.com/premium_photo-1663089587926-ff5a03d17b48?w=500&auto=format&fit=crop&q=60" },
    { name: 'Tropical Mix', price: '$6.49', img: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=500&auto=format&fit=crop&q=60' },
    { name: 'Lime & Mint', price: '$4.99', img: "https://plus.unsplash.com/premium_photo-1675011652821-7588c110c86d?w=500&auto=format&fit=crop&q=60" },
    { name: 'Citrus Delight', price: '$5.49', img: 'https://images.unsplash.com/photo-1654084767590-a38c7f0f5bd3?w=500&auto=format&fit=crop&q=60' },
    { name: 'Mango Shake', price: '$6.99', img: 'https://images.unsplash.com/photo-1625668032148-44fa254764e7?w=500&auto=format&fit=crop&q=60' },
    { name: 'Chocolate Frappe', price: '$7.50', img: 'https://images.unsplash.com/photo-1603385183106-82f5b84dbf03?w=500&auto=format&fit=crop&q=60' },
    { name: 'Strawberry Fizz', price: '$5.79', img: 'https://images.unsplash.com/photo-1593095333947-b8ff646c40ee?w=500&auto=format&fit=crop&q=60' },
    { name: 'Blueberry Blast', price: '$6.25', img: "https://images.unsplash.com/photo-1600718374662-0483d2b9da44?w=500&auto=format&fit=crop&q=60" },
    { name: 'Passion Fruit Juice', price: '$4.50', img: 'https://images.unsplash.com/photo-1591117163405-49aecc554c73?w=500&auto=format&fit=crop&q=60' },
    { name: 'Orange Zest', price: '$3.99', img: 'https://images.unsplash.com/photo-1607900247228-536b09d8c66e?w=500&auto=format&fit=crop&q=60' },
    { name: 'Pineapple Cooler', price: '$5.10', img: 'https://images.unsplash.com/photo-1570477014082-19c2a32c2c99?w=500&auto=format&fit=crop&q=60' },
    { name: 'Avocado Smoothie', price: '$6.80', img: 'https://images.unsplash.com/photo-1572441711255-9881577c1222?w=500&auto=format&fit=crop&q=60' },
    { name: 'Iced Latte', price: '$3.89', img: 'https://images.unsplash.com/photo-1586711399596-869f1cb539bc?w=500&auto=format&fit=crop&q=60' },
    { name: 'Matcha Tea', price: '$4.75', img: 'https://images.unsplash.com/photo-1575936123452-b67c3203c357?w=500&auto=format&fit=crop&q=60' },
    { name: 'Honey Lemonade', price: '$3.50', img: 'https://images.unsplash.com/photo-1609342779812-6e1cbf5e3068?w=500&auto=format&fit=crop&q=60' },
    { name: 'Watermelon Slush', price: '$4.89', img: 'https://images.unsplash.com/photo-1620917667267-0c8c89f4b6e0?w=500&auto=format&fit=crop&q=60' },
  ]

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.header}>Our Drinks Menu 🍸</h1>

      {loading ? (
        <div style={styles.loader}>Loading drinks...</div>
      ) : (
        <div style={styles.grid}>
          {drinks.map((drink, index) => (
            <div key={index} style={styles.card} className="card">
              <img src={drink.img} alt={drink.name} style={styles.image} />
              <div style={styles.info}>
                <span>{drink.name}</span>
                <span style={styles.price}>{drink.price}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <button style={styles.backButton} onClick={() => navigate('/')}>
        ← Back to Home
      </button>

      {/* Internal Styles for hover effects */}
      <style>{`
        .card {
          opacity: 0;
          animation: fadeInUp 0.6s ease forwards;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .card:hover {
          transform: scale(1.05);
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 900px) {
          .card { flex: 1 1 calc(50% - 20px); }
        }
        @media (max-width: 600px) {
          .card { flex: 1 1 100%; }
        }
      `}</style>
    </div>
  )
}

export default Menu

// Styles
const styles = {
  wrapper: {
    padding: 40,
    backgroundColor: 'rgba(0,0,0,0.8)',
    borderRadius: 12,
    maxWidth: 1200,
    margin: '40px auto',
    textAlign: 'center' as const,
    color: '#fff',
  },
  header: {
    fontSize: 32,
    marginBottom: 20,
    color: '#ff9de2',
  },
  loader: {
    color: '#ff9de2',
    fontSize: 24,
    padding: 40,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 20,
    marginBottom: 30,
  },
  card: {
    background: '#222',
    padding: 10,
    borderRadius: 8,
    cursor: 'pointer',
  },
  image: {
    width: '100%',
    height: 160,
    borderRadius: 8,
    objectFit: 'cover' as const,
    marginBottom: 8,
  },
  info: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 4px',
    fontSize: 16,
  },
  price: {
    color: '#ff9de2',
    fontWeight: 'bold',
  },
  backButton: {
    padding: '10px 20px',
    border: 'none',
    borderRadius: 8,
    backgroundColor: '#ff9de2',
    color: '#000',
    cursor: 'pointer',
    fontWeight: 600,
    transition: 'background 0.3s ease',
    marginTop: 20,
  },
} as const
