import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Navbar from './components/Navbar'
import Main from './components/Main'
import Contact from './pages/Contact'
import Menu from './pages/Menu' // <-- Import the Menu page

const App = () => {
  return (
    <Router>
      <div style={styles.wrapper}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/header" element={<Header />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        {/* Footer will always show */}
        <footer style={styles.footer}>
          <p>© 2025 UniqueDrinks. All rights reserved.</p>
          <p>Made with ❤️ by Edikan Emmanuel</p>
          <p>CEO, UniqueDrinks🍹</p>
        </footer>
      </div>
    </Router>
  )
}

export default App

const styles = {
  wrapper: {
    minHeight: '100vh',
    backgroundImage:
      'url("https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    flexDirection: 'column' as const,
  },
  footer: {
    textAlign: 'center' as const,
    padding: '20px',
    backgroundColor: '#000',
    color: '#fff',
    marginTop: 'auto',
  },
}
