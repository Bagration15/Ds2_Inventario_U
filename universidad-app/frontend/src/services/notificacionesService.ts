import api from './api';

export interface Notificacion {
  _id: string;
  docente: any;
  curso?: any;
  emailDestinatario: string;
  nombreDocente: string;
  nombreCurso?: string;
  fechaClase: Date;
  motivo: 'falta' | 'sin_registro';
  estado: 'enviado' | 'error';
  mensajeError?: string;
  notificacionAdministrador: boolean;
  emailAdministrador?: string;
  tipoRegistro?: 'notificacion' | 'asistencia_registrada';
  createdAt: Date;
}

export interface FiltrosNotificaciones {
  docente?: string;
  fechaDesde?: string;
  fechaHasta?: string;
  motivo?: 'falta' | 'sin_registro';
  estado?: 'enviado' | 'error';
}

export const notificacionesService = {
  obtenerHistorial: (filtros?: FiltrosNotificaciones): Promise<Notificacion[]> => {
    const params = new URLSearchParams();
    if (filtros?.docente) params.append('docente', filtros.docente);
    if (filtros?.fechaDesde) params.append('fechaDesde', filtros.fechaDesde);
    if (filtros?.fechaHasta) params.append('fechaHasta', filtros.fechaHasta);
    if (filtros?.motivo) params.append('motivo', filtros.motivo);
    if (filtros?.estado) params.append('estado', filtros.estado);
    
    return api.get(`/notificaciones/historial?${params.toString()}`).then(res => res.data);
  },
  
  obtenerEstadisticas: (): Promise<any> => {
    return api.get('/notificaciones/estadisticas').then(res => res.data);
  },
  
  verificarConfiguracion: (): Promise<any> => {
    return api.get('/notificaciones/verificar-configuracion').then(res => res.data);
  },
  
  enviarPrueba: (email: string): Promise<any> => {
    return api.post('/notificaciones/enviar-prueba', { email }).then(res => res.data);
  },
  
  verificarFaltasManual: (): Promise<any> => {
    return api.post('/notificaciones/verificar-faltas-manual').then(res => res.data);
  },

  obtenerRecientes: (limite?: number): Promise<Notificacion[]> => {
    const limit = limite || 10;
    return api.get(`/notificaciones/recientes?limite=${limit}`).then(res => res.data);
  },

  obtenerNotificacionesHoy: (): Promise<Notificacion[]> => {
    return api.get('/notificaciones/hoy').then(res => res.data);
  },

  enviarNotificacionManual: (data: {
    docenteId: string;
    motivo: 'falta' | 'sin_registro';
    mensajePersonalizado?: string;
  }): Promise<any> => {
    return api.post('/notificaciones/enviar-manual', data).then(res => res.data);
  },

  obtenerMisNotificaciones: (): Promise<Notificacion[]> => {
    return api.get('/notificaciones/mis-notificaciones').then(res => res.data);
  },
};

