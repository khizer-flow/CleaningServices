import axios from 'axios';

import { API_URL } from '../config';

// API_URL is now managed in src/config.js
// const API_URL = 'http://192.168.1.12:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getAllOrders = () => api.get('/orders');
export const updateOrder = (id, data) => api.patch(`/orders/${id}/status`, data);

export default api;
