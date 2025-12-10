import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000', // URL API Backend
});

export default api;
