import axios from 'axios';

const client = axios.create({
    baseURL: 'https://startconnect-backend.onrender.com/api',
});

client.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    console.log('API Request:', config.method?.toUpperCase(), config.url, config.data || config.params);
    return config;
});

client.interceptors.response.use(
    (response) => {
        console.log('API Response:', response.config.method?.toUpperCase(), response.config.url, response.status);
        return response;
    },
    (error) => {
        console.error('API Error:', error.config?.method?.toUpperCase(), error.config?.url, error.response?.status, error.message);
        return Promise.reject(error);
    }
);

export default client;
