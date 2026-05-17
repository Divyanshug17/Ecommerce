import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const categories = ['Electronics', 'Clothing', 'Books', 'Home & Kitchen', 'Sports', 'Beauty', 'Toys', 'Other'];
const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rated' },
];

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'newest';
  const page = parseInt(searchParams.get('page')) || 1;

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({ page, limit: 12, sort });
        if (keyword) params.set('keyword', keyword);
        if (category) params.set('category', category);
        const { data } = await axios.get(`/api/products?${params}`);
        setProducts(data.products);
        setTotalPages(data.totalPages);
        setTotalProducts(data.totalProducts);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [keyword, category, sort, page]);

  const updateParam = (key, value) => {
    const params = Object.fromEntries(searchParams);
    if (value) params[key] = value;
    else delete params[key];
    params.page = '1';
    setSearchParams(params);
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>{category || keyword ? `${category || `"${keyword}"`}` : 'All Products'}</h1>
          <p style={{ opacity: 0.8, marginTop: '8px' }}>{totalProducts} products found</p>
        </div>
      </div>

      <div className="container" style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '32px', paddingBottom: '48px' }}>
        {/* Sidebar Filters */}
        <aside className="card" style={{ padding: '24px', height: 'fit-content', position: 'sticky', top: '80px' }}>
          <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: '700' }}>Filters</h3>

          <div style={{ marginBottom: '24px' }}>
            <h4 style={{ marginBottom: '12px', fontSize: '13px', fontWeight: '600', color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Category</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
                <input type="radio" name="category" checked={!category} onChange={() => updateParam('category', '')} />
                All Categories
              </label>
              {categories.map((cat) => (
                <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
                  <input type="radio" name="category" checked={category === cat} onChange={() => updateParam('category', cat)} />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ marginBottom: '12px', fontSize: '13px', fontWeight: '600', color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Sort By</h4>
            <select value={sort} onChange={(e) => updateParam('sort', e.target.value)} style={{
              width: '100%', padding: '8px 12px', border: '2px solid var(--gray-200)', borderRadius: 'var(--radius)', fontSize: '14px', background: 'white'
            }}>
              {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          {(keyword || category) && (
            <button onClick={() => setSearchParams({})} className="btn btn-secondary btn-full" style={{ marginTop: '16px' }}>
              Clear Filters
            </button>
          )}
        </aside>

        {/* Products */}
        <div>
          {loading ? (
            <div className="loading"><div className="spinner"></div></div>
          ) : products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '64px 0' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
              <h3>No products found</h3>
              <p style={{ color: 'var(--gray-500)', marginTop: '8px' }}>Try different keywords or filters</p>
            </div>
          ) : (
            <>
              <div className="products-grid">
                {products.map((p) => <ProductCard key={p._id} product={p} />)}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '40px' }}>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => updateParam('page', p)}
                      className={`btn ${p === page ? 'btn-primary' : 'btn-secondary'}`}
                      style={{ minWidth: '40px', padding: '8px 12px' }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
