import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user, updateUserData } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '', phone: user?.phone || '',
    street: user?.address?.street || '', city: user?.address?.city || '',
    state: user?.address?.state || '', zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || '',
  });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [loading, setLoading] = useState(false);

  const handleProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.put('/api/users/profile', {
        name: form.name, phone: form.phone,
        address: { street: form.street, city: form.city, state: form.state, zipCode: form.zipCode, country: form.country }
      });
      updateUserData(data.user);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirm) { toast.error('Passwords do not match'); return; }
    try {
      await axios.put('/api/users/change-password', { currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      toast.success('Password changed!');
      setPwForm({ currentPassword: '', newPassword: '', confirm: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    }
  };

  return (
    <div className="container" style={{ padding: '32px 16px', maxWidth: '700px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '32px' }}>My Profile</h1>

      <div className="card" style={{ padding: '32px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', color: 'white', fontWeight: '700' }}>
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h2 style={{ fontWeight: '700', fontSize: '20px' }}>{user?.name}</h2>
            <p style={{ color: 'var(--gray-500)', fontSize: '14px' }}>{user?.email}</p>
            <span className={`badge badge-${user?.role === 'admin' ? 'primary' : 'success'}`}>{user?.role}</span>
          </div>
        </div>

        <form onSubmit={handleProfile}>
          <h3 style={{ marginBottom: '16px', fontWeight: '600' }}>Personal Info</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label>Full Name</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" />
            </div>
          </div>
          <h3 style={{ marginBottom: '16px', fontWeight: '600', marginTop: '8px' }}>Shipping Address</h3>
          <div className="form-group">
            <label>Street</label>
            <input value={form.street} onChange={e => setForm({ ...form, street: e.target.value })} placeholder="123 Main St" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {[['city', 'City'], ['state', 'State'], ['zipCode', 'ZIP Code'], ['country', 'Country']].map(([k, l]) => (
              <div className="form-group" key={k}>
                <label>{l}</label>
                <input value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />
              </div>
            ))}
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : 'Save Changes'}</button>
        </form>
      </div>

      <div className="card" style={{ padding: '32px' }}>
        <h3 style={{ marginBottom: '20px', fontWeight: '600' }}>🔒 Change Password</h3>
        <form onSubmit={handlePassword}>
          {[['currentPassword', 'Current Password'], ['newPassword', 'New Password'], ['confirm', 'Confirm New Password']].map(([k, l]) => (
            <div className="form-group" key={k}>
              <label>{l}</label>
              <input type="password" value={pwForm[k]} onChange={e => setPwForm({ ...pwForm, [k]: e.target.value })} required placeholder="••••••••" />
            </div>
          ))}
          <button type="submit" className="btn btn-secondary">Change Password</button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
