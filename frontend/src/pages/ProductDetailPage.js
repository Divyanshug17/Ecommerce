import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data.product);
      } catch (err) {
        toast.error('Product not found');
        navigate('/products');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) { toast.error('Please login first'); navigate('/login'); return; }
    try {
      await addToCart(product._id, quantity);
      toast.success('Added to cart!');
    } catch (err) {
      toast.error('Failed to add to cart');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) { toast.error('Please login to review'); return; }
    setSubmittingReview(true);
    try {
      await axios.post(`/api/products/${id}/reviews`, review);
      toast.success('Review submitted!');
      const { data } = await axios.get(`/api/products/${id}`);
      setProduct(data.product);
      setReview({ rating: 5, comment: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return <div className="loading"><div className="spinner"></div></div>;
  if (!product) return null;

  return (
    <div className="container" style={{ padding: '32px 16px' }}>
      {/* Breadcrumb */}
      <nav style={{ marginBottom: '24px', fontSize: '14px', color: 'var(--gray-500)' }}>
        <span style={{ cursor: 'pointer', color: 'var(--primary)' }} onClick={() => navigate('/')}>Home</span>
        {' / '}
        <span style={{ cursor: 'pointer', color: 'var(--primary)' }} onClick={() => navigate('/products')}>Products</span>
        {' / '}{product.name}
      </nav>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', marginBottom: '48px' }}>
        {/* Image */}
        <div>
          <img
            src={product.images?.[0]?.url || 'https://via.placeholder.com/500'}
            alt={product.name}
            style={{ width: '100%', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}
          />
        </div>

        {/* Details */}
        <div>
          <span className="badge badge-primary" style={{ marginBottom: '12px', display: 'inline-block' }}>{product.category}</span>
          <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '12px', color: 'var(--gray-900)' }}>{product.name}</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <span style={{ color: '#f59e0b', fontSize: '18px' }}>{'★'.repeat(Math.round(product.rating))}</span>
            <span style={{ color: 'var(--gray-500)', fontSize: '14px' }}>
              {product.rating} ({product.numReviews} reviews)
            </span>
          </div>

          <div style={{ fontSize: '36px', fontWeight: '800', color: 'var(--primary)', marginBottom: '16px' }}>
            ₹{product.price.toLocaleString('en-IN')}
          </div>

          <p style={{ color: 'var(--gray-600)', marginBottom: '24px', lineHeight: '1.8' }}>{product.description}</p>

          <div style={{ marginBottom: '8px', fontSize: '14px', color: 'var(--gray-600)' }}>
            <strong>Brand:</strong> {product.brand || 'N/A'}
          </div>

          <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '14px', fontWeight: '600' }}>Status:</span>
            {product.stock > 0 ? (
              <span className="badge badge-success">In Stock ({product.stock} available)</span>
            ) : (
              <span className="badge badge-danger">Out of Stock</span>
            )}
          </div>

          {product.stock > 0 && (
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '24px' }}>
              <label style={{ fontWeight: '600', fontSize: '14px' }}>Qty:</label>
              <select
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                style={{ padding: '8px 12px', border: '2px solid var(--gray-200)', borderRadius: 'var(--radius)', fontSize: '14px' }}
              >
                {Array.from({ length: Math.min(product.stock, 10) }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
          )}

          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={handleAddToCart} disabled={product.stock === 0} className="btn btn-primary" style={{ flex: 1, fontSize: '16px', padding: '14px' }}>
              🛒 Add to Cart
            </button>
            <button
              onClick={async () => {
                await handleAddToCart();
                navigate('/cart');
              }}
              disabled={product.stock === 0}
              className="btn btn-secondary"
              style={{ flex: 1, fontSize: '16px', padding: '14px' }}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="card" style={{ padding: '32px' }}>
        <h2 style={{ marginBottom: '24px', fontSize: '22px', fontWeight: '700' }}>Customer Reviews</h2>

        {product.reviews.length === 0 ? (
          <p style={{ color: 'var(--gray-500)', marginBottom: '24px' }}>No reviews yet. Be the first to review!</p>
        ) : (
          <div style={{ marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {product.reviews.map((r) => (
              <div key={r._id} style={{ padding: '16px', background: 'var(--gray-50)', borderRadius: 'var(--radius)', borderLeft: '4px solid var(--primary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <strong style={{ fontSize: '15px' }}>{r.name}</strong>
                  <span style={{ color: '#f59e0b' }}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                </div>
                <p style={{ color: 'var(--gray-600)', fontSize: '14px' }}>{r.comment}</p>
              </div>
            ))}
          </div>
        )}

        {user && (
          <div>
            <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '600' }}>Write a Review</h3>
            <form onSubmit={handleReviewSubmit}>
              <div className="form-group">
                <label>Rating</label>
                <select value={review.rating} onChange={(e) => setReview({ ...review, rating: Number(e.target.value) })}>
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} Stars</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Comment</label>
                <textarea
                  rows={4}
                  value={review.comment}
                  onChange={(e) => setReview({ ...review, comment: e.target.value })}
                  placeholder="Share your experience with this product..."
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={submittingReview}>
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
