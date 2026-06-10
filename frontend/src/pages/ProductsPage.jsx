import React, { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['All', 'Kitchen', 'Storage', 'Appliances'];

export default function ProductsPage() {
  const { products } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);

  let filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || p.category === category;
    return matchSearch && matchCat;
  });

  if (sort === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else if (sort === 'featured') filtered = [...filtered].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>All Products</h1>
          <p>Explore our full range of quality kitchen essentials</p>
        </div>
      </div>

      <div className="container section-sm">
        {/* Search + Filters */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: 220, position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
              style={{ paddingLeft: 36 }}
            />
          </div>

          <select value={sort} onChange={e => setSort(e.target.value)} style={{ width: 'auto', minWidth: 160 }}>
            <option value="featured">Featured First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Best Rated</option>
          </select>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn btn-outline btn-sm"
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <SlidersHorizontal size={14} /> Filters
          </button>
        </div>

        {/* Category Filters */}
        {showFilters && (
          <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                style={{
                  padding: '8px 18px', borderRadius: 99, fontWeight: 700, fontSize: 13,
                  border: 'none', cursor: 'pointer',
                  background: category === cat ? 'var(--navy)' : 'var(--gray-100)',
                  color: category === cat ? 'white' : 'var(--gray-800)'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Result count */}
        <div style={{ color: 'var(--gray-600)', fontSize: 14, marginBottom: 20 }}>
          Showing <strong>{filtered.length}</strong> products
          {search && <span> for "<strong>{search}</strong>"</span>}
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--gray-400)' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <h3 style={{ color: 'var(--gray-600)' }}>No products found</h3>
            <p>Try a different search term or category</p>
          </div>
        ) : (
          <div className="grid-products">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
