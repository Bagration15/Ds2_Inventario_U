import api from './api';

export const authService = {
  login: (email: string, password: string) => {
    return api.post('/auth/login', { email, password }).then(res => res.data);
  }
};