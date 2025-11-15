import api from './api';

export interface Docente {
  _id: string;
  numeroCedula: string;
  nombre: string;
  email: string;
  departamento: string;
  especialidad?: string;
  telefono?: string;
  activo?: boolean;
  password?: string;
}

export const docentesService = {
  getAll: (): Promise<Docente[]> => {
    return api.get('/docentes').then(res => res.data);
  },

  create: (docente: Omit<Docente, '_id'>): Promise<Docente> => {
    return api.post('/docentes', docente).then(res => res.data);
  },

  update: (id: string, docente: Partial<Docente>): Promise<Docente> => {
    return api.put(`/docentes/${id}`, docente).then(res => res.data);
  },

  delete: (id: string): Promise<void> => {
    return api.delete(`/docentes/${id}`).then(res => res.data);
  }
};