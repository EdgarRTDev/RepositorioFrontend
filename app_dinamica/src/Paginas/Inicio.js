// Archivo: app_dinamica/src/pages/Inicio.js (CORRECTO)

import React, { useState, useEffect } from 'react';

// --- Estilos para las tarjetas del Dashboard ---
const cardStyle = {
  backgroundColor: '#f8f9fa',
  border: '1px solid #ddd',
  borderRadius: '8px',
  padding: '20px',
  textAlign: 'center',
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
};

const cardContainerStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', // Hace que sea responsive
  gap: '20px',
  marginTop: '20px'
};
// --- Fin de Estilos ---


function Inicio() {
  
  // Estado para guardar las estadísticas
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // useEffect para llamar a la API de estadísticas al cargar
  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Llama al endpoint del Backend
        const response = await fetch('http://localhost:3001/api/stats/kpis');
        if (!response.ok) {
          throw new Error('Error al cargar estadísticas del backend');
        }
        const data = await response.json();
        setStats(data); // Guarda los datos recibidos
      } catch (error) {
        console.error("Error fetching stats:", error);
        // Podrías poner un estado de error aquí si quieres
      } finally {
        setLoading(false); // Deja de cargar
      }
    };
    
    fetchStats();
  }, []); // El array vacío [] asegura que solo se ejecute 1 vez

  // --- Renderizado ---
  if (loading) {
    return <h2>Cargando Dashboard... ⏳</h2>;
  }

  // Si hubo un error al cargar, muestra un mensaje
  if (!stats) { 
    return <h2>❌ No se pudieron cargar las estadísticas. Verifica que el backend esté corriendo.</h2>;
  }

  // Si todo está bien, muestra las tarjetas
  return (
    <div style={{ padding: '20px' }}>
      <h2>📊 Practicarios</h2>
      <p>Bienvenido. Aquí tienes los practicarios disponibles.</p>

      <div style={cardContainerStyle}>
        
        {/* Tarjeta 1: Total de Sesiones */}
        <div style={cardStyle}>
          <h3>Total de Bitácoras</h3>
          <p style={{ fontSize: '2.5em', fontWeight: 'bold', margin: '10px 0', color: '#007bff' }}>
            {stats.total_sesiones}
          </p>
          <span>Registros en el historial</span>
        </div>

        {/* Tarjeta 2: Prácticas en Catálogo */}
        <div style={cardStyle}>
          <h3>Prácticas en Catálogo</h3>
          <p style={{ fontSize: '2.5em', fontWeight: 'bold', margin: '10px 0', color: '#17a2b8' }}>
            {stats.total_practicas_catalogo}
          </p>
          <span>Plantillas de prácticas disponibles</span>
        </div>

        {/* Tarjeta 3: Práctica Más Usada */}
        <div style={cardStyle}>
          <h3>Práctica Más Usada</h3>
          <p style={{ fontSize: '1.5em', fontWeight: 'bold', margin: '10px 0', color: '#28a745', minHeight: '50px' }}>
            {stats.top_practica?.nombre_actividad || 'N/A'}
          </p>
          <span>(Usada {stats.top_practica?.usos || 0} veces)</span>
        </div>

        {/* Tarjeta 4: Última Actividad */}
        <div style={cardStyle}>
          <h3>Última Sesión Registrada</h3>
          <p style={{ fontSize: '1.5em', fontWeight: 'bold', margin: '10px 0', color: '#6c757d' }}>
            {stats.ultima_sesion?.nombre_docente || 'N/A'}
          </p>
          <span>
            (El {stats.ultima_sesion?.fecha_sesion ? 
                 new Date(stats.ultima_sesion.fecha_sesion).toLocaleDateString() 
                 : 'N/A'})
          </span>
        </div>
        
      </div>
    </div>
  );
}

export default Inicio;