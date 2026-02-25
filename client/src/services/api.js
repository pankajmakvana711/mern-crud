import axios from 'axios';

const API_URL = 'http://localhost:5000/users';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getUsers = () => api.get('/');
export const getUserById = (id) => api.get(`/${id}`);
export const createUser = (userData) => api.post('/', userData);
export const updateUser = (id, userData) => api.put(`/${id}`, userData);
export const deleteUser = (id) => api.delete(`/${id}`);

export default api;
