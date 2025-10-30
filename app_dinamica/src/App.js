// Archivo: src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Importa la Navbar y los componentes de Página
import Navbar from './Components/Navbar';
import Inicio from './Paginas/Inicio';
import RegistrarSesion from './Paginas/RegistrarSesion';
import GestionarPracticario from './Paginas/GestionarPracticario';
import Historial from './Paginas/Historial';

function App() {
  return (
    <Router>
      <Navbar /> 
      
      <div style={{ padding: '20px' }}>
        <Routes>
          {/* Rutas de Navegación */}
          <Route path="/" element={<Inicio />} />
          <Route path="/registrar" element={<RegistrarSesion />} />
          <Route path="/gestionar" element={<GestionarPracticario />} />
          <Route path="/historial" element={<Historial />} />
          
          {/* Ruta de Fallback (para errores 404) */}
          <Route path="*" element={<h1>404: Página no encontrada</h1>} /> 
        </Routes>
      </div>
    </Router>
  );
}

export default App;