import api from './apiClient';

export const authService = {
  async signup(username, password, name, roles = ['PATIENT']) {
    return await api.post('/auth/signup', { username, password, name, roles });
  },

  async login(username, password) {
    const data = await api.post('/auth/login', { username, password });
    if (data?.jwt) {
      localStorage.setItem('medicore_jwt', data.jwt);
      localStorage.setItem('medicore_userId', data.userId);
    }
    return data;
  },

  logout() {
    localStorage.removeItem('medicore_jwt');
    localStorage.removeItem('medicore_userId');
  },

  isAuthenticated() {
    return !!localStorage.getItem('medicore_jwt');
  },

  getToken() {
    return localStorage.getItem('medicore_jwt');
  },
};
