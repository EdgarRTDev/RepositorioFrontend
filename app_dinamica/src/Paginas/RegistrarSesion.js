// Archivo: src/pages/RegistrarSesion.js (ADAPTADO)
import React, { useState } from 'react';
import './RegistrarSesion.css'; // <--- ¡IMPORTANTE! Importamos el CSS

const API_URL = 'https://repositoriobackend-pimx.onrender.com/api/sesiones';
function RegistrarSesion() {
    // Estado inicial con los 14 campos solicitados
    const [formData, setFormData] = useState({
        fecha: '',
        docente: '',
        modulo: '',
        submodulo: '',
        nombreActividad: '',
        numeroPractica: '',
        grupo: '',
        laboratorio: '',
        materiales: '', // Materiales usados (gastos)
        descripcion: '', // Descripción de la ejecución
        objetivo: '', // Cumplimiento de objetivo
        valor: 0.0, // Valor / Ponderación
        competencia: '',
    });

    // Función genérica para manejar los cambios en cualquier campo
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => { // ¡Hacemos la función ASÍNCRONA!
        e.preventDefault();
        console.log('Intentando enviar datos al Backend:', formData);

        try {
            // (RECUERDA: Esta URL deberá cambiar cuando subas el backend a Render)
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData), // Convierte el objeto JavaScript a JSON
            });

            if (response.ok) {
                // El servidor respondió con éxito (código 201 Created)
                alert('✅ Practicario registrado con éxito en la Base de Datos.');
                
                // Opcional: limpiar los campos del formulario
                setFormData({
                    fecha: '', docente: '', modulo: '', submodulo: '',
                    nombreActividad: '', numeroPractica: '', grupo: '',
                    laboratorio: '', materiales: '', descripcion: '',
                    objetivo: '', valor: 0.0, competencia: ''
                });
            } else {
                // Error enviado por tu Backend (ej. problema de SQL)
                const errorData = await response.json();
                alert(`❌ Error al guardar: ${errorData.message}`);
            }
        } catch (error) {
            // Error de red (el Backend no está corriendo o hay un problema de CORS)
            console.error('Error de conexión con el servidor:', error);
            alert('❌ Error: No se pudo conectar con el servidor Backend (http://localhost:3001).');
        }
    };
    

    return (
        <div className="registro-card">
            <h2>📝 Registro de Practicarios</h2>
            <p>Complete todos los campos de el formato para asegurar el control.</p>

            <form onSubmit={handleSubmit}>
                
                {/* FILA 1: Docente, Fecha, Laboratorio */}
                <div className="fila-form">
                    <div className="campo-form">
                        <label htmlFor="docente" className="label-form">Nombre del Docente:</label>
                        <input type="text" name="docente" value={formData.docente} onChange={handleChange} required className="input-form" />
                    </div>
                    <div className="campo-form">
                        <label htmlFor="fecha" className="label-form">Fecha de Sesión (aproximada):</label>
                        <input type="date" name="fecha" value={formData.fecha} onChange={handleChange} required className="input-form" />
                    </div>
                    <div className="campo-form">
                        <label htmlFor="laboratorio" className="label-form">Laboratorio:</label>
                        <input type="text" name="laboratorio" value={formData.laboratorio} onChange={handleChange} required className="input-form" />
                    </div>
                </div>

                {/* FILA 2: Módulo, Submódulo, Grupo */}
                <div className="fila-form">
                    <div className="campo-form">
                        <label htmlFor="modulo" className="label-form">Módulo:</label>
                        <input type="text" name="modulo" value={formData.modulo} onChange={handleChange} required className="input-form" />
                    </div>
                    <div className="campo-form">
                        <label htmlFor="submodulo" className="label-form">Submódulo:</label>
                        <input type="text" name="submodulo" value={formData.submodulo} onChange={handleChange} required className="input-form" />
                    </div>
                    <div className="campo-form">
                        <label htmlFor="grupo" className="label-form">Grupo:</label>
                        <input type="text" name="grupo" value={formData.grupo} onChange={handleChange} required className="input-form" />
                    </div>
                </div>

                {/* FILA 3: Nombre, Número y Valor de la Práctica */}
                <div className="fila-form">
                    <div className="campo-form-col-2"> {/* Ancho 2 */}
                        <label htmlFor="nombreActividad" className="label-form">Nombre de la Práctica:</label>
                        <input type="text" name="nombreActividad" value={formData.nombreActividad} onChange={handleChange} required className="input-form" />
                    </div>
                    <div className="campo-form-col-1"> {/* Ancho 1 */}
                        <label htmlFor="numeroPractica" className="label-form">Número Práctica:</label>
                        <input type="number" name="numeroPractica" value={formData.numeroPractica} onChange={handleChange} required className="input-form" />
                    </div>
                    <div className="campo-form-col-1"> {/* Ancho 1 */}
                        <label htmlFor="valor" className="label-form">Valor:</label>
                        <input type="number" name="valor" value={formData.valor} onChange={handleChange} step="0.1" required className="input-form" />
                    </div>
                </div>

                {/* ÁREAS DE TEXTO LARGO */}
                <div className="campo-form-full">
                    <label htmlFor="materiales" className="label-form">Materiales necesarios:</label>
                    <textarea name="materiales" value={formData.materiales} onChange={handleChange} required className="textarea-form" />
                </div>

                <div className="campo-form-full">
                    <label htmlFor="descripcion" className="label-form">Descripción de la Ejecución:</label>
                    <textarea name="descripcion" value={formData.descripcion} onChange={handleChange} required className="textarea-form textarea-grande" />
                </div>

                {/* OBJETIVO Y COMPETENCIA */}
                <div className="campo-form-full">
                    <label htmlFor="objetivo" className="label-form">Objetivo:</label>
                    <textarea name="objetivo" value={formData.objetivo} onChange={handleChange} required className="textarea-form" />
                </div>
                
                <div className="campo-form-full">
                    <label htmlFor="competencia" className="label-form">Competencia Profesional Desarrollada:</label>
                    <textarea name="competencia" value={formData.competencia} onChange={handleChange} required className="textarea-form" />
                </div>

                {/* Botón de Enviar */}
                <button 
                    type="submit" 
                    className="btn btn-submit-registro"
                >
                    Registar practica
                </button>
            </form>
        </div>
    );
}

export default RegistrarSesion;