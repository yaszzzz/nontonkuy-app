import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000', // Sesuaikan dengan URL backend
});

export default api;
