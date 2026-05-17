import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const CheckoutPage = () => {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [address, setAddress] = useState({
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || 'India',
  });
  const [paymentMethod, setPaymentMethod] = useState('COD');

  const tax = cart.totalPrice * 0.18;
  const shipping = cart.totalPrice > 500 ? 0 : 50;
  const total = cart.totalPrice + tax + shipping;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.items.length === 0) { toast.error('Your cart is empty'); return; }
    setLoading(true);
    try {
      const orderItems = cart.items.map((item) => ({
        product: item.product._id,
        name: item.product.name,
        image: item.product.images?.[0]?.url || '',
        price: item.price,
        quantity: item.quantity,
      }));

      const { data } = await axios.post('/api/orders', { orderItems, shippingAddress: address, paymentMethod });
      toast.success('Order placed successfully! 🎉');
      navigate(`/orders/${data.order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '32px 16px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '32px' }}>Checkout</h1>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '32px' }}>
        <div>
          <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>📍 Shipping Address</h2>
            <div className="form-group">
              <label>Street Address</label>
              <input value={address.street} onChange={e => setAddress({ ...address, street: e.target.value })} placeholder="123 Main St, Apt 4B" required />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="form-group">
                <label>City</label>
                <input value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} placeholder="Mumbai" required />
              </div>
              <div className="form-group">
                <label>State</label>
                <input value={address.state} onChange={e => setAddress({ ...address, state: e.target.value })} placeholder="Maharashtra" required />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="form-group">
                <label>ZIP Code</label>
                <input value={address.zipCode} onChange={e => setAddress({ ...address, zipCode: e.target.value })} placeholder="400001" required />
              </div>
              <div className="form-group">
                <label>Country</label>
                <input value={address.country} onChange={e => setAddress({ ...address, country: e.target.value })} placeholder="India" required />
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>💳 Payment Method</h2>
            {['COD', 'Card', 'UPI'].map((method) => (
              <label key={method} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', cursor: 'pointer', padding: '12px', border: `2px solid ${paymentMethod === method ? 'var(--primary)' : 'var(--gray-200)'}`, borderRadius: 'var(--radius)', transition: 'var(--transition)' }}>
                <input type="radio" value={method} checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} />
                <span style={{ fontWeight: '600' }}>
                  {method === 'COD' ? '🏠 Cash on Delivery' : method === 'Card' ? '💳 Credit / Debit Card' : '📱 UPI Payment'}
                </span>
              </label>
            ))}
            {paymentMethod !== 'COD' && (
              <div className="alert alert-success">Demo mode: payment simulation only. No real charges.</div>
            )}
          </div>
        </div>

        {/* Summary */}
        <div className="card" style={{ padding: '24px', height: 'fit-content', position: 'sticky', top: '80px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>Order Summary</h2>
          {cart.items.map((item) => (
            <div key={item.product._id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
              <span style={{ color: 'var(--gray-600)' }}>{item.product.name} × {item.quantity}</span>
              <span style={{ fontWeight: '600' }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid var(--gray-200)', margin: '12px 0', paddingTop: '12px' }}>
            {[['Subtotal', `₹${cart.totalPrice.toLocaleString()}`], ['GST (18%)', `₹${tax.toFixed(0)}`], ['Shipping', shipping === 0 ? 'FREE' : `₹${shipping}`]].map(([l, v]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                <span style={{ color: 'var(--gray-600)' }}>{l}</span>
                <span style={{ fontWeight: '600', color: v === 'FREE' ? 'var(--success)' : 'inherit' }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '2px solid var(--gray-200)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>
            <span>Total</span>
            <span style={{ color: 'var(--primary)' }}>₹{total.toFixed(0)}</span>
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={loading} style={{ padding: '14px', fontSize: '16px' }}>
            {loading ? 'Placing Order...' : '✓ Place Order'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;
