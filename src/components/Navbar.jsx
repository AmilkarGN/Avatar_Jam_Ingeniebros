import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Box } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <motion.div
          initial={{ rotate: -180, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          <img 
            src="/img/logo.jpeg" 
            alt="Ingeniebros Logo" 
            className="navbar-logo"
            style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '50%', 
              objectFit: 'cover', 
              border: '2px solid #007934',
              boxShadow: '0 0 10px rgba(0, 121, 52, 0.5)'
            }} 
          />
        </motion.div>
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ display: 'flex', flexDirection: 'column', marginLeft: '10px' }}
        >
          <span className="brand-text" style={{ lineHeight: '1', fontSize: '1.2rem' }}>JamHack</span>
          <span style={{ fontSize: '0.75rem', color: '#f9e000', fontWeight: 'bold', letterSpacing: '1px' }}>INGENIEBROS</span>
        </motion.div>
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            <Home size={18} />
            <span>Inicio</span>
            {location.pathname === '/' && (
              <motion.div className="active-indicator" layoutId="activeNav" style={{ background: 'linear-gradient(90deg, #d52b1e, #f9e000)' }} />
            )}
          </Link>
        </li>
        <li>
          <Link to="/modelo" className={`nav-link ${location.pathname === '/modelo' ? 'active' : ''}`}>
            <Box size={18} />
            <span>Modelo 3D Abaroa</span>
            {location.pathname === '/modelo' && (
              <motion.div className="active-indicator" layoutId="activeNav" style={{ background: 'linear-gradient(90deg, #f9e000, #007934)' }} />
            )}
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
