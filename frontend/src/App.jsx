import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ToastProvider } from './components/Toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutPage from './pages/AboutPage';
import TestimonialsPage from './pages/TestimonialsPage';
import LoginPage from './pages/LoginPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';
import AdminPage from './pages/AdminPage';
import './index.css';

function Layout({ children, hideFooter }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1 }}>{children}</main>
      {!hideFooter && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ToastProvider />
        <Routes>
          <Route path="/"              element={<Layout><HomePage /></Layout>} />
          <Route path="/products"      element={<Layout><ProductsPage /></Layout>} />
          <Route path="/products/:id"  element={<Layout><ProductDetailPage /></Layout>} />
          <Route path="/about"         element={<Layout><AboutPage /></Layout>} />
          <Route path="/testimonials"  element={<Layout><TestimonialsPage /></Layout>} />
          <Route path="/login"         element={<Layout><LoginPage /></Layout>} />
          <Route path="/cart"          element={<Layout><CartPage /></Layout>} />
          <Route path="/checkout"      element={<Layout><CheckoutPage /></Layout>} />
          <Route path="/orders"        element={<Layout><OrdersPage /></Layout>} />
          <Route path="/admin"         element={<Layout hideFooter><AdminPage /></Layout>} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
