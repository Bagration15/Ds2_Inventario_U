import api from './api';

export interface Estudiante {
  _id: string;
  nombre: string;
  matricula: string;
  email: string;
  carrera: string;
  semestre: number;
  telefono?: string;
  activo: boolean;
}

export const estudiantesService = {
  getAll: (): Promise<Estudiante[]> => {
    return api.get('/estudiantes').then(res => res.data);
  },
  
  create: (estudiante: Omit<Estudiante, '_id'>): Promise<Estudiante> => {
    return api.post('/estudiantes', estudiante).then(res => res.data);
  },
  
  update: (id: string, estudiante: Partial<Estudiante>): Promise<Estudiante> => {
    return api.put(`/estudiantes/${id}`, estudiante).then(res => res.data);
  },
  
  delete: (id: string): Promise<void> => {
    return api.delete(`/estudiantes/${id}`).then(res => res.data);
  }
};