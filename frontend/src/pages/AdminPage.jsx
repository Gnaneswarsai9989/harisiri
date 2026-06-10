import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, ShoppingCart, Users, Image as ImageIcon,
  Plus, Edit3, Trash2, LogOut, Star, Upload, X, Check, TrendingUp
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { showToast } from '../components/Toast';
import {
  apiAdminStats, apiAdminUsers,
  apiCreateProduct, apiUpdateProduct, apiDeleteProduct,
  apiUploadProductImage, apiUploadAdImage,
  apiGetAllOrders, apiUpdateOrderStatus,
  apiGetAllAds, apiCreateAd, apiUpdateAd, apiDeleteAd,
  apiDeleteTestimonial
} from '../utils/api';

const EMPTY_PRODUCT = {
  name: '', category: 'Kitchen', price: '', originalPrice: '',
  description: '', features: '', amazonLink: '', stock: '', featured: false,
  images: []
};
const EMPTY_AD = { title: '', subtitle: '', image: '', imagePublicId: '', link: '/products', active: true };

export default function AdminPage() {
  const { isAdmin, logout, refreshProducts, refreshAds, testimonials, refreshTestimonials } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState('dashboard');

  // Data states
  const [stats,    setStats]    = useState(null);
  const [products, setProducts] = useState([]);
  const [orders,   setOrders]   = useState([]);
  const [users,    setUsers]    = useState([]);
  const [ads,      setAds]      = useState([]);

  // Form states
  const [productForm,    setProductForm]    = useState(EMPTY_PRODUCT);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [adForm,         setAdForm]         = useState(EMPTY_AD);
  const [editingAd,      setEditingAd]      = useState(null);
  const [showAdForm,     setShowAdForm]     = useState(false);
  const [uploading,      setUploading]      = useState(false);
  const [saving,         setSaving]         = useState(false);

  const productImgRef = useRef();
  const adImgRef      = useRef();

  // ─── Load data per tab ───────────────────────────────────────────────────
  useEffect(() => {
    if (!isAdmin) return;
    if (tab === 'dashboard') loadStats();
    if (tab === 'products')  loadProducts();
    if (tab === 'orders')    loadOrders();
    if (tab === 'users')     loadUsers();
    if (tab === 'ads')       loadAds();
    if (tab === 'reviews')   refreshTestimonials();
  }, [tab, isAdmin]);

  const loadStats    = async () => { try { const r = await apiAdminStats();   setStats(r.data.stats); }    catch (e) { console.error(e); } };
  const loadProducts = async () => { try { const r = await apiAdminStats();   /* reuse stats products count */ } catch (_) {}
    try { const { apiGetProducts } = await import('../utils/api'); const r = await apiGetProducts({ limit: 200 }); setProducts(r.data.products || []); } catch (e) { console.error(e); } };
  const loadOrders   = async () => { try { const r = await apiGetAllOrders(); setOrders(r.data.orders || []); }   catch (e) { console.error(e); } };
  const loadUsers    = async () => { try { const r = await apiAdminUsers();   setUsers(r.data.users || []); }     catch (e) { console.error(e); } };
  const loadAds      = async () => { try { const r = await apiGetAllAds();    setAds(r.data.ads || []); }         catch (e) { console.error(e); } };

  if (!isAdmin) return (
    <div style={{ textAlign: 'center', padding: '80px 20px' }}>
      <h2>Admin Access Required</h2>
      <button onClick={() => navigate('/login')} className="btn btn-primary" style={{ marginTop: 20 }}>Go to Login</button>
    </div>
  );

  // ─── Product Image Upload ────────────────────────────────────────────────
  const handleProductImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await apiUploadProductImage(fd);
      setProductForm(prev => ({
        ...prev,
        images: [...(prev.images || []), { url: res.data.url, publicId: res.data.publicId }]
      }));
      showToast('Image uploaded ✓');
    } catch (err) {
      showToast(err.response?.data?.message || 'Upload failed', 'error');
    }
    setUploading(false);
  };

  const handleAdImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await apiUploadAdImage(fd);
      setAdForm(prev => ({ ...prev, image: res.data.url, imagePublicId: res.data.publicId }));
      showToast('Banner image uploaded ✓');
    } catch (err) {
      showToast(err.response?.data?.message || 'Upload failed', 'error');
    }
    setUploading(false);
  };

  // ─── Save Product ────────────────────────────────────────────────────────
  const handleSaveProduct = async () => {
    if (!productForm.name || !productForm.price) { showToast('Name and price required', 'error'); return; }
    setSaving(true);
    try {
      const data = {
        ...productForm,
        price:         Number(productForm.price),
        originalPrice: Number(productForm.originalPrice) || Number(productForm.price),
        stock:         Number(productForm.stock) || 10,
        features:      typeof productForm.features === 'string'
          ? productForm.features.split(',').map(f => f.trim()).filter(Boolean)
          : productForm.features,
      };
      if (editingProduct) {
        await apiUpdateProduct(editingProduct, data);
        showToast('Product updated ✓');
      } else {
        await apiCreateProduct(data);
        showToast('Product added ✓');
      }
      await refreshProducts();
      await loadProducts();
      setProductForm(EMPTY_PRODUCT);
      setEditingProduct(null);
      setShowProductForm(false);
    } catch (err) {
      showToast(err.response?.data?.message || 'Save failed', 'error');
    }
    setSaving(false);
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await apiDeleteProduct(id);
      await loadProducts();
      await refreshProducts();
      showToast('Product deleted');
    } catch (err) {
      showToast('Delete failed', 'error');
    }
  };

  const handleEditProduct = (p) => {
    setProductForm({ ...p, features: Array.isArray(p.features) ? p.features.join(', ') : p.features || '' });
    setEditingProduct(p._id);
    setShowProductForm(true);
  };

  // ─── Save Ad ─────────────────────────────────────────────────────────────
  const handleSaveAd = async () => {
    if (!adForm.title || !adForm.image) { showToast('Title and image required', 'error'); return; }
    setSaving(true);
    try {
      if (editingAd) {
        await apiUpdateAd(editingAd, adForm);
        showToast('Banner updated ✓');
      } else {
        await apiCreateAd(adForm);
        showToast('Banner added ✓');
      }
      await loadAds();
      await refreshAds();
      setAdForm(EMPTY_AD);
      setEditingAd(null);
      setShowAdForm(false);
    } catch (err) {
      showToast(err.response?.data?.message || 'Save failed', 'error');
    }
    setSaving(false);
  };

  const handleDeleteAd = async (id) => {
    if (!window.confirm('Delete this banner?')) return;
    try { await apiDeleteAd(id); await loadAds(); await refreshAds(); showToast('Deleted'); }
    catch (err) { showToast('Delete failed', 'error'); }
  };

  // ─── Order Status ────────────────────────────────────────────────────────
  const handleOrderStatus = async (id, status) => {
    try {
      await apiUpdateOrderStatus(id, status);
      setOrders(prev => prev.map(o => o._id === id ? { ...o, status } : o));
      showToast(`Status → ${status}`);
    } catch (err) {
      showToast('Update failed', 'error');
    }
  };

  const statusColor = { pending: '#F59E0B', processing: '#3B82F6', shipped: '#8B5CF6', delivered: '#10B981', cancelled: '#EF4444' };

  const sidebarLinks = [
    { id: 'dashboard', label: 'Dashboard',    Icon: LayoutDashboard },
    { id: 'products',  label: 'Products',     Icon: Package },
    { id: 'orders',    label: 'Orders',       Icon: ShoppingCart },
    { id: 'users',     label: 'Users',        Icon: Users },
    { id: 'ads',       label: 'Banners & Ads',Icon: ImageIcon },
    { id: 'reviews',   label: 'Reviews',      Icon: Star },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--gray-50)' }}>
      {/* ── Sidebar ── */}
      <aside style={{ width: 230, background: 'var(--navy)', display: 'flex', flexDirection: 'column', padding: '24px 0', flexShrink: 0 }}>
        <div style={{ padding: '0 20px 24px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--orange)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'white', fontWeight: 900, fontSize: 14 }}>HS</span>
            </div>
            <div>
              <div style={{ color: 'white', fontWeight: 800, fontSize: 14 }}>Hari Siri</div>
              <div style={{ color: 'var(--orange)', fontSize: 11, fontWeight: 600 }}>Admin Panel</div>
            </div>
          </div>
        </div>
        <nav style={{ flex: 1, padding: '16px 12px' }}>
          {sidebarLinks.map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setTab(id)} style={{
              display: 'flex', alignItems: 'center', gap: 10, width: '100%',
              padding: '11px 14px', borderRadius: 8, marginBottom: 4,
              background: tab === id ? 'rgba(240,113,32,0.2)' : 'transparent',
              color: tab === id ? 'var(--orange)' : 'rgba(255,255,255,0.7)',
              border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 14, textAlign: 'left',
              transition: 'all 0.2s'
            }}>
              <Icon size={17} />{label}
            </button>
          ))}
        </nav>
        <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <button onClick={() => { logout(); navigate('/'); }} style={{
            display: 'flex', alignItems: 'center', gap: 10, width: '100%',
            padding: '10px 14px', borderRadius: 8, background: 'transparent',
            color: 'rgba(255,255,255,0.5)', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 14
          }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main style={{ flex: 1, padding: '28px', overflowY: 'auto', maxHeight: '100vh' }}>

        {/* DASHBOARD */}
        {tab === 'dashboard' && (
          <div>
            <h2 style={{ color: 'var(--navy)', marginBottom: 24 }}>Dashboard Overview</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 32 }}>
              {[
                { label: 'Total Products', val: stats?.totalProducts ?? '—', color: 'var(--orange)', Icon: Package },
                { label: 'Total Orders',   val: stats?.totalOrders   ?? '—', color: '#3B82F6',       Icon: ShoppingCart },
                { label: 'Registered Users', val: stats?.totalUsers ?? '—', color: '#8B5CF6',       Icon: Users },
                { label: 'Total Revenue',  val: stats ? '₹' + stats.totalRevenue.toLocaleString() : '—', color: '#10B981', Icon: TrendingUp },
              ].map(({ label, val, color, Icon }) => (
                <div key={label} style={{ background: 'white', borderRadius: 14, padding: 20, boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <span style={{ color: 'var(--gray-600)', fontSize: 13, fontWeight: 600 }}>{label}</span>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={18} color={color} />
                    </div>
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: 'var(--navy)' }}>{val}</div>
                </div>
              ))}
            </div>
            {/* Recent Orders */}
            <div style={{ background: 'white', borderRadius: 14, padding: 24, boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ color: 'var(--navy)', marginBottom: 16 }}>Recent Orders</h3>
              {(stats?.recentOrders || []).slice(0, 8).map(o => (
                <div key={o._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--gray-100)' }}>
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: 13 }}>{o._id?.slice(-8).toUpperCase()}</div>
                    <div style={{ color: 'var(--gray-500)', fontSize: 12 }}>{o.user?.name || o.userName} · {new Date(o.createdAt).toLocaleDateString('en-IN')}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ background: (statusColor[o.status] || '#999') + '22', color: statusColor[o.status], padding: '3px 10px', borderRadius: 99, fontSize: 11, fontWeight: 700, textTransform: 'capitalize' }}>{o.status}</span>
                    <span style={{ fontWeight: 800, color: 'var(--navy)' }}>₹{o.totalAmount?.toLocaleString()}</span>
                  </div>
                </div>
              ))}
              {!stats?.recentOrders?.length && <p style={{ color: 'var(--gray-400)', fontSize: 14 }}>No orders yet</p>}
            </div>
          </div>
        )}

        {/* PRODUCTS */}
        {tab === 'products' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ color: 'var(--navy)' }}>Products ({products.length})</h2>
              <button onClick={() => { setProductForm(EMPTY_PRODUCT); setEditingProduct(null); setShowProductForm(v => !v); }} className="btn btn-primary">
                <Plus size={16} /> Add Product
              </button>
            </div>

            {showProductForm && (
              <div style={{ background: 'white', borderRadius: 16, padding: 28, marginBottom: 24, boxShadow: 'var(--shadow)' }}>
                <h3 style={{ color: 'var(--navy)', marginBottom: 20 }}>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Product Name *</label>
                    <input value={productForm.name} onChange={e => setProductForm(p => ({ ...p, name: e.target.value }))} placeholder="Product name" />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <select value={productForm.category} onChange={e => setProductForm(p => ({ ...p, category: e.target.value }))}>
                      <option>Kitchen</option><option>Storage</option><option>Appliances</option><option>Cookware</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Sale Price (₹) *</label>
                    <input type="number" value={productForm.price} onChange={e => setProductForm(p => ({ ...p, price: e.target.value }))} placeholder="999" />
                  </div>
                  <div className="form-group">
                    <label>Original Price (₹)</label>
                    <input type="number" value={productForm.originalPrice} onChange={e => setProductForm(p => ({ ...p, originalPrice: e.target.value }))} placeholder="1499" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea value={productForm.description} onChange={e => setProductForm(p => ({ ...p, description: e.target.value }))} rows={3} placeholder="Product description" />
                </div>

                {/* Cloudinary Image Upload */}
                <div className="form-group">
                  <label>Product Images</label>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
                    {(productForm.images || []).map((img, i) => (
                      <div key={i} style={{ position: 'relative', width: 80, height: 80, borderRadius: 8, overflow: 'hidden' }}>
                        <img src={img.url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <button onClick={() => setProductForm(p => ({ ...p, images: p.images.filter((_, idx) => idx !== i) }))}
                          style={{ position: 'absolute', top: 2, right: 2, background: 'rgba(0,0,0,0.6)', border: 'none', borderRadius: '50%', width: 20, height: 20, color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <X size={11} />
                        </button>
                      </div>
                    ))}
                    <button onClick={() => productImgRef.current?.click()}
                      style={{ width: 80, height: 80, borderRadius: 8, border: '2px dashed var(--gray-300)', background: 'var(--gray-50)', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                      {uploading ? <div className="spinner" style={{ width: 20, height: 20, borderWidth: 2 }} /> : <Upload size={18} color="var(--gray-400)" />}
                      <span style={{ fontSize: 10, color: 'var(--gray-400)' }}>Upload</span>
                    </button>
                    <input ref={productImgRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleProductImageUpload} />
                  </div>
                  <p style={{ fontSize: 12, color: 'var(--gray-500)' }}>Images are uploaded to Cloudinary automatically. Max 5MB each.</p>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Amazon Affiliate Link</label>
                    <input value={productForm.amazonLink} onChange={e => setProductForm(p => ({ ...p, amazonLink: e.target.value }))} placeholder="https://amzn.to/..." />
                  </div>
                  <div className="form-group">
                    <label>Stock Quantity</label>
                    <input type="number" value={productForm.stock} onChange={e => setProductForm(p => ({ ...p, stock: e.target.value }))} placeholder="50" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Features (comma-separated)</label>
                  <input value={productForm.features} onChange={e => setProductForm(p => ({ ...p, features: e.target.value }))} placeholder="ISI Certified, 5 Litre, Induction Safe" />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                  <input type="checkbox" id="featured" checked={!!productForm.featured} onChange={e => setProductForm(p => ({ ...p, featured: e.target.checked }))} style={{ width: 'auto' }} />
                  <label htmlFor="featured" style={{ marginBottom: 0, cursor: 'pointer' }}>Mark as Featured Product</label>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button onClick={handleSaveProduct} disabled={saving} className="btn btn-primary">
                    {saving ? 'Saving...' : editingProduct ? 'Update Product' : 'Save Product'}
                  </button>
                  <button onClick={() => { setShowProductForm(false); setProductForm(EMPTY_PRODUCT); setEditingProduct(null); }} className="btn" style={{ background: 'var(--gray-100)', color: 'var(--gray-800)' }}>Cancel</button>
                </div>
              </div>
            )}

            <div style={{ background: 'white', borderRadius: 14, boxShadow: 'var(--shadow-sm)', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
                <thead>
                  <tr style={{ background: 'var(--gray-50)' }}>
                    {['Product', 'Category', 'Price', 'Stock', 'Featured', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 800, color: 'var(--gray-600)', textTransform: 'uppercase' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p._id} style={{ borderTop: '1px solid var(--gray-100)' }}>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <img src={p.images?.[0]?.url || p.image || 'https://via.placeholder.com/40'} alt="" style={{ width: 40, height: 40, borderRadius: 6, objectFit: 'cover' }} />
                          <span style={{ fontWeight: 700, fontSize: 13, color: 'var(--navy)', maxWidth: 180, display: 'block' }}>{p.name}</span>
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--gray-600)' }}>{p.category}</td>
                      <td style={{ padding: '12px 16px', fontWeight: 700, color: 'var(--navy)' }}>₹{p.price?.toLocaleString()}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ color: p.stock > 0 ? 'var(--success)' : '#EF4444', fontWeight: 700 }}>{p.stock}</span>
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        {p.featured ? <span className="badge badge-orange">Yes</span> : <span style={{ color: 'var(--gray-400)', fontSize: 13 }}>No</span>}
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button onClick={() => handleEditProduct(p)} style={{ background: 'var(--orange-pale)', border: 'none', cursor: 'pointer', padding: '6px 10px', borderRadius: 6, color: 'var(--orange)' }}>
                            <Edit3 size={14} />
                          </button>
                          <button onClick={() => handleDeleteProduct(p._id)} style={{ background: '#FEE2E2', border: 'none', cursor: 'pointer', padding: '6px 10px', borderRadius: 6, color: '#EF4444' }}>
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40, color: 'var(--gray-400)' }}>No products yet. Add your first product!</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ORDERS */}
        {tab === 'orders' && (
          <div>
            <h2 style={{ color: 'var(--navy)', marginBottom: 24 }}>Orders ({orders.length})</h2>
            {orders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 60, color: 'var(--gray-400)' }}>No orders yet</div>
            ) : orders.map(o => (
              <div key={o._id} style={{ background: 'white', borderRadius: 14, padding: 20, marginBottom: 14, boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
                  <div>
                    <div style={{ fontWeight: 900, color: 'var(--navy)', fontFamily: 'monospace' }}>{o._id?.slice(-10).toUpperCase()}</div>
                    <div style={{ color: 'var(--gray-500)', fontSize: 13 }}>
                      {o.user?.name || o.userName} · {o.user?.email || o.userEmail} · {new Date(o.createdAt).toLocaleDateString('en-IN')}
                    </div>
                    {o.shippingAddress && (
                      <div style={{ color: 'var(--gray-500)', fontSize: 12, marginTop: 4 }}>
                        📍 {o.shippingAddress.line1}, {o.shippingAddress.city}, {o.shippingAddress.state} — {o.shippingAddress.pincode} · 📞 {o.shippingAddress.phone}
                      </div>
                    )}
                    <div style={{ fontSize: 12, color: 'var(--gray-500)', marginTop: 4 }}>
                      Payment: <strong>{o.paymentMethod?.toUpperCase()}</strong> ·
                      Status: <strong style={{ color: o.paymentStatus === 'paid' ? 'var(--success)' : '#F59E0B' }}>{o.paymentStatus}</strong>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <select value={o.status} onChange={e => handleOrderStatus(o._id, e.target.value)}
                      style={{ width: 'auto', padding: '8px 12px', borderColor: 'var(--gray-200)', fontWeight: 700, fontSize: 13 }}>
                      {['pending','processing','shipped','delivered','cancelled'].map(s => (
                        <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                      ))}
                    </select>
                    <span style={{ fontWeight: 900, color: 'var(--navy)', fontSize: 18 }}>₹{o.totalAmount?.toLocaleString()}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {o.items?.map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'center', background: 'var(--gray-50)', borderRadius: 6, padding: '6px 10px', fontSize: 12 }}>
                      <img src={item.image} alt="" style={{ width: 28, height: 28, borderRadius: 4, objectFit: 'cover' }} onError={e => e.target.style.display='none'} />
                      {item.name?.slice(0, 22)}... ×{item.quantity}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* USERS */}
        {tab === 'users' && (
          <div>
            <h2 style={{ color: 'var(--navy)', marginBottom: 24 }}>Registered Users ({users.length})</h2>
            <div style={{ background: 'white', borderRadius: 14, boxShadow: 'var(--shadow-sm)', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 500 }}>
                <thead>
                  <tr style={{ background: 'var(--gray-50)' }}>
                    {['Name', 'Email', 'Phone', 'City', 'Auth', 'Joined'].map(h => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 800, color: 'var(--gray-600)', textTransform: 'uppercase' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id} style={{ borderTop: '1px solid var(--gray-100)' }}>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          {u.avatar
                            ? <img src={u.avatar} alt="" style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
                            : <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 12, fontWeight: 800 }}>{u.name?.[0]?.toUpperCase()}</div>
                          }
                          <span style={{ fontWeight: 700 }}>{u.name}</span>
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--gray-600)' }}>{u.email}</td>
                      <td style={{ padding: '12px 16px', fontSize: 13 }}>{u.phone || '—'}</td>
                      <td style={{ padding: '12px 16px', fontSize: 13 }}>{u.city || '—'}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ background: u.authProvider === 'google' ? '#DBEAFE' : 'var(--orange-pale)', color: u.authProvider === 'google' ? '#1D4ED8' : 'var(--orange)', padding: '3px 10px', borderRadius: 99, fontSize: 11, fontWeight: 700 }}>
                          {u.authProvider === 'google' ? 'Google' : 'Email'}
                        </span>
                      </td>
                      <td style={{ padding: '12px 16px', fontSize: 12, color: 'var(--gray-500)' }}>{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                    </tr>
                  ))}
                  {users.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40, color: 'var(--gray-400)' }}>No users registered yet</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ADS */}
        {tab === 'ads' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ color: 'var(--navy)' }}>Banners & Ads ({ads.length})</h2>
              <button onClick={() => { setAdForm(EMPTY_AD); setEditingAd(null); setShowAdForm(v => !v); }} className="btn btn-primary">
                <Plus size={16} /> Add Banner
              </button>
            </div>

            {showAdForm && (
              <div style={{ background: 'white', borderRadius: 16, padding: 28, marginBottom: 24, boxShadow: 'var(--shadow)' }}>
                <h3 style={{ color: 'var(--navy)', marginBottom: 20 }}>{editingAd ? 'Edit Banner' : 'New Banner'}</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Title *</label>
                    <input value={adForm.title} onChange={e => setAdForm(a => ({ ...a, title: e.target.value }))} placeholder="Summer Sale — 40% Off" />
                  </div>
                  <div className="form-group">
                    <label>Subtitle</label>
                    <input value={adForm.subtitle} onChange={e => setAdForm(a => ({ ...a, subtitle: e.target.value }))} placeholder="On all kitchen essentials" />
                  </div>
                </div>

                {/* Cloudinary Ad Image Upload */}
                <div className="form-group">
                  <label>Banner Image *</label>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    {adForm.image && (
                      <div style={{ position: 'relative', flexShrink: 0 }}>
                        <img src={adForm.image} alt="preview" style={{ height: 80, borderRadius: 8, objectFit: 'cover', maxWidth: 200 }} />
                        <button onClick={() => setAdForm(a => ({ ...a, image: '', imagePublicId: '' }))}
                          style={{ position: 'absolute', top: 4, right: 4, background: 'rgba(0,0,0,0.6)', border: 'none', borderRadius: '50%', width: 20, height: 20, color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <X size={11} />
                        </button>
                      </div>
                    )}
                    <div>
                      <button onClick={() => adImgRef.current?.click()}
                        style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', borderRadius: 8, border: '2px dashed var(--gray-300)', background: 'var(--gray-50)', cursor: 'pointer', fontWeight: 600, fontSize: 13, color: 'var(--gray-600)' }}>
                        {uploading ? <div className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> : <Upload size={16} />}
                        {uploading ? 'Uploading...' : 'Upload Image'}
                      </button>
                      <input ref={adImgRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleAdImageUpload} />
                      <p style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 6 }}>Recommended: 1200×500px. JPG/PNG/WebP</p>
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Link URL</label>
                    <input value={adForm.link} onChange={e => setAdForm(a => ({ ...a, link: e.target.value }))} placeholder="/products" />
                  </div>
                  <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', marginBottom: 0 }}>
                      <input type="checkbox" checked={adForm.active} onChange={e => setAdForm(a => ({ ...a, active: e.target.checked }))} style={{ width: 'auto' }} />
                      Show on Homepage
                    </label>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button onClick={handleSaveAd} disabled={saving} className="btn btn-primary">{saving ? 'Saving...' : editingAd ? 'Update Banner' : 'Save Banner'}</button>
                  <button onClick={() => { setShowAdForm(false); setAdForm(EMPTY_AD); setEditingAd(null); }} className="btn" style={{ background: 'var(--gray-100)', color: 'var(--gray-800)' }}>Cancel</button>
                </div>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
              {ads.map(ad => (
                <div key={ad._id} style={{ background: 'white', borderRadius: 14, overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ position: 'relative', height: 140 }}>
                    <img src={ad.image} alt={ad.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => { e.target.style.display='none'; }} />
                    <div style={{ position: 'absolute', top: 8, right: 8 }}>
                      <span style={{ background: ad.active ? '#D1FAE5' : '#F3F4F6', color: ad.active ? '#065F46' : 'var(--gray-600)', padding: '4px 10px', borderRadius: 99, fontSize: 11, fontWeight: 700 }}>
                        {ad.active ? '● Active' : '○ Hidden'}
                      </span>
                    </div>
                  </div>
                  <div style={{ padding: 16 }}>
                    <div style={{ fontWeight: 800, color: 'var(--navy)', marginBottom: 4 }}>{ad.title}</div>
                    <div style={{ color: 'var(--gray-600)', fontSize: 13, marginBottom: 14 }}>{ad.subtitle}</div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => { setAdForm({ ...ad }); setEditingAd(ad._id); setShowAdForm(true); }} className="btn btn-outline btn-sm"><Edit3 size={13} /> Edit</button>
                      <button onClick={() => handleDeleteAd(ad._id)} className="btn btn-sm" style={{ background: '#FEE2E2', color: '#EF4444', border: 'none' }}><Trash2 size={13} /> Delete</button>
                      <button onClick={async () => { await apiUpdateAd(ad._id, { active: !ad.active }); await loadAds(); await refreshAds(); showToast(ad.active ? 'Hidden' : 'Activated'); }}
                        className="btn btn-sm" style={{ background: 'var(--gray-100)', color: 'var(--gray-700)', border: 'none' }}>
                        {ad.active ? 'Hide' : 'Show'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {ads.length === 0 && <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 40, color: 'var(--gray-400)' }}>No banners yet</div>}
            </div>
          </div>
        )}

        {/* REVIEWS */}
        {tab === 'reviews' && (
          <div>
            <h2 style={{ color: 'var(--navy)', marginBottom: 24 }}>Customer Reviews ({testimonials.length})</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
              {testimonials.map(t => (
                <div key={t._id} style={{ background: 'white', borderRadius: 14, padding: 20, boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', gap: 3, marginBottom: 10 }}>
                    {[1,2,3,4,5].map(s => <Star key={s} size={13} fill={s <= t.rating ? '#F59E0B' : 'none'} color={s <= t.rating ? '#F59E0B' : '#D1D5DB'} />)}
                  </div>
                  <p style={{ color: 'var(--gray-700)', fontSize: 13, lineHeight: 1.6, marginBottom: 12 }}>"{t.text}"</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>{t.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--gray-500)' }}>{t.location}</div>
                    </div>
                    <button onClick={async () => { if (window.confirm('Delete this review?')) { await apiDeleteTestimonial(t._id); await refreshTestimonials(); showToast('Deleted'); } }}
                      style={{ background: '#FEE2E2', border: 'none', cursor: 'pointer', padding: '6px 10px', borderRadius: 6, color: '#EF4444' }}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
              {testimonials.length === 0 && <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 40, color: 'var(--gray-400)' }}>No reviews yet</div>}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
