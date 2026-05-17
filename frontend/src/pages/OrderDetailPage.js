import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const OrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/orders/${id}`)
      .then(({ data }) => setOrder(data.order))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading"><div className="spinner"></div></div>;
  if (!order) return <div className="container" style={{ padding: '32px' }}>Order not found</div>;

  const steps = ['Pending', 'Processing', 'Shipped', 'Delivered'];
  const currentStep = steps.indexOf(order.status);

  return (
    <div className="container" style={{ padding: '32px 16px', maxWidth: '800px' }}>
      <button onClick={() => navigate('/orders')} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '14px', fontWeight: '600', marginBottom: '16px' }}>
        ← Back to Orders
      </button>
      <h1 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>Order Details</h1>
      <p style={{ color: 'var(--gray-500)', fontSize: '13px', marginBottom: '24px', fontFamily: 'monospace' }}>#{order._id}</p>

      {/* Progress */}
      {order.status !== 'Cancelled' && (
        <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '16px', left: '8%', right: '8%', height: '4px', background: 'var(--gray-200)', zIndex: 0 }}>
              <div style={{ width: `${(currentStep / (steps.length - 1)) * 100}%`, height: '100%', background: 'var(--primary)', transition: 'width 0.5s' }}></div>
            </div>
            {steps.map((step, idx) => (
              <div key={step} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', zIndex: 1 }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: idx <= currentStep ? 'var(--primary)' : 'var(--gray-200)', color: idx <= currentStep ? 'white' : 'var(--gray-400)', fontWeight: '700', fontSize: '14px' }}>
                  {idx < currentStep ? '✓' : idx + 1}
                </div>
                <span style={{ fontSize: '12px', fontWeight: '600', color: idx <= currentStep ? 'var(--primary)' : 'var(--gray-400)' }}>{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Items */}
      <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Items Ordered</h2>
        {order.orderItems.map((item) => (
          <div key={item._id} style={{ display: 'flex', gap: '12px', marginBottom: '12px', alignItems: 'center' }}>
            <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: 'var(--radius)' }} />
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: '600', fontSize: '14px' }}>{item.name}</p>
              <p style={{ color: 'var(--gray-500)', fontSize: '13px' }}>Qty: {item.quantity} × ₹{item.price}</p>
            </div>
            <p style={{ fontWeight: '700' }}>₹{(item.price * item.quantity).toLocaleString()}</p>
          </div>
        ))}
        <div style={{ borderTop: '1px solid var(--gray-200)', paddingTop: '12px', marginTop: '8px' }}>
          {[['Subtotal', `₹${order.itemsPrice}`], ['GST', `₹${order.taxPrice}`], ['Shipping', order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice}`], ['Total', `₹${order.totalPrice.toFixed(0)}`]].map(([l, v], i, arr) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: i === arr.length - 1 ? '16px' : '14px', fontWeight: i === arr.length - 1 ? '700' : '500', color: i === arr.length - 1 ? 'var(--primary)' : 'inherit' }}>
              <span>{l}</span><span>{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Info */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div className="card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '12px' }}>📍 Shipping Address</h3>
          <p style={{ fontSize: '13px', color: 'var(--gray-600)', lineHeight: '1.8' }}>
            {order.shippingAddress.street}<br/>
            {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br/>
            {order.shippingAddress.country}
          </p>
        </div>
        <div className="card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '12px' }}>💳 Payment</h3>
          <p style={{ fontSize: '13px', color: 'var(--gray-600)' }}>Method: <strong>{order.paymentMethod}</strong></p>
          <p style={{ fontSize: '13px', color: 'var(--gray-600)', marginTop: '4px' }}>
            Status: <span style={{ color: order.isPaid ? 'var(--success)' : 'var(--warning)', fontWeight: '600' }}>{order.isPaid ? 'Paid' : 'Pending'}</span>
          </p>
          <p style={{ fontSize: '13px', color: 'var(--gray-600)', marginTop: '4px' }}>
            Ordered: {new Date(order.createdAt).toLocaleDateString('en-IN')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
