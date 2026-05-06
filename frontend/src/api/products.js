import axios from 'axios';

const api = axios.create({ baseURL: process.env.REACT_APP_API_URL });

const authHeaders = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  return user?.token ? { headers: { Authorization: `Bearer ${user.token}` } } : {};
};

export const getProducts = (params = {}) => api.get('/products', { params });
export const getProduct = (id) => api.get(`/products/${id}`);
export const createProduct = (data) => api.post('/products', data, authHeaders());
export const updateProduct = (id, data) => api.put(`/products/${id}`, data, authHeaders());
export const deleteProduct = (id) => api.delete(`/products/${id}`, authHeaders());
