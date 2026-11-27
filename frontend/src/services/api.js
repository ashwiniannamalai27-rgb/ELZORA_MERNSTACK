import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Attach JWT token automatically if logged in
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('elzoraToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Products & Reviews
export const fetchProducts = (params) => API.get('/products', { params });
export const fetchProductById = (id) => API.get(`/products/${id}`);
export const createProductApi = (data) => API.post('/products', data);
export const updateProductApi = (id, data) => API.put(`/products/${id}`, data);
export const deleteProductApi = (id) => API.delete(`/products/${id}`);
export const submitProductReviewApi = (productId, data) =>
  API.post(`/products/${productId}/reviews`, data);

// Categories
export const fetchCategories = () => API.get('/categories');

// Auth & OTP
export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);
export const verifyOtpApi = (data) => API.post('/auth/verify-otp', data);
export const fetchUserProfile = () => API.get('/auth/profile');

// Cart (Aligned with backend /api/cart/items routes)
export const fetchCart = () => API.get('/cart');
export const addToCartApi = (productId, quantity = 1) =>
  API.post('/cart/items', { productId, quantity });
export const updateCartItemApi = (productId, quantity) =>
  API.put(`/cart/items/${productId}`, { quantity });
export const removeCartItemApi = (productId) =>
  API.delete(`/cart/items/${productId}`);
export const clearCartApi = () => API.delete('/cart');

// Orders
export const placeOrderApi = (data) => API.post('/orders', data);
export const fetchMyOrders = () => API.get('/orders/my');
export const fetchAllOrdersApi = () => API.get('/orders');
export const updateOrderStatusApi = (id, status) =>
  API.put(`/orders/${id}/status`, { status });

// Contact & Newsletter
export const submitContactForm = (data) => API.post('/contact', data);
export const subscribeNewsletter = (email) => API.post('/newsletter', { email });
export const fetchContactMessagesApi = () => API.get('/contact');
export const fetchSubscribersApi = () => API.get('/newsletter');

// Profile Update Requests
export const submitProfileRequestApi = (data) => API.post('/profile-requests', data);
export const fetchMyProfileRequestsApi = () => API.get('/profile-requests/my');
export const fetchAllProfileRequestsApi = () => API.get('/profile-requests');
export const reviewProfileRequestApi = (id, status) =>
  API.patch(`/profile-requests/${id}`, { status });

export const replyToReviewApi = (productId, reviewId, replyText) =>
  API.put(`/products/${productId}/reviews/${reviewId}/reply`, { replyText });

export default API;