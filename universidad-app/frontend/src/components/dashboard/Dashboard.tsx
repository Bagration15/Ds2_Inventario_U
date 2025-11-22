import React, { useState, useEffect } from 'react';
import { docentesService, type Docente } from '../../services/docentesService';
import { notificacionesService, type Notificacion } from '../../services/notificacionesService';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Users, Mail, UserPlus, Send, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import Modal from '../common/Modal';

interface Stats {
  docentes: number;
  docentesActivos: number;
  notificacionesEnviadas: number;
  notificacionesErrores: number;
}

function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState<Stats>({
    docentes: 0,
    docentesActivos: 0,
    notificacionesEnviadas: 0,
    notificacionesErrores: 0
  });
  const [loading, setLoading] = useState(true);
  const [notificacionesRecientes, setNotificacionesRecientes] = useState<Notificacion[]>([]);
  const [showModalNotificacion, setShowModalNotificacion] = useState(false);
  const [docentes, setDocentes] = useState<Docente[]>([]);
  const [notificacionForm, setNotificacionForm] = useState({
    docenteId: '',
    motivo: 'sin_registro' as 'falta' | 'sin_registro',
    mensajePersonalizado: ''
  });
  const [enviandoNotificacion, setEnviandoNotificacion] = useState(false);
  const [mensajeExito, setMensajeExito] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [docentesData, estadisticas, notificaciones] = await Promise.all([
        docentesService.getAll(),
        user?.role === 'administrador' ? notificacionesService.obtenerEstadisticas().catch(() => null) : Promise.resolve(null),
        user?.role === 'administrador' ? notificacionesService.obtenerRecientes(10).catch(() => []) : Promise.resolve([])
      ]);

      const docentesActivos = docentesData.filter(d => d.activo !== false).length;

      setDocentes(docentesData);
      setStats({
        docentes: docentesData.length,
        docentesActivos: docentesActivos,
        notificacionesEnviadas: estadisticas?.enviadas || 0,
        notificacionesErrores: estadisticas?.errores || 0
      });
      setNotificacionesRecientes(notificaciones || []);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEnviarNotificacionManual = async () => {
    if (!notificacionForm.docenteId) {
      alert('Por favor selecciona un docente');
      return;
    }

    setEnviandoNotificacion(true);
    setMensajeExito('');

    try {
      const resultado = await notificacionesService.enviarNotificacionManual({
        docenteId: notificacionForm.docenteId,
        motivo: notificacionForm.motivo,
        mensajePersonalizado: notificacionForm.mensajePersonalizado || undefined
      });

      if (resultado.success) {
        setMensajeExito('Notificación enviada exitosamente');
        setShowModalNotificacion(false);
        setNotificacionForm({ docenteId: '', motivo: 'sin_registro', mensajePersonalizado: '' });
        // Recargar datos del dashboard
        setTimeout(() => loadDashboardData(), 1000);
      } else {
        alert(resultado.error || 'Error al enviar notificación');
      }
    } catch (error: any) {
      alert(error.response?.data?.detalle || 'Error al enviar notificación');
    } finally {
      setEnviandoNotificacion(false);
    }
  };

  const getMotivoTexto = (motivo: string, tipoRegistro?: string) => {
    if (tipoRegistro === 'asistencia_registrada') {
      return 'Asistencia Registrada';
    }
    return motivo === 'falta' ? 'Falta a Clase' : 'Sin Registro de Asistencia';
  };

  const getMotivoColor = (motivo: string, tipoRegistro?: string) => {
    if (tipoRegistro === 'asistencia_registrada') {
      return '#4CAF50'; // Verde para asistencia registrada
    }
    return motivo === 'falta' ? '#d32f2f' : '#ff9800';
  };

  if (loading) {
    return <div className="loading">Cargando dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <Users />
          <h3>Total Docentes</h3>
          <div className="number">{stats.docentes}</div>
        </div>

        <div className="stat-card">
          <Users />
          <h3>Docentes Activos</h3>
          <div className="number">{stats.docentesActivos}</div>
        </div>

        {user?.role === 'administrador' && (
          <>
            <div className="stat-card">
              <Mail />
              <h3>Notificaciones Enviadas</h3>
              <div className="number">{stats.notificacionesEnviadas}</div>
            </div>

            <div className="stat-card">
              <Mail />
              <h3>Errores de Notificación</h3>
              <div className="number">{stats.notificacionesErrores}</div>
            </div>
          </>
        )}
      </div>

      {user?.role === 'administrador' && (
        <div className="table-container" style={{ marginTop: '2rem' }}>
          <div className="table-header">
            <h2>Notificaciones Recientes</h2>
            <button
              className="add-button"
              onClick={() => setShowModalNotificacion(true)}
            >
              <Send size={16} />
              Enviar Notificación Manual
            </button>
          </div>

          {notificacionesRecientes.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Docente</th>
                  <th>Curso</th>
                  <th>Motivo</th>
                  <th>Estado</th>
                  <th>Tipo</th>
                </tr>
              </thead>
              <tbody>
                {notificacionesRecientes.map((notificacion) => (
                  <tr key={notificacion._id}>
                    <td>
                      {new Date(notificacion.createdAt).toLocaleDateString('es-ES', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td>
                      {typeof notificacion.docente === 'object'
                        ? notificacion.docente?.nombre || notificacion.nombreDocente
                        : notificacion.nombreDocente}
                    </td>
                    <td>
                      {typeof notificacion.curso === 'object'
                        ? notificacion.curso?.nombre || notificacion.curso?.codigo || notificacion.nombreCurso
                        : notificacion.nombreCurso || '-'}
                    </td>
                    <td>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        backgroundColor: getMotivoColor(notificacion.motivo, notificacion.tipoRegistro) + '20',
                        color: getMotivoColor(notificacion.motivo, notificacion.tipoRegistro),
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}>
                        {getMotivoTexto(notificacion.motivo, notificacion.tipoRegistro)}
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
                      {notificacion.tipoRegistro === 'asistencia_registrada' ? (
                        <span style={{ color: '#4CAF50', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <CheckCircle2 size={16} />
                          Asistencia Registrada
                        </span>
                      ) : (
                        <span style={{ color: '#2196F3', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Mail size={16} />
                          Notificación
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <p>No hay notificaciones recientes</p>
            </div>
          )}
        </div>
      )}

      <div className="table-container">
        <div className="table-header">
          <h2>Bienvenido al Sistema Universitario</h2>
          {user?.role === 'administrador' && (
            <button
              className="add-button"
              onClick={() => navigate('/crear-usuario')}
            >
              <UserPlus size={16} />
              Crear Docente
            </button>
          )}
        </div>
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <p>Gestión de docentes y sistema de notificaciones automáticas.</p>

          {user?.role === 'administrador' && (
            <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f5f5f5', borderRadius: '8px' }}>
              <h3 style={{ marginBottom: '1rem' }}>Panel de Administrador</h3>
              <p style={{ marginBottom: '1rem' }}>Gestiona docentes y visualiza el historial de notificaciones.</p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                  className="save-button"
                  onClick={() => navigate('/crear-usuario')}
                >
                  <UserPlus size={16} style={{ marginRight: '0.5rem' }} />
                  Crear Nuevo Docente
                </button>
                <button
                  className="action-button edit-button"
                  onClick={() => navigate('/historial-notificaciones')}
                >
                  <Mail size={16} style={{ marginRight: '0.5rem' }} />
                  Ver Historial de Notificaciones
                </button>
                <button
                  className="save-button"
                  onClick={() => setShowModalNotificacion(true)}
                >
                  <Send size={16} style={{ marginRight: '0.5rem' }} />
                  Enviar Notificación Manual
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal para enviar notificación manual */}
      {showModalNotificacion && user?.role === 'administrador' && (
        <Modal
          onClose={() => {
            setShowModalNotificacion(false);
            setNotificacionForm({ docenteId: '', motivo: 'sin_registro', mensajePersonalizado: '' });
            setMensajeExito('');
          }}
        >
          <div style={{ padding: '1.5rem' }}>
            <h2 style={{ marginTop: 0, marginBottom: '1.5rem' }}>Enviar Notificación Manual</h2>
            {mensajeExito && (
              <div style={{ padding: '1rem', background: '#d4edda', color: '#155724', borderRadius: '4px', marginBottom: '1rem' }}>
                {mensajeExito}
              </div>
            )}

            <form onSubmit={(e) => { e.preventDefault(); handleEnviarNotificacionManual(); }}>
              <div className="form-group">
                <label>Docente *</label>
                <select
                  value={notificacionForm.docenteId}
                  onChange={(e) => setNotificacionForm({ ...notificacionForm, docenteId: e.target.value })}
                  required
                >
                  <option value="">Selecciona un docente</option>
                  {docentes.filter(d => d.activo !== false).map((docente) => (
                    <option key={docente._id} value={docente._id}>
                      {docente.nombre} - {docente.email}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Motivo *</label>
                <select
                  value={notificacionForm.motivo}
                  onChange={(e) => setNotificacionForm({ ...notificacionForm, motivo: e.target.value as 'falta' | 'sin_registro' })}
                  required
                >
                  <option value="sin_registro">Sin Registro de Asistencia</option>
                  <option value="falta">Falta a Clase</option>
                </select>
              </div>

              <div className="form-group">
                <label>Mensaje Personalizado (Opcional)</label>
                <textarea
                  value={notificacionForm.mensajePersonalizado}
                  onChange={(e) => setNotificacionForm({ ...notificacionForm, mensajePersonalizado: e.target.value })}
                  rows={4}
                  placeholder="Mensaje adicional para el docente..."
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                <button
                  type="button"
                  className="action-button"
                  onClick={() => {
                    setShowModalNotificacion(false);
                    setNotificacionForm({ docenteId: '', motivo: 'sin_registro', mensajePersonalizado: '' });
                    setMensajeExito('');
                  }}
                  disabled={enviandoNotificacion}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="save-button"
                  disabled={enviandoNotificacion || !notificacionForm.docenteId}
                >
                  {enviandoNotificacion ? 'Enviando...' : 'Enviar Notificación'}
                </button>
              </div>
            </form>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Dashboard;