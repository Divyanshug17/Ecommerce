import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const StarRating = ({ rating }) => {
  return (
    <span className="stars">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star}>{star <= Math.round(rating) ? '★' : '☆'}</span>
      ))}
    </span>
  );
};

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    if (!user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }
    try {
      await addToCart(product._id, 1);
      toast.success(`${product.name} added to cart!`);
    } catch (err) {
      toast.error('Failed to add to cart');
    }
  };

  return (
    <div className="product-card" onClick={() => navigate(`/products/${product._id}`)}>
      <img
        src={product.images?.[0]?.url || 'https://via.placeholder.com/400x220?text=No+Image'}
        alt={product.name}
        loading="lazy"
      />
      <div className="product-card-body">
        {product.category && (
          <span style={{
            fontSize: '11px', fontWeight: '600', color: 'var(--primary)',
            textTransform: 'uppercase', letterSpacing: '0.05em'
          }}>{product.category}</span>
        )}
        <h3 className="product-card-title">{product.name}</h3>
        <div className="product-card-price">
          ₹{product.price.toLocaleString('en-IN')}
        </div>
        <div className="product-card-rating">
          <StarRating rating={product.rating} />
          <span>({product.numReviews || 0})</span>
        </div>
        {product.stock === 0 ? (
          <button className="btn btn-full" disabled style={{ marginTop: '12px', background: 'var(--gray-200)', color: 'var(--gray-500)' }}>
            Out of Stock
          </button>
        ) : (
          <button className="btn btn-primary btn-full" onClick={handleAddToCart} style={{ marginTop: '12px' }}>
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
