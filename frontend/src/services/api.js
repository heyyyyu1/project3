import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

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

export const resumeAPI = {
  upload: (formData) => api.post('/resumes/upload', formData),
  getAll: () => api.get('/resumes'),
  getById: (id) => api.get(`/resumes/${id}`),
  delete: (id) => api.delete(`/resumes/${id}`),
};

export const skillAnalysisAPI = {
  analyze: (data) => api.post('/skill-analysis/analyze', data),
  getAll: () => api.get('/skill-analysis'),
  getById: (id) => api.get(`/skill-analysis/${id}`),
};

export const roadmapAPI = {
  generate: (data) => api.post('/roadmaps/generate', data),
  getAll: () => api.get('/roadmaps'),
  getById: (id) => api.get(`/roadmaps/${id}`),
};

export const progressAPI = {
  get: (roadmapId) => api.get(`/progress/${roadmapId}`),
  update: (data) => api.post('/progress', data),
  addStudyHours: (data) => api.post('/progress/study-hours', data),
};

export const chatAPI = {
  send: (message) => api.post('/chat', { message }),
  getHistory: () => api.get('/chat/history'),
  clear: () => api.delete('/chat/clear'),
};

export default api;
