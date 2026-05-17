import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import './HomePage.css';

const categories = [
  { name: 'Electronics', icon: '💻', color: '#dbeafe' },
  { name: 'Clothing', icon: '👕', color: '#fce7f3' },
  { name: 'Books', icon: '📚', color: '#d1fae5' },
  { name: 'Sports', icon: '⚽', color: '#fef3c7' },
  { name: 'Home & Kitchen', icon: '🏠', color: '#ede9fe' },
  { name: 'Beauty', icon: '💄', color: '#fce7f3' },
];

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await axios.get('/api/products/featured');
        setFeaturedProducts(data.products);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Amazing Products</h1>
          <p>Shop the latest trends at unbeatable prices. Free shipping on orders above ₹500!</p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary" style={{ fontSize: '16px', padding: '14px 32px' }}>
              Shop Now →
            </Link>
            <Link to="/products?category=Electronics" className="btn btn-secondary" style={{ fontSize: '16px', padding: '14px 32px', background: 'white' }}>
              Electronics
            </Link>
          </div>
        </div>
        <div className="hero-image">🛒</div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="categories-grid">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="category-card"
                style={{ background: cat.color }}
                onClick={() => navigate(`/products?category=${cat.name}`)}
              >
                <span className="category-icon">{cat.icon}</span>
                <span className="category-name">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 className="section-title" style={{ margin: 0 }}>Featured Products</h2>
            <Link to="/products" style={{ color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>
              View All →
            </Link>
          </div>
          {loading ? (
            <div className="loading"><div className="spinner"></div></div>
          ) : (
            <div className="products-grid">
              {featuredProducts.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* Banner */}
      <section className="banner">
        <div className="container">
          <div className="banner-content">
            <h2>Free Shipping on Orders Above ₹500</h2>
            <p>Use code <strong>FIRST10</strong> to get 10% off on your first order!</p>
            <Link to="/products" className="btn" style={{ background: 'white', color: 'var(--primary)' }}>
              Start Shopping
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
