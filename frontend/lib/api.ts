import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const auth = {
  register: (email: string, password: string) =>
    api.post('/auth/register', { email, password }),
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  googleLogin: (email: string) =>
    api.post('/auth/oauth/google', { email }),
};

export const user = {
  getProfile: () => api.get('/user/profile'),
  setupGrok: (grokApiKey?: string, skipSetup?: boolean) =>
    api.post('/user/grok-setup', { grokApiKey, skipSetup }),
  getGrokKey: () => api.get('/user/grok-key'),
};

export const config = {
  create: (data: any) => api.post('/config', data),
  list: () => api.get('/config'),
  get: (id: string) => api.get(`/config/${id}`),
  update: (id: string, data: any) => api.put(`/config/${id}`, data),
  delete: (id: string) => api.delete(`/config/${id}`),
};

export const csv = {
  import: (file: File, tableName: string, configId: string, mapping?: any) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('tableName', tableName);
    formData.append('configId', configId);
    if (mapping) {
      formData.append('mapping', JSON.stringify(mapping));
    }
    return api.post('/csv/import', formData);
  },
  export: (configId: string, tableName: string) =>
    api.get(`/csv/export/${configId}/${tableName}`, { responseType: 'blob' }),
};

export const grok = {
  ask: (prompt: string, context?: any) =>
    api.post('/grok/ask', { prompt, context }),
};

export const dynamic = {
  call: (configId: string, path: string, method: string, data?: any) =>
    api.request({
      url: `/dynamic/${configId}/${path}`,
      method,
      data,
    }),
};

export default api;
