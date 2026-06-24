import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

export const courseAPI = {
  getAll: () => api.get('/courses'),
  getById: (id) => api.get(`/courses/${id}`),
  getMy: () => api.get('/courses/my'),
  create: (data) => api.post('/courses', data),
  update: (id, data) => api.put(`/courses/${id}`, data),
  delete: (id) => api.delete(`/courses/${id}`),
};

export const videoAPI = {
  getByCourse: (courseId) => api.get(`/videos/course/${courseId}`),
  create: (data) => api.post('/videos', data),
  update: (id, data) => api.put(`/videos/${id}`, data),
  delete: (id) => api.delete(`/videos/${id}`),
};

export const enrollmentAPI = {
  getAll: () => api.get('/enrollments'),
  getDashboard: () => api.get('/enrollments/dashboard'),
  enroll: (courseId) => api.post(`/enrollments/course/${courseId}`),
  updateProgress: (id, progressPercent) =>
    api.patch(`/enrollments/${id}/progress`, { progressPercent }),
};

export const mockTestAPI = {
  getAll: () => api.get('/mock-tests'),
};

export const mockInterviewAPI = {
  getAll: () => api.get('/mock-interviews'),
};

export const adminAPI = {
  getStudents: () => api.get('/admin/students'),
  getTutors: () => api.get('/admin/tutors'),
  createUser: (data) => api.post('/admin/users', data),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
};

export default api;
