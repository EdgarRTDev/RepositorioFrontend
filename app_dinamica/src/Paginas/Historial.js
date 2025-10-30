// Archivo: app_dinamica/src/pages/Historial.js (ADAPTADO)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Historial.css'; // <--- ¡IMPORTANTE! Importamos el CSS

// --- Componente FormularioEditarSesion (Adaptado) ---
function FormularioEditarSesion({ sesion, onGuardar, onCancelar }) {
    const [formData, setFormData] = useState(sesion);

    useEffect(() => {
        const fechaFormateada = new Date(sesion.fecha_sesion).toISOString().split('T')[0];
        setFormData({ ...sesion, fecha_sesion: fechaFormateada });
    }, [sesion]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const datosActualizados = {
            ...formData,
            fecha: formData.fecha_sesion,
            valor: formData.valor_ponderacion,
            grupo: formData.grupo_atendido,
            materiales: formData.materiales_usados,
            descripcion: formData.descripcion_ejecucion,
            objetivo: formData.objetivo_cumplido,
            competencia: formData.competencia_profesional,
            docente: formData.nombre_docente,
            nombreActividad: formData.nombre_actividad,
            numeroPractica: formData.numero_practica
        };
        onGuardar(datosActualizados);
    };

    return (
        <div className="formulario-edicion-card">
            <h2>✏️ Editando Bitácora (ID: {formData.id_bitacora})</h2>
            <form onSubmit={handleSubmit}>
                {/* FILA 1: Docente, Fecha, Laboratorio */}
                <div className="fila-form">
                    <div className="campo-form">
                        <label htmlFor="nombre_docente" className="label-form">Nombre del Docente:</label>
                        <input type="text" name="nombre_docente" value={formData.nombre_docente || ''} onChange={handleChange} required className="input-form" />
                    </div>
                    <div className="campo-form">
                        <label htmlFor="fecha_sesion" className="label-form">Fecha de Sesión:</label>
                        <input type="date" name="fecha_sesion" value={formData.fecha_sesion || ''} onChange={handleChange} required className="input-form" />
                    </div>
                    <div className="campo-form">
                        <label htmlFor="laboratorio" className="label-form">Laboratorio Utilizado:</label>
                        <input type="text" name="laboratorio" value={formData.laboratorio || ''} onChange={handleChange} required className="input-form" />
                    </div>
                </div>

                {/* FILA 2: Módulo, Submódulo, Grupo */}
                <div className="fila-form">
                    <div className="campo-form">
                        <label htmlFor="modulo" className="label-form">Módulo:</label>
                        <input type="text" name="modulo" value={formData.modulo || ''} onChange={handleChange} required className="input-form" />
                    </div>
                    <div className="campo-form">
                        <label htmlFor="submodulo" className="label-form">Submódulo:</label>
                        <input type="text" name="submodulo" value={formData.submodulo || ''} onChange={handleChange} required className="input-form" />
                    </div>
                    <div className="campo-form">
                        <label htmlFor="grupo_atendido" className="label-form">Grupo:</label>
                        <input type="text" name="grupo_atendido" value={formData.grupo_atendido || ''} onChange={handleChange} required className="input-form" />
                    </div>
                </div>

                {/* FILA 3: Nombre, Número y Valor */}
                <div className="fila-form">
                    <div className="campo-form campo-form-col-2"> {/* Columna más ancha */}
                        <label htmlFor="nombre_actividad" className="label-form">Nombre Actividad:</label>
                        <input type="text" name="nombre_actividad" value={formData.nombre_actividad || ''} onChange={handleChange} required className="input-form" />
                    </div>
                    <div className="campo-form campo-form-col-1"> {/* Columna normal */}
                        <label htmlFor="numero_practica" className="label-form">Núm. Práctica:</label>
                        <input type="number" name="numero_practica" value={formData.numero_practica || ''} onChange={handleChange} required className="input-form" />
                    </div>
                    <div className="campo-form campo-form-col-1"> {/* Columna normal */}
                        <label htmlFor="valor_ponderacion" className="label-form">Valor:</label>
                        <input type="number" name="valor_ponderacion" value={formData.valor_ponderacion || 0} onChange={handleChange} step="0.1" required className="input-form" />
                    </div>
                </div>

                {/* TEXTAREAS */}
                <div className="campo-form-full">
                    <label htmlFor="materiales_usados" className="label-form">Materiales:</label>
                    <textarea name="materiales_usados" value={formData.materiales_usados || ''} onChange={handleChange} className="textarea-form" />
                </div>
                <div className="campo-form-full">
                    <label htmlFor="descripcion_ejecucion" className="label-form">Descripción Ejecución:</label>
                    <textarea name="descripcion_ejecucion" value={formData.descripcion_ejecucion || ''} onChange={handleChange} className="textarea-form textarea-grande" />
                </div>
                <div className="campo-form-full">
                    <label htmlFor="objetivo_cumplido" className="label-form">Objetivo Alcanzado:</label>
                    <textarea name="objetivo_cumplido" value={formData.objetivo_cumplido || ''} onChange={handleChange} className="textarea-form" />
                </div>
                <div className="campo-form-full">
                    <label htmlFor="competencia_profesional" className="label-form">Competencia:</label>
                    <textarea name="competencia_profesional" value={formData.competencia_profesional || ''} onChange={handleChange} className="textarea-form" />
                </div>

                {/* BOTONES */}
                <div className="botones-formulario">
                    <button type="submit" className="btn btn-guardar">
                        Guardar Cambios
                    </button>
                    <button type="button" onClick={onCancelar} className="btn btn-cancelar">
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    );
}


// --- Componente Principal Historial (Adaptado) ---
function Historial() {
    const [sesiones, setSesiones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sesionEditando, setSesionEditando] = useState(null);
    const navigate = useNavigate();
    const API_URL = 'https://repositoriobackend-pimx.onrender.com/api/sesiones'; 

    useEffect(() => {
        fetchHistorial();
    }, []);

    const fetchHistorial = async () => {
        setLoading(true);
        setSesionEditando(null);
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setSesiones(data);
        } catch (error) { console.error(error); }
        finally { setLoading(false); }
    };

    // ... (El resto de tus funciones handleGuardarUpdate, handleDelete, handleCambiarEstatus no cambian) ...
    // ... (Tuve que copiarlas aquí para que el componente funcione) ...
    const handleGuardarUpdate = async (formDataActualizado) => {
        // Renombramos campos si es necesario para el backend
        const datosParaApi = {
            ...formDataActualizado,
            fecha: formDataActualizado.fecha_sesion,
            valor: formDataActualizado.valor_ponderacion,
            grupo: formDataActualizado.grupo_atendido,
            materiales: formDataActualizado.materiales_usados,
            descripcion: formDataActualizado.descripcion_ejecucion,
            objetivo: formDataActualizado.objetivo_cumplido,
            competencia: formDataActualizado.competencia_profesional,
            docente: formDataActualizado.nombre_docente,
            nombreActividad: formDataActualizado.nombre_actividad,
            numeroPractica: formDataActualizado.numero_practica
        };
        try {
            const response = await fetch(`${API_URL}/${formDataActualizado.id_bitacora}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datosParaApi)
            });
            if (response.ok) {
                alert('Bitácora actualizada.');
                fetchHistorial(); // Recarga la tabla
            } else { /* Manejar error */ }
        } catch (error) { console.error(error); /* Manejar error */ }
    };

    const handleDelete = async (id) => {
        if (!window.confirm(`¿Eliminar bitácora ID ${id}?`)) return;
        try {
            const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            if (response.ok) {
                alert('Bitácora eliminada.');
                fetchHistorial(); // Recarga la tabla
            } else { /* Manejar error */ }
        } catch (error) { console.error(error); /* Manejar error */ }
    };

    const handleCambiarEstatus = async (sesion) => {
        const nuevoEstatus = sesion.estatus === 'Pendiente' ? 'Realizado' : 'Pendiente';
        if (!window.confirm(`¿Cambiar estatus a "${nuevoEstatus}"?`)) return;
        try {
            const response = await fetch(`${API_URL}/${sesion.id_bitacora}/estatus`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ estatus: nuevoEstatus })
            });
            if (response.ok) {
                alert('Estatus actualizado.');
                fetchHistorial(); // Recarga para ver el cambio
            } else { /* Manejar error */ }
        } catch (error) { console.error(error); /* Manejar error */ }
    };


    // --- Renderizado ---
    if (loading) return <h2>Cargando historial... ⏳</h2>;

    if (sesionEditando) {
        return (
            <FormularioEditarSesion
                sesion={sesionEditando}
                onGuardar={handleGuardarUpdate}
                onCancelar={() => setSesionEditando(null)}
            />
        );
    }

    return (
        <div className="pagina-historial">
            {/* --- BOTÓN PARA IR A REGISTRAR --- */}
            <div className="historial-header">
                <h2>📚 Historial de Practicarios</h2>
                <button
                    onClick={() => navigate('/registrar')}
                    className="btn btn-registrar"
                >
                    + Registrar Nueva Practica
                </button>
            </div>

            {/* --- TABLA DEL HISTORIAL (Responsiva) --- */}
            <div className="contenedor-tabla-responsiva">
                <table className="tabla-historial">
                    <thead>
                        <tr className="tabla-header-fila">
                            <th>Fecha</th>
                            <th>Docente</th>
                            <th>Práctica</th>
                            <th>Num.Práctica</th>
                            <th>Modulo</th>
                            <th>Submódulo</th>
                            <th>Grupo</th>
                            <th>Valor</th>
                            <th>Estatus</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sesiones.length === 0 ? (
                            <tr className="fila-vacia">
                                {/* ¡Corregido! El colSpan debe ser 10 para coincidir con tus 10 columnas */}
                                <td colSpan="10">No hay registros.</td>
                            </tr>
                        ) : (
                            sesiones.map(sesion => (
                                <tr key={sesion.id_bitacora}>
                                    <td>{new Date(sesion.fecha_sesion).toLocaleDateString()}</td>
                                    <td>{sesion.nombre_docente}</td>
                                    <td>{sesion.nombre_actividad}</td>
                                    <td>{sesion.numero_practica}</td>
                                    <td>{sesion.modulo}</td>
                                    <td>{sesion.submodulo}</td>
                                    <td>{sesion.grupo_atendido}</td>
                                    <td>{sesion.valor_ponderacion}</td>
                                    
                                    {/* --- CELDA ESTATUS CON CLASE --- */}
                                    <td className="td-centro">
                                        <span className={`estatus-tag ${
                                            sesion.estatus === 'Realizado' ? 'estatus-realizado' : 'estatus-pendiente'
                                        }`}>
                                            {sesion.estatus}
                                        </span>
                                    </td>
                                    
                                    {/* --- CELDA ACCIONES CON CLASES --- */}
                                    <td className="td-acciones">
                                        <button
                                            onClick={() => handleCambiarEstatus(sesion)}
                                            title={sesion.estatus === 'Pendiente' ? 'Marcar como Realizado' : 'Marcar como Pendiente'}
                                            className={`btn-accion ${
                                                sesion.estatus === 'Pendiente' ? 'btn-accion-realizado' : 'btn-accion-pendiente'
                                            }`}
                                        >
                                            {sesion.estatus === 'Pendiente' ? '✔' : '↺'}
                                        </button>
                                        <button
                                            onClick={() => setSesionEditando(sesion)}
                                            className="btn-accion btn-accion-editar"
                                        >
                                            Editar
                                        </button>
                                        <button
                                            onClick={() => handleDelete(sesion.id_bitacora)}
                                            className="btn-accion btn-accion-eliminar"
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Historial;