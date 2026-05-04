import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Agrega el token automáticamente a cada petición
API.interceptors.request.use((req) => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  if (user?.token) req.headers.Authorization = `Bearer ${user.token}`;
  return req;
});

export default API;