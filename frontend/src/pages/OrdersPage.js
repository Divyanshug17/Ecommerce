import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const statusColors = {
  Pending: 'badge-warning', Processing: 'badge-primary',
  Shipped: 'badge-primary', Delivered: 'badge-success', Cancelled: 'badge-danger'
};

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/orders/myorders')
      .then(({ data }) => setOrders(data.orders))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading"><div className="spinner"></div></div>;

  return (
    <div className="container" style={{ padding: '32px 16px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '32px' }}>My Orders</h1>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px 0' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>📦</div>
          <h3>No orders yet</h3>
          <p style={{ color: 'var(--gray-500)', marginTop: '8px' }}>Start shopping to see your orders here!</p>
          <button className="btn btn-primary" style={{ marginTop: '16px' }} onClick={() => navigate('/products')}>Shop Now</button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {orders.map((order) => (
            <div key={order._id} className="card" style={{ padding: '24px', cursor: 'pointer' }} onClick={() => navigate(`/orders/${order._id}`)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <p style={{ fontSize: '12px', color: 'var(--gray-500)', marginBottom: '4px' }}>ORDER ID</p>
                  <p style={{ fontWeight: '700', fontFamily: 'monospace', fontSize: '13px' }}>{order._id}</p>
                </div>
                <span className={`badge ${statusColors[order.status] || 'badge-primary'}`}>{order.status}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <p style={{ fontSize: '13px', color: 'var(--gray-500)' }}>{order.orderItems.length} item(s) · {order.paymentMethod}</p>
                  <p style={{ fontSize: '13px', color: 'var(--gray-500)' }}>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '20px', fontWeight: '700', color: 'var(--primary)' }}>₹{order.totalPrice.toFixed(0)}</p>
                  <p style={{ fontSize: '13px', color: 'var(--primary)', fontWeight: '600' }}>View Details →</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
