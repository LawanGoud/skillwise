import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Products API
export const productsAPI = {
    // Get all products with optional filters
    getAll: (params = {}) => api.get('/products', { params }),

    // Search products
    search: (name) => api.get('/products/search', { params: { name } }),

    // Get single product
    getById: (id) => api.get(`/products/${id}`),

    // Create product
    create: (productData) => api.post('/products', productData),

    // Update product
    update: (id, productData) => api.put(`/products/${id}`, productData),

    // Delete product
    delete: (id) => api.delete(`/products/${id}`),

    // Import products from CSV
    import: (file) => {
        const formData = new FormData();
        formData.append('csvFile', file);
        return api.post('/products/import', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
    },

    // Export products to CSV
    export: () => api.get('/products/export/csv', {
        responseType: 'blob',
    }),

    // Get product history
    getHistory: (id) => api.get(`/products/${id}/history`),
};

export default api;
