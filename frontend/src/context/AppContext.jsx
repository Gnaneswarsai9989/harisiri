import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  apiGetProducts, apiGetAds, apiGetTestimonials,
  apiGetMe, apiLogin, apiRegister, apiGoogleLogin, apiGetMyOrders
} from '../utils/api';
import { signInWithGoogle, signOutFirebase } from '../config/firebase';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [products,     setProducts]     = useState([]);
  const [ads,          setAds]          = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [currentUser,  setCurrentUser]  = useState(null);
  const [token,        setToken]        = useState(() => localStorage.getItem('hs_token') || null);
  const [isAdmin,      setIsAdmin]      = useState(false);
  const [loading,      setLoading]      = useState(true);
  const [cart,         setCart]         = useState(() => {
    try { return JSON.parse(localStorage.getItem('hs_cart') || '[]'); } catch { return []; }
  });

  // ─── Bootstrap ───────────────────────────────────────────────────────────
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        const [prodRes, adsRes, testRes] = await Promise.allSettled([
          apiGetProducts({ limit: 100 }),
          apiGetAds(),
          apiGetTestimonials(),
        ]);
        if (prodRes.status === 'fulfilled') setProducts(prodRes.value.data.products || []);
        if (adsRes.status === 'fulfilled')  setAds(adsRes.value.data.ads || []);
        if (testRes.status === 'fulfilled') setTestimonials(testRes.value.data.testimonials || []);

        if (token) {
          const meRes = await apiGetMe();
          const user = meRes.data.user;
          setCurrentUser(user);
          setIsAdmin(user.role === 'admin');
        }
      } catch (err) {
        console.error('Init error:', err.message);
      }
      setLoading(false);
    };
    init();
  }, [token]);

  useEffect(() => {
    localStorage.setItem('hs_cart', JSON.stringify(cart));
  }, [cart]);

  // ─── Auth ─────────────────────────────────────────────────────────────────
  const loginUser = async (email, password) => {
    const res = await apiLogin({ email, password });
    const { token: t, user } = res.data;
    localStorage.setItem('hs_token', t);
    setToken(t);
    setCurrentUser(user);
    setIsAdmin(user.role === 'admin');
    return user;
  };

  const registerUser = async (data) => {
    const res = await apiRegister(data);
    const { token: t, user } = res.data;
    localStorage.setItem('hs_token', t);
    setToken(t);
    setCurrentUser(user);
    setIsAdmin(false);
    return user;
  };

  const loginWithGoogle = async () => {
    const { idToken } = await signInWithGoogle();
    const res = await apiGoogleLogin(idToken);
    const { token: t, user } = res.data;
    localStorage.setItem('hs_token', t);
    setToken(t);
    setCurrentUser(user);
    setIsAdmin(user.role === 'admin');
    return user;
  };

  const logout = async () => {
    try { await signOutFirebase(); } catch (_) {}
    localStorage.removeItem('hs_token');
    setToken(null);
    setCurrentUser(null);
    setIsAdmin(false);
    setCart([]);
  };

  // ─── Cart ─────────────────────────────────────────────────────────────────
  const addToCart = (product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === (product._id || product.id));
      if (existing) return prev.map(i => i.id === existing.id ? { ...i, quantity: i.quantity + quantity } : i);
      return [...prev, {
        id:            product._id || product.id,
        name:          product.name,
        price:         product.price,
        image:         product.images?.[0]?.url || product.image || '',
        category:      product.category,
        amazonLink:    product.amazonLink,
        quantity,
      }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));

  const updateCartQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: qty } : i));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  // ─── Refresh helpers ──────────────────────────────────────────────────────
  const refreshProducts = async (params) => {
    const res = await apiGetProducts(params || { limit: 100 });
    setProducts(res.data.products || []);
  };

  const refreshAds = async () => {
    const res = await apiGetAds();
    setAds(res.data.ads || []);
  };

  const refreshTestimonials = async () => {
    const res = await apiGetTestimonials();
    setTestimonials(res.data.testimonials || []);
  };

  return (
    <AppContext.Provider value={{
      products, setProducts, refreshProducts,
      ads, setAds, refreshAds,
      testimonials, setTestimonials, refreshTestimonials,
      currentUser, loginUser, registerUser, loginWithGoogle, logout,
      isAdmin, token, loading,
      cart, addToCart, removeFromCart, updateCartQty, clearCart, cartCount, cartTotal,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() { return useContext(AppContext); }
