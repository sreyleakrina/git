import axios from 'axios';

const api = axios.create({ 
    baseURL: 'http://localhost:3000/api' 
});

// បន្ថែម Token ទៅគ្រប់ Request ដោយស្វ័យប្រវត្តិ
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;