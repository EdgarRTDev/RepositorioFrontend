// // Archivo: app_dinamica/src/pages/GestionarPracticario.js

// import React, { useState, useEffect } from 'react';

// // --- COMPONENTE DEL FORMULARIO DE EDICIÓN ---
// // (Es más limpio hacerlo un componente separado)
// function FormularioEditar({ practica, onGuardar, onCancelar }) {
  
//   // Estado local solo para el formulario de edición
//   const [formData, setFormData] = useState(practica);

//   useEffect(() => {
//     // Actualiza el formulario si la práctica seleccionada cambia
//     setFormData(practica);
//   }, [practica]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prevData => ({
//       ...prevData,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onGuardar(formData); // Llama a la función de guardar del componente principal
//   };

//   return (
//     <div style={{ padding: '20px', border: '1px solid #007bff', borderRadius: '8px', marginBottom: '30px', backgroundColor: '#f5faff' }}>
//       <h3>✏️ Editando Práctica (ID: {formData.id_practica})</h3>
//       <form onSubmit={handleSubmit}>
//         <input 
//           type="text" 
//           name="nombre_practica" 
//           placeholder="Nombre de la Práctica" 
//           value={formData.nombre_practica}
//           onChange={handleChange}
//           required
//           style={{ padding: '8px', marginRight: '10px' }}
//         />
//         <input 
//           type="text" 
//           name="materia"
//           placeholder="Materia" 
//           value={formData.materia}
//           onChange={handleChange}
//           style={{ padding: '8px', marginRight: '10px' }}
//         />
//         <input 
//           type="number" 
//           name="duracion_estimada_min"
//           placeholder="Duración (min)" 
//           value={formData.duracion_estimada_min}
//           onChange={handleChange}
//           style={{ padding: '8px', marginRight: '10px' }}
//         />
//         <textarea 
//           name="descripcion"
//           placeholder="Descripción breve..." 
//           value={formData.descripcion || ''} // Maneja nulos
//           onChange={handleChange}
//           style={{ padding: '8px', marginRight: '10px', width: '100%', boxSizing: 'border-box', marginTop: '10px' }}
//         />
        
//         {/* Botones de acción del formulario de edición */}
//         <button type="submit" style={{ padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', marginTop: '10px', cursor: 'pointer', marginRight: '10px' }}>
//           Guardar Cambios
//         </button>
//         <button type="button" onClick={onCancelar} style={{ padding: '10px 15px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', marginTop: '10px', cursor: 'pointer' }}>
//           Cancelar
//         </button>
//       </form>
//     </div>
//   );
// }


// // --- COMPONENTE PRINCIPAL DE LA PÁGINA ---
// function GestionarPracticario() {
  
//   // --- ESTADOS ---
//   const [practicas, setPracticas] = useState([]);
//   const [formDataCrear, setFormDataCrear] = useState({
//     nombre_practica: '', materia: '', descripcion: '', duracion_estimada_min: 60
//   });
//   const [loading, setLoading] = useState(true);
  
//   // *** NUEVO ESTADO: Para saber qué práctica estamos editando ***
//   const [practicaEditando, setPracticaEditando] = useState(null); // null = no estamos editando nada

//   const API_URL = 'http://localhost:3001/api/practicas';

//   // --- EFECTOS (CARGA DE DATOS) ---
//   useEffect(() => {
//     fetchPracticas();
//   }, []);

//   // Función para LEER (R)
//   const fetchPracticas = async () => {
//     setLoading(true);
//     try {
//       const response = await fetch(API_URL);
//       const data = await response.json();
//       setPracticas(data);
//     } catch (error) {
//       console.error("Error al cargar prácticas:", error);
//       alert("No se pudo conectar al backend.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // --- MANEJADORES DE EVENTOS (C, U, D) ---

//   // Manejador para el formulario de CREAR
//   const handleChangeCrear = (e) => {
//     const { name, value } = e.target;
//     setFormDataCrear(prevData => ({
//       ...prevData,
//       [name]: value
//     }));
//   };

//   // Función para CREAR (C)
//   const handleSubmitCrear = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await fetch(API_URL, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formDataCrear)
//       });
//       if (response.ok) {
//         alert('Práctica creada con éxito');
//         fetchPracticas(); // Actualizamos la tabla
//         setFormDataCrear({ nombre_practica: '', materia: '', descripcion: '', duracion_estimada_min: 60 }); // Limpiamos
//       } else {
//         alert('Error al crear la práctica');
//       }
//     } catch (error) {
//       console.error("Error al crear:", error);
//     }
//   };

//   // *** NUEVA FUNCIÓN: Para ACTUALIZAR (U) ***
//   const handleGuardarUpdate = async (formDataActualizado) => {
//     try {
//       const response = await fetch(`${API_URL}/${formDataActualizado.id_practica}`, {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formDataActualizado)
//       });
      
//       if (response.ok) {
//         alert('Práctica actualizada con éxito');
//         fetchPracticas(); // Actualizamos la tabla
//         setPracticaEditando(null); // Cerramos el formulario de edición
//       } else {
//         alert('Error al actualizar la práctica');
//       }
//     } catch (error) {
//       console.error("Error al actualizar:", error);
//     }
//   };

//   // Función para BORRAR (D)
//   const handleDelete = async (id) => {
//     if (!window.confirm(`¿Seguro que quieres eliminar la práctica ID ${id}?`)) return;
//     try {
//       const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
//       if (response.ok) {
//         alert('Práctica eliminada con éxito');
//         fetchPracticas();
//       } else {
//         alert('Error al eliminar la práctica');
//       }
//     } catch (error) {
//       console.error("Error al eliminar:", error);
//     }
//   };


//   // --- RENDERIZADO ---
//   if (loading) {
//     return <h2>Cargando catálogo de prácticas...</h2>;
//   }

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2>📝 Gestión del Practicario (Catálogo)</h2>
      
//       {/* *** RENDERIZADO CONDICIONAL ***
//           Si estamos editando (practicaEditando NO es null), muestra el formulario de Edición.
//           Si NO estamos editando, muestra el formulario de Creación.
//       */}
      
//       {practicaEditando ? (
//         // --- Formulario de ACTUALIZAR ---
//         <FormularioEditar 
//           practica={practicaEditando} 
//           onGuardar={handleGuardarUpdate}
//           onCancelar={() => setPracticaEditando(null)} // Botón para cancelar
//         />
//       ) : (
//         // --- Formulario de CREAR ---
//         <form onSubmit={handleSubmitCrear} style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
//           <h3>+ Agregar Nueva Práctica</h3>
//           <input 
//             type="text" 
//             name="nombre_practica" 
//             placeholder="Nombre de la Práctica" 
//             value={formDataCrear.nombre_practica}
//             onChange={handleChangeCrear}
//             required
//             style={{ padding: '8px', marginRight: '10px' }}
//           />
//           {/* ... (resto de los inputs del formulario de crear) ... */}
//           <input 
//             type="text" 
//             name="materia"
//             placeholder="Materia" 
//             value={formDataCrear.materia}
//             onChange={handleChangeCrear}
//             style={{ padding: '8px', marginRight: '10px' }}
//           />
//           <input 
//             type="number" 
//             name="duracion_estimada_min"
//             placeholder="Duración (min)" 
//             value={formDataCrear.duracion_estimada_min}
//             onChange={handleChangeCrear}
//             style={{ padding: '8px', marginRight: '10px' }}
//           />
//           <textarea 
//             name="descripcion"
//             placeholder="Descripción breve..." 
//             value={formDataCrear.descripcion}
//             onChange={handleChangeCrear}
//             style={{ padding: '8px', marginRight: '10px', width: '100%', boxSizing: 'border-box', marginTop: '10px' }}
//           />
//           <button type="submit" style={{ padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', marginTop: '10px', cursor: 'pointer' }}>
//             Guardar Práctica
//           </button>
//         </form>
//       )}


//       {/* --- Tabla de LEER y BORRAR --- */}
//       <h3>Catálogo Existente</h3>
//       <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
//         <thead>
//           <tr style={{ backgroundColor: '#f2f2f2' }}>
//             {/* ... (encabezados de la tabla) ... */}
//             <th style={{ border: '1px solid #ddd', padding: '10px', textAlign: 'left' }}>ID</th>
//             <th style={{ border: '1px solid #ddd', padding: '10px', textAlign: 'left' }}>Nombre Práctica</th>
//             <th style={{ border: '1px solid #ddd', padding: '10px', textAlign: 'left' }}>Materia</th>
//             <th style={{ border: '1px solid #ddd', padding: '10px', textAlign: 'left' }}>Acciones</th>
//           </tr>
//         </thead>
//         <tbody>
//           {practicas.map(practica => (
//             <tr key={practica.id_practica}>
//               {/* ... (datos de la tabla) ... */}
//               <td style={{ border: '1px solid #ddd', padding: '10px' }}>{practica.id_practica}</td>
//               <td style={{ border: '1px solid #ddd', padding: '10px' }}>{practica.nombre_practica}</td>
//               <td style={{ border: '1px solid #ddd', padding: '10px' }}>{practica.materia}</td>
//               <td style={{ border: '1px solid #ddd', padding: '10px' }}>
//                 {/* *** NUEVO BOTÓN "EDITAR" *** Al hacer clic, llama a setPracticaEditando y le pasa
//                     toda la información de la práctica de esa fila.
//                 */}
//                 <button 
//                   onClick={() => setPracticaEditando(practica)}
//                   style={{ backgroundColor: '#ffc107', color: 'black', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' }}
//                 >
//                   Editar
//                 </button>
                
//                 <button 
//                   onClick={() => handleDelete(practica.id_practica)} 
//                   style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
//                 >
//                   Eliminar
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default GestionarPracticario;