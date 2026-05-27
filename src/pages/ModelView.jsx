import { motion } from 'framer-motion';
import { Bot, Loader2 } from 'lucide-react';
import { useState } from 'react';

const ModelView = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [modelReady, setModelReady] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setModelReady(false);
    // Simular tiempo de carga
    setTimeout(() => {
      setIsGenerating(false);
      setModelReady(true);
    }, 2500);
  };

  return (
    <motion.div 
      className="model-view-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <div className="model-header">
        <h1>Visualizador del Modelo 3D: Eduardo Abaroa</h1>
        <p>Interactúa con nuestro modelo de IA del héroe del Topáter en esta vista dedicada.</p>
      </div>

      <div className="model-workspace">
        <div className="model-controls panel">
          <h3>Parámetros</h3>
          <div className="control-group">
            <label>Tipo de Generación</label>
            <select className="input-field">
              <option>Alta resolución (HD)</option>
              <option>Rápida (Borrador)</option>
              <option>Balanceada</option>
            </select>
          </div>
          <div className="control-group">
            <label>Descripción (Prompt)</label>
            <textarea 
              className="input-field" 
              rows="4" 
              placeholder="Describe lo que quieres generar..."
              defaultValue="Modelo 3D detallado de Eduardo Abaroa, héroe boliviano, con su vestimenta histórica de la Guerra del Pacífico..."
            ></textarea>
          </div>
          <button 
            className="btn btn-primary generate-btn"
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="spinner" size={18} />
                Generando...
              </>
            ) : (
              <>
                <Bot size={18} />
                Generar Modelo
              </>
            )}
          </button>
        </div>

        <div className="model-viewer panel">
          {isGenerating ? (
            <div className="loading-state">
              <div className="scanning-line"></div>
              <Loader2 className="spinner large" size={48} />
              <p>Procesando datos y renderizando...</p>
            </div>
          ) : modelReady ? (
            <motion.div 
              className="success-state"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mock-3d-model">
                {/* Visual placeholder for a 3D model */}
                <div className="cube">
                  <div className="face front"></div>
                  <div className="face back"></div>
                  <div className="face right"></div>
                  <div className="face left"></div>
                  <div className="face top"></div>
                  <div className="face bottom"></div>
                </div>
              </div>
              <p className="model-status">Modelo generado con éxito.</p>
            </motion.div>
          ) : (
            <div className="empty-state">
              <Bot size={64} className="empty-icon" />
              <h3>Área de Visualización</h3>
              <p>El modelo aparecerá aquí una vez generado.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ModelView;
