import api from './api';

export interface CreateUserDto {
  nombre: string;
  email: string;
  password: string;
  role: 'estudiante' | 'docente' | 'administrador';
  matricula?: string;
  carrera?: string;
  semestre?: number;
  numeroCedula?: string;
  departamento?: string;
  especialidad?: string;
  cargo?: string;
  telefono?: string;
  activo?: boolean;
}

export const usuariosService = {
  create: (user: CreateUserDto): Promise<any> => {
    return api.post('/usuarios', user).then(res => res.data);
  },

  getAllByRole: (role: 'estudiante' | 'docente' | 'administrador'): Promise<any[]> => {
    return api.get(`/usuarios?role=${role}`).then(res => res.data);
  },

  findByEmail: (email: string): Promise<any> => {
    return api.get(`/usuarios/buscar/${email}`).then(res => res.data);
  },

  update: (role: 'estudiante' | 'docente' | 'administrador', id: string, user: Partial<CreateUserDto>): Promise<any> => {
    return api.put(`/usuarios/ver/${role}/${id}`, user).then(res => res.data);
  },

  delete: (role: 'estudiante' | 'docente' | 'administrador', id: string): Promise<void> => {
    return api.delete(`/usuarios/ver/${role}/${id}`).then(res => res.data);
  },

  getById: (role: 'estudiante' | 'docente' | 'administrador', id: string): Promise<any> => {
    return api.get(`/usuarios/ver/${role}/${id}`).then(res => res.data);
  }
};

