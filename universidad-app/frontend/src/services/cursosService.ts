import api from './api';

export interface Curso {
  _id: string;
  nombre: string;
  codigo: string;
  descripcion: string;
  creditos: number;
  docente: {
    _id: string;
    nombre: string;
  };
  horario: string;
  aula: string;
  capacidad: number;
  activo: boolean;
}

export const cursosService = {
  getAll: (): Promise<Curso[]> => {
    return api.get('/cursos').then(res => res.data);
  },
  
  create: (curso: Omit<Curso, '_id' | 'docente'> & { docente: string }): Promise<Curso> => {
    return api.post('/cursos', curso).then(res => res.data);
  },
  
  update: (id: string, curso: Partial<Curso>): Promise<Curso> => {
    return api.put(`/cursos/${id}`, curso).then(res => res.data);
  },
  
  delete: (id: string): Promise<void> => {
    return api.delete(`/cursos/${id}`).then(res => res.data);
  }
};