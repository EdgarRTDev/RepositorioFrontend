// Archivo: src/components/Navbar.js (Limpio)

import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // Importa el CSS específico

function Navbar() {
  return (
    <nav className="navbar"> {/* Usa className */}
      <Link to="/" className="navbar-logo">
        Registro de Practicario
      </Link>

      <ul className="navbar-menu">
        {/* <li className="navbar-item">
          <Link to="/" className="navbar-link">Inicio</Link>
        </li> */}
        <li className="navbar-item">
          <Link to="/historial" className="navbar-link">Historial</Link>
        </li>
        <li className="navbar-item">
          <Link to="/registrar" className="navbar-link">Registrar Practicario</Link>
        </li>
        {/* <li className="navbar-item">
          <Link to="/gestionar" className="navbar-link">Gestionar Practicario</Link>
        </li> */}
        
      </ul>
      
      {/* Botón de Salir (necesitará lógica onClick más adelante) */}
      
    </nav>
  );
}

export default Navbar;