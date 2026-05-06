import axios from 'axios';

const api = axios.create({ baseURL: process.env.REACT_APP_API_URL });

export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);
