import { motion } from 'framer-motion';
import { ArrowRight, Trophy, Code, Map, Sparkles, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const pulseAnimation = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { 
    scale: 1, 
    opacity: 1,
    transition: {
      duration: 1.5,
      repeat: Infinity,
      repeatType: "reverse"
    }
  }
};

const floatAnimation = {
  y: ["-10px", "10px", "-10px"],
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <motion.div 
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn} className="badge" style={{ borderColor: 'rgba(213, 43, 30, 0.4)', color: '#f9e000' }}>
            <Trophy size={16} className="badge-icon" />
            <span>JamHack 2026 - Temática Boliviana</span>
          </motion.div>
          <motion.h1 variants={fadeIn} className="hero-title">
            Revive la historia con <span className="text-gradient" style={{ background: 'linear-gradient(135deg, #d52b1e, #f9e000, #007934)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Eduardo Abaroa</span> en 3D
          </motion.h1>
          <motion.p variants={fadeIn} className="hero-description">
            El equipo <strong style={{ color: '#fff' }}>Ingeniebros</strong> presenta su innovador modelo generado por Inteligencia Artificial. Explora de forma interactiva la figura del máximo héroe civil boliviano de la Guerra del Pacífico.
          </motion.p>
          <motion.div variants={fadeIn} className="hero-actions">
            <Link to="/modelo" className="btn btn-primary" style={{ background: 'linear-gradient(135deg, #007934, #125e2e)' }}>
              Ver Modelo 3D
              <ArrowRight size={18} />
            </Link>
            <a href="#historia" className="btn btn-secondary">Conocer la historia</a>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="hero-graphic"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.div animate={floatAnimation} className="abstract-shape shape-1" style={{ background: 'linear-gradient(135deg, #d52b1e, transparent)' }}></motion.div>
          <motion.div animate={floatAnimation} className="abstract-shape shape-2" style={{ background: 'linear-gradient(135deg, #f9e000, transparent)', animationDelay: '1s' }}></motion.div>
          <motion.div animate={floatAnimation} className="abstract-shape shape-3" style={{ background: 'linear-gradient(135deg, #007934, transparent)', animationDelay: '2s' }}></motion.div>
          
          <motion.div 
            className="glass-card main-hero-card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            style={{ border: '1px solid rgba(249, 224, 0, 0.2)' }}
          >
            <motion.div variants={pulseAnimation} initial="hidden" animate="visible">
              <Sparkles size={48} color="#f9e000" className="card-icon" />
            </motion.div>
            <h3>Héroe del Topáter</h3>
            <p>"¿Rendirme yo? ¡Que se rinda su abuela, carajo!"</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="historia" className="features-section">
        <motion.div 
          className="features-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
        >
          <h2>El Proyecto de los Ingeniebros</h2>
          <p>Combinamos historia y tecnología en la JamHack para rendir homenaje a nuestras raíces.</p>
        </motion.div>

        <motion.div 
          className="features-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <FeatureCard 
            icon={<Map color="#d52b1e" />}
            title="Temática Boliviana"
            description="Una experiencia interactiva diseñada para resaltar la rica historia y valor cultural de Bolivia."
          />
          <FeatureCard 
            icon={<Code color="#f9e000" />}
            title="Tecnología IA"
            description="Modelado tridimensional generado a partir de inteligencia artificial de última generación."
          />
          <FeatureCard 
            icon={<ImageIcon color="#007934" />}
            title="Detalle Histórico"
            description="Reconstrucción minuciosa de Eduardo Abaroa para acercar la historia a las nuevas generaciones."
          />
        </motion.div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <motion.div 
    className="feature-card"
    variants={fadeIn}
    whileHover={{ y: -15, scale: 1.03, transition: { duration: 0.3 } }}
    style={{ borderTop: '2px solid rgba(255, 255, 255, 0.05)' }}
  >
    <div className="feature-icon-wrapper" style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
      {icon}
    </div>
    <h3>{title}</h3>
    <p>{description}</p>
  </motion.div>
);

export default Home;
