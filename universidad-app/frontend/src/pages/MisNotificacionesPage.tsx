import React, { useState, useEffect } from 'react';
import { notificacionesService, type Notificacion } from '../services/notificacionesService';
import { useAuth } from '../contexts/AuthContext';
import { Mail, CheckCircle2, AlertCircle, Clock, BookOpen } from 'lucide-react';

function MisNotificacionesPage() {
  const { user } = useAuth();
  const [notificaciones, setNotificaciones] = useState<Notificacion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.role === 'docente') {
      loadNotificaciones();
    }
  }, [user]);

  const loadNotificaciones = async () => {
    try {
      setLoading(true);
      setError('');
      console.log('Usuario actual:', user);
      const misNotificaciones = await notificacionesService.obtenerMisNotificaciones();
      console.log('Notificaciones obtenidas:', misNotificaciones);
      setNotificaciones(misNotificaciones);
    } catch (err: any) {
      console.error('Error loading notificaciones:', err);
      const mensajeError = err.response?.data?.message || err.response?.data?.error || err.message || 'Error desconocido';
      console.error('Mensaje de error detallado:', mensajeError);
      setError(`Error al cargar las notificaciones: ${mensajeError}. Por favor, intenta de nuevo.`);
    } finally {
      setLoading(false);
    }
  };

  const getMotivoTexto = (motivo: string) => {
    return motivo === 'falta' ? 'Falta a Clase' : 'Sin Registro de Asistencia';
  };

  const getMotivoColor = (motivo: string) => {
    return motivo === 'falta' ? '#d32f2f' : '#ff9800';
  };

  if (user?.role !== 'docente') {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Acceso Denegado</h2>
        <p>Solo los docentes pueden ver sus notificaciones.</p>
      </div>
    );
  }

  if (loading) {
    return <div className="loading">Cargando notificaciones...</div>;
  }

  return (
    <div>
      <div className="table-container">
        <div className="table-header">
          <h2>Mis Notificaciones</h2>
          <button 
            className="action-button edit-button"
            onClick={loadNotificaciones}
          >
            <Clock size={16} style={{ marginRight: '0.5rem' }} />
            Actualizar
          </button>
        </div>

        {error && (
          <div style={{ padding: '1rem', background: '#f8d7da', color: '#721c24', borderRadius: '4px', margin: '1rem' }}>
            {error}
          </div>
        )}

        {notificaciones.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Curso</th>
                <th>Motivo</th>
                <th>Estado</th>
                <th>Detalles</th>
              </tr>
            </thead>
            <tbody>
              {notificaciones.map((notificacion) => (
                <tr key={notificacion._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Clock size={16} style={{ color: '#666' }} />
                      <div>
                        <div>
                          {new Date(notificacion.fechaClase).toLocaleDateString('es-ES', {
                            weekday: 'short',
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric'
                          })}
                        </div>
                        <div style={{ fontSize: '12px', color: '#666' }}>
                          {new Date(notificacion.createdAt).toLocaleTimeString('es-ES', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <BookOpen size={16} style={{ color: '#2196F3' }} />
                      {typeof notificacion.curso === 'object'
                        ? notificacion.curso?.nombre || notificacion.curso?.codigo || notificacion.nombreCurso
                        : notificacion.nombreCurso || 'Curso no especificado'}
                    </div>
                  </td>
                  <td>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '4px',
                      backgroundColor: getMotivoColor(notificacion.motivo) + '20',
                      color: getMotivoColor(notificacion.motivo),
                      fontSize: '12px',
                      fontWeight: 'bold',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}>
                      {notificacion.motivo === 'falta' && <AlertCircle size={14} />}
                      {notificacion.motivo === 'sin_registro' && <Mail size={14} />}
                      {getMotivoTexto(notificacion.motivo)}
                    </span>
                  </td>
                  <td>
                    {notificacion.estado === 'enviado' ? (
                      <span style={{ color: '#4CAF50', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <CheckCircle2 size={16} />
                        Enviado
                      </span>
                    ) : (
                      <span style={{ color: '#d32f2f', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <AlertCircle size={16} />
                        Error
                      </span>
                    )}
                  </td>
                  <td>
                    {notificacion.mensajeError ? (
                      <span style={{ fontSize: '12px', color: '#d32f2f' }}>
                        {notificacion.mensajeError}
                      </span>
                    ) : (
                      <span style={{ fontSize: '12px', color: '#666' }}>
                        Notificación enviada correctamente
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ padding: '3rem', textAlign: 'center' }}>
            <Mail size={48} style={{ color: '#ccc', marginBottom: '1rem' }} />
            <h3 style={{ color: '#666', marginBottom: '0.5rem' }}>No tienes notificaciones</h3>
            <p style={{ color: '#999' }}>Todas tus notificaciones aparecerán aquí.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MisNotificacionesPage;

