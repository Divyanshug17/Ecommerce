import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [tab, setTab] = useState('overview');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', category: 'Electronics', brand: '', stock: '', imageUrl: '', isFeatured: false });

  useEffect(() => {
    if (tab === 'products' || tab === 'overview') fetchProducts();
    if (tab === 'orders' || tab === 'overview') fetchOrders();
    if (tab === 'users') fetchUsers();
  }, [tab]);

  const fetchProducts = async () => { const { data } = await axios.get('/api/products?limit=100'); setProducts(data.products); };
  const fetchOrders = async () => { const { data } = await axios.get('/api/orders'); setOrders(data.orders); };
  const fetchUsers = async () => { const { data } = await axios.get('/api/users'); setUsers(data.users); };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...newProduct,
        price: Number(newProduct.price),
        stock: Number(newProduct.stock),
        images: newProduct.imageUrl ? [{ url: newProduct.imageUrl, alt: newProduct.name }] : [],
      };
      delete payload.imageUrl;
      await axios.post('/api/products', payload);
      toast.success('Product added!');
      setShowAddProduct(false);
      setNewProduct({ name: '', description: '', price: '', category: 'Electronics', brand: '', stock: '', imageUrl: '', isFeatured: false });
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await axios.delete(`/api/products/${id}`);
    toast.success('Product deleted');
    fetchProducts();
  };

  const handleOrderStatus = async (id, status) => {
    await axios.put(`/api/orders/${id}/status`, { status });
    toast.success('Order status updated');
    fetchOrders();
  };

  const totalRevenue = orders.reduce((acc, o) => acc + o.totalPrice, 0);

  const tabStyle = (t) => ({
    padding: '10px 20px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '14px',
    background: tab === t ? 'var(--primary)' : 'transparent',
    color: tab === t ? 'white' : 'var(--gray-600)',
    borderRadius: 'var(--radius)',
    transition: 'var(--transition)',
  });

  return (
    <div className="container" style={{ padding: '32px 16px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '24px' }}>⚙️ Admin Dashboard</h1>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', background: 'var(--gray-100)', padding: '6px', borderRadius: 'var(--radius-lg)', width: 'fit-content' }}>
        {['overview', 'products', 'orders', 'users'].map((t) => (
          <button key={t} style={tabStyle(t)} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview */}
      {tab === 'overview' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '32px' }}>
            {[
              { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: '💰', color: '#dbeafe' },
              { label: 'Total Orders', value: orders.length, icon: '📦', color: '#d1fae5' },
              { label: 'Products', value: products.length, icon: '🛍️', color: '#fef3c7' },
              { label: 'Pending Orders', value: orders.filter(o => o.status === 'Pending').length, icon: '⏳', color: '#fee2e2' },
            ].map(({ label, value, icon, color }) => (
              <div key={label} className="card" style={{ padding: '24px', background: color }}>
                <div style={{ fontSize: '28px', marginBottom: '8px' }}>{icon}</div>
                <p style={{ fontSize: '28px', fontWeight: '800', color: 'var(--gray-800)' }}>{value}</p>
                <p style={{ color: 'var(--gray-600)', fontSize: '14px', fontWeight: '500' }}>{label}</p>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding: '24px' }}>
            <h2 style={{ fontWeight: '700', marginBottom: '16px' }}>Recent Orders</h2>
            <table className="table">
              <thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>
                {orders.slice(0, 5).map((order) => (
                  <tr key={order._id}>
                    <td style={{ fontFamily: 'monospace', fontSize: '12px' }}>{order._id.slice(-8)}</td>
                    <td>{order.user?.name}</td>
                    <td style={{ fontWeight: '600' }}>₹{order.totalPrice.toFixed(0)}</td>
                    <td><span className={`badge badge-${order.status === 'Delivered' ? 'success' : order.status === 'Cancelled' ? 'danger' : 'warning'}`}>{order.status}</span></td>
                    <td>{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Products */}
      {tab === 'products' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h2 style={{ fontWeight: '700' }}>Products ({products.length})</h2>
            <button className="btn btn-primary" onClick={() => setShowAddProduct(!showAddProduct)}>+ Add Product</button>
          </div>

          {showAddProduct && (
            <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '16px', fontWeight: '600' }}>Add New Product</h3>
              <form onSubmit={handleAddProduct} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group"><label>Name</label><input value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} required /></div>
                <div className="form-group"><label>Brand</label><input value={newProduct.brand} onChange={e => setNewProduct({ ...newProduct, brand: e.target.value })} /></div>
                <div className="form-group"><label>Price (₹)</label><input type="number" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} required /></div>
                <div className="form-group"><label>Stock</label><input type="number" value={newProduct.stock} onChange={e => setNewProduct({ ...newProduct, stock: e.target.value })} required /></div>
                <div className="form-group"><label>Category</label>
                  <select value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}>
                    {['Electronics', 'Clothing', 'Books', 'Home & Kitchen', 'Sports', 'Beauty', 'Toys', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group"><label>Image URL</label><input value={newProduct.imageUrl} onChange={e => setNewProduct({ ...newProduct, imageUrl: e.target.value })} placeholder="https://..." /></div>
                <div className="form-group" style={{ gridColumn: '1/-1' }}><label>Description</label><textarea rows={3} value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} required /></div>
                <div style={{ display: 'flex', gap: '12px', gridColumn: '1/-1' }}>
                  <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Adding...' : 'Add Product'}</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowAddProduct(false)}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div className="card">
            <table className="table">
              <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id}>
                    <td style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <img src={p.images?.[0]?.url} alt={p.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '6px' }} />
                      <span style={{ fontWeight: '600', fontSize: '13px' }}>{p.name}</span>
                    </td>
                    <td><span className="badge badge-primary">{p.category}</span></td>
                    <td style={{ fontWeight: '600' }}>₹{p.price.toLocaleString()}</td>
                    <td><span className={`badge badge-${p.stock > 0 ? 'success' : 'danger'}`}>{p.stock}</span></td>
                    <td>
                      <button onClick={() => handleDeleteProduct(p._id)} className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Orders */}
      {tab === 'orders' && (
        <div>
          <h2 style={{ fontWeight: '700', marginBottom: '20px' }}>All Orders ({orders.length})</h2>
          <div className="card">
            <table className="table">
              <thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Payment</th><th>Status</th><th>Update</th></tr></thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td style={{ fontFamily: 'monospace', fontSize: '11px' }}>{order._id.slice(-10)}</td>
                    <td>{order.user?.name}<br/><span style={{ fontSize: '12px', color: 'var(--gray-500)' }}>{order.user?.email}</span></td>
                    <td style={{ fontWeight: '600' }}>₹{order.totalPrice.toFixed(0)}</td>
                    <td>{order.paymentMethod}</td>
                    <td><span className={`badge badge-${order.status === 'Delivered' ? 'success' : order.status === 'Cancelled' ? 'danger' : 'warning'}`}>{order.status}</span></td>
                    <td>
                      <select value={order.status} onChange={(e) => handleOrderStatus(order._id, e.target.value)} style={{ padding: '4px 8px', fontSize: '12px', border: '1px solid var(--gray-200)', borderRadius: '4px' }}>
                        {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Users */}
      {tab === 'users' && (
        <div>
          <h2 style={{ fontWeight: '700', marginBottom: '20px' }}>All Users ({users.length})</h2>
          <div className="card">
            <table className="table">
              <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr></thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td style={{ fontWeight: '600' }}>{u.name}</td>
                    <td>{u.email}</td>
                    <td><span className={`badge badge-${u.role === 'admin' ? 'primary' : 'success'}`}>{u.role}</span></td>
                    <td>{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                    <td>
                      {u.role !== 'admin' && (
                        <button onClick={async () => { if(window.confirm('Delete user?')) { await axios.delete(`/api/users/${u._id}`); toast.success('User deleted'); fetchUsers(); } }} className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }}>Delete</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
