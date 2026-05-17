import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const tax = cart.totalPrice * 0.18;
  const shipping = cart.totalPrice > 500 ? 0 : 50;
  const total = cart.totalPrice + tax + shipping;

  if (!cart.items || cart.items.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 16px' }}>
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>🛒</div>
        <h2 style={{ marginBottom: '12px' }}>Your cart is empty</h2>
        <p style={{ color: 'var(--gray-500)', marginBottom: '24px' }}>Add some products to get started!</p>
        <Link to="/products" className="btn btn-primary">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '32px 16px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '32px' }}>Shopping Cart</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '32px' }}>
        {/* Cart Items */}
        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          {cart.items.map((item, idx) => (
            <div key={item.product?._id || idx} style={{
              display: 'flex', gap: '16px', padding: '20px',
              borderBottom: idx < cart.items.length - 1 ? '1px solid var(--gray-100)' : 'none',
              alignItems: 'center'
            }}>
              <img
                src={item.product?.images?.[0]?.url || 'https://via.placeholder.com/80'}
                alt={item.product?.name}
                style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius)', flexShrink: 0 }}
              />
              <div style={{ flex: 1 }}>
                <h4 style={{ fontWeight: '600', marginBottom: '4px', fontSize: '15px' }}>{item.product?.name}</h4>
                <p style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '16px' }}>
                  ₹{item.price?.toLocaleString('en-IN')}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                  style={{ width: '32px', height: '32px', border: '2px solid var(--gray-200)', borderRadius: 'var(--radius)', background: 'white', cursor: 'pointer', fontSize: '16px', fontWeight: '700' }}
                >−</button>
                <span style={{ width: '32px', textAlign: 'center', fontWeight: '600' }}>{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                  style={{ width: '32px', height: '32px', border: '2px solid var(--gray-200)', borderRadius: 'var(--radius)', background: 'white', cursor: 'pointer', fontSize: '16px', fontWeight: '700' }}
                >+</button>
              </div>
              <div style={{ fontWeight: '700', color: 'var(--gray-800)', minWidth: '80px', textAlign: 'right' }}>
                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
              </div>
              <button
                onClick={() => { removeFromCart(item.product._id); toast.info('Item removed'); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)', fontSize: '18px', padding: '4px' }}
              >🗑️</button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="card" style={{ padding: '24px', height: 'fit-content', position: 'sticky', top: '80px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>Order Summary</h2>

          {[
            ['Subtotal', `₹${cart.totalPrice.toLocaleString('en-IN')}`],
            ['Tax (18% GST)', `₹${tax.toFixed(2)}`],
            ['Shipping', shipping === 0 ? 'FREE' : `₹${shipping}`],
          ].map(([label, value]) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '14px' }}>
              <span style={{ color: 'var(--gray-600)' }}>{label}</span>
              <span style={{ fontWeight: '600', color: value === 'FREE' ? 'var(--success)' : 'inherit' }}>{value}</span>
            </div>
          ))}

          <div style={{ borderTop: '2px solid var(--gray-200)', paddingTop: '16px', marginTop: '4px', display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: '700' }}>
            <span>Total</span>
            <span style={{ color: 'var(--primary)' }}>₹{total.toFixed(2)}</span>
          </div>

          {cart.totalPrice <= 500 && (
            <p style={{ fontSize: '12px', color: 'var(--gray-500)', marginTop: '8px', textAlign: 'center' }}>
              Add ₹{(500 - cart.totalPrice).toFixed(0)} more for FREE shipping!
            </p>
          )}

          <button
            onClick={() => user ? navigate('/checkout') : navigate('/login')}
            className="btn btn-primary btn-full"
            style={{ marginTop: '20px', padding: '14px', fontSize: '16px' }}
          >
            {user ? 'Proceed to Checkout' : 'Login to Checkout'}
          </button>

          <Link to="/products" style={{ display: 'block', textAlign: 'center', marginTop: '12px', color: 'var(--primary)', fontSize: '14px', textDecoration: 'none', fontWeight: '600' }}>
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
