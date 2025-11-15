import React, { useState, useEffect } from 'react';
import { notificacionesService, Notificacion, FiltrosNotificaciones } from '../services/notificacionesService';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Mail, CheckCircle, XCircle, Filter, Calendar, User, BookOpen } from 'lucide-react';
import { docentesService } from '../services/docentesService';

function HistorialNotificacionesPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [notificaciones, setNotificaciones] = useState<Notificacion[]>([]);
  const [estadisticas, setEstadisticas] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showFiltros, setShowFiltros] = useState(false);
  const [filtros, setFiltros] = useState<FiltrosNotificaciones>({});

  // Verificar que solo administradores puedan acceder
  if (user?.role !== 'administrador') {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Acceso Denegado</h2>
        <p>Solo los administradores pueden ver el historial de notificaciones.</p>
        <button onClick={() => navigate('/')} className="save-button">
          Volver al Dashboard
        </button>
      </div>
    );
  }

  useEffect(() => {
    loadData();
  }, [filtros]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [historial, stats] = await Promise.all([
        notificacionesService.obtenerHistorial(filtros),
        notificacionesService.obtenerEstadisticas(),
      ]);
      setNotificaciones(historial);
      setEstadisticas(stats);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMotivoTexto = (motivo: string) => {
    return motivo === 'falta' ? 'Falta a clase' : 'Asistencia no registrada';
  };

  const getMotivoColor = (motivo: string) => {
    return motivo === 'falta' ? '#d32f2f' : '#ff9800';
  };

  if (loading) {
    return <div className="loading">Cargando historial...</div>;
  }

  return (
    <div>
      <div className="table-container">
        <div className="table-header">
          <h2>Historial de Notificaciones</h2>
          <button 
            className="action-button edit-button"
            onClick={() => setShowFiltros(!showFiltros)}
          >
            <Filter size={16} />
            {showFiltros ? 'Ocultar' : 'Mostrar'} Filtros
          </button>
        </div>

        {/* Estadísticas */}
        {estadisticas && (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '1rem', 
            marginBottom: '2rem',
            padding: '1rem',
            background: '#f5f5f5',
            borderRadius: '8px'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2196f3' }}>
                {estadisticas.total}
              </div>
              <div style={{ color: '#666' }}>Total Notificaciones</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4caf50' }}>
                {estadisticas.enviadas}
              </div>
              <div style={{ color: '#666' }}>Enviadas</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#d32f2f' }}>
                {estadisticas.errores}
              </div>
              <div style={{ color: '#666' }}>Errores</div>
            </div>
            {estadisticas.porMotivo && (
              <>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#d32f2f' }}>
                    {estadisticas.porMotivo.falta || 0}
                  </div>
                  <div style={{ color: '#666' }}>Faltas</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff9800' }}>
                    {estadisticas.porMotivo.sin_registro || 0}
                  </div>
                  <div style={{ color: '#666' }}>Sin Registro</div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Filtros */}
        {showFiltros && (
          <div style={{ 
            padding: '1rem', 
            background: '#f9f9f9', 
            borderRadius: '8px', 
            marginBottom: '1rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem'
          }}>
            <div className="form-group">
              <label>Fecha Desde</label>
              <input
                type="date"
                value={filtros.fechaDesde || ''}
                onChange={(e) => setFiltros({ ...filtros, fechaDesde: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Fecha Hasta</label>
              <input
                type="date"
                value={filtros.fechaHasta || ''}
                onChange={(e) => setFiltros({ ...filtros, fechaHasta: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Motivo</label>
              <select
                value={filtros.motivo || ''}
                onChange={(e) => setFiltros({ ...filtros, motivo: e.target.value as any || undefined })}
              >
                <option value="">Todos</option>
                <option value="falta">Falta</option>
                <option value="sin_registro">Sin Registro</option>
              </select>
            </div>
            <div className="form-group">
              <label>Estado</label>
              <select
                value={filtros.estado || ''}
                onChange={(e) => setFiltros({ ...filtros, estado: e.target.value as any || undefined })}
              >
                <option value="">Todos</option>
                <option value="enviado">Enviado</option>
                <option value="error">Error</option>
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end' }}>
              <button
                className="cancel-button"
                onClick={() => {
                  setFiltros({});
                  setShowFiltros(false);
                }}
              >
                Limpiar Filtros
              </button>
            </div>
          </div>
        )}

        <table>
          <thead>
            <tr>
              <th>Fecha/Hora</th>
              <th>Docente</th>
              <th>Curso</th>
              <th>Destinatario</th>
              <th>Motivo</th>
              <th>Estado</th>
              <th>Tipo</th>
            </tr>
          </thead>
          <tbody>
            {notificaciones.map((notif) => (
              <tr key={notif._id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={14} />
                    {new Date(notif.fechaClase).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                    <br />
                    <small style={{ color: '#666' }}>
                      {new Date(notif.createdAt).toLocaleString('es-ES')}
                    </small>
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <User size={14} />
                    {notif.nombreDocente}
                  </div>
                </td>
                <td>
                  {notif.nombreCurso ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <BookOpen size={14} />
                      {notif.nombreCurso}
                    </div>
                  ) : '-'}
                </td>
                <td>{notif.emailDestinatario}</td>
                <td>
                  <span style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    background: getMotivoColor(notif.motivo) + '20',
                    color: getMotivoColor(notif.motivo),
                    fontSize: '0.875rem'
                  }}>
                    {getMotivoTexto(notif.motivo)}
                  </span>
                </td>
                <td>
                  {notif.estado === 'enviado' ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4caf50' }}>
                      <CheckCircle size={16} />
                      Enviado
                    </span>
                  ) : (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#d32f2f' }}>
                      <XCircle size={16} />
                      Error
                      {notif.mensajeError && (
                        <span title={notif.mensajeError} style={{ fontSize: '0.75rem' }}>
                          (ver detalles)
                        </span>
                      )}
                    </span>
                  )}
                </td>
                <td>
                  {notif.notificacionAdministrador ? (
                    <span style={{ fontSize: '0.875rem', color: '#666' }}>Admin</span>
                  ) : (
                    <span style={{ fontSize: '0.875rem', color: '#666' }}>Docente</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {notificaciones.length === 0 && (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
            No hay notificaciones registradas
          </div>
        )}
      </div>
    </div>
  );
}

export default HistorialNotificacionesPage;

