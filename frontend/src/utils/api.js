import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api',
  timeout: 15000,
});

// Attach token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('hs_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('hs_token');
      localStorage.removeItem('hs_user');
    }
    return Promise.reject(err);
  }
);

// ─── Auth ────────────────────────────────────────────────────────────────────
export const apiRegister  = (data)  => API.post('/auth/register', data);
export const apiLogin     = (data)  => API.post('/auth/login', data);
export const apiGoogleLogin = (idToken) => API.post('/auth/google', { idToken });
export const apiGetMe     = ()      => API.get('/auth/me');
export const apiUpdateMe  = (data)  => API.put('/auth/update', data);

// ─── Products ────────────────────────────────────────────────────────────────
export const apiGetProducts   = (params) => API.get('/products', { params });
export const apiGetProduct    = (id)     => API.get(`/products/${id}`);
export const apiCreateProduct = (data)   => API.post('/products', data);
export const apiUpdateProduct = (id, data) => API.put(`/products/${id}`, data);
export const apiDeleteProduct = (id)     => API.delete(`/products/${id}`);

// ─── Upload ──────────────────────────────────────────────────────────────────
export const apiUploadProductImage = (formData) =>
  API.post('/upload/product', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const apiUploadAdImage = (formData) =>
  API.post('/upload/ad', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const apiUploadMultiple = (formData) =>
  API.post('/upload/multiple', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

// ─── Orders ──────────────────────────────────────────────────────────────────
export const apiCreateOrder    = (data) => API.post('/payment/create-order', data);
export const apiVerifyPayment  = (data) => API.post('/payment/verify', data);
export const apiGetMyOrders    = ()     => API.get('/orders/my');
export const apiGetAllOrders   = ()     => API.get('/orders');
export const apiUpdateOrderStatus = (id, status) => API.patch(`/orders/${id}/status`, { status });

// ─── Ads ─────────────────────────────────────────────────────────────────────
export const apiGetAds    = ()      => API.get('/ads');
export const apiGetAllAds = ()      => API.get('/ads/all');
export const apiCreateAd  = (data)  => API.post('/ads', data);
export const apiUpdateAd  = (id, d) => API.put(`/ads/${id}`, d);
export const apiDeleteAd  = (id)    => API.delete(`/ads/${id}`);

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const apiGetTestimonials    = ()     => API.get('/testimonials');
export const apiCreateTestimonial  = (data) => API.post('/testimonials', data);
export const apiDeleteTestimonial  = (id)   => API.delete(`/testimonials/${id}`);

// ─── Admin ────────────────────────────────────────────────────────────────────
export const apiAdminStats = () => API.get('/admin/stats');
export const apiAdminUsers = () => API.get('/admin/users');

export default API;
