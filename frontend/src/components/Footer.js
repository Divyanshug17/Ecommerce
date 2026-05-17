// Footer.js
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer style={{
    background: 'var(--gray-900)', color: 'var(--gray-400)',
    padding: '40px 0 20px', marginTop: 'auto'
  }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', marginBottom: '32px' }}>
        <div>
          <h3 style={{ color: 'white', marginBottom: '12px', fontSize: '18px' }}>🛒 ShopEase</h3>
          <p style={{ fontSize: '14px', lineHeight: '1.8' }}>Your one-stop destination for quality products at great prices.</p>
        </div>
        <div>
          <h4 style={{ color: 'white', marginBottom: '12px' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none' }}>
            {[['/', 'Home'], ['/products', 'Products'], ['/cart', 'Cart'], ['/orders', 'Orders']].map(([to, label]) => (
              <li key={to} style={{ marginBottom: '6px' }}>
                <Link to={to} style={{ color: 'var(--gray-400)', textDecoration: 'none', fontSize: '14px' }}
                  onMouseOver={e => e.target.style.color = 'white'}
                  onMouseOut={e => e.target.style.color = 'var(--gray-400)'}
                >{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 style={{ color: 'white', marginBottom: '12px' }}>Contact</h4>
          <p style={{ fontSize: '14px' }}>📧 support@shopease.com</p>
          <p style={{ fontSize: '14px', marginTop: '6px' }}>📞 +91 98765 43210</p>
        </div>
      </div>
      <div style={{ borderTop: '1px solid var(--gray-700)', paddingTop: '20px', textAlign: 'center', fontSize: '13px' }}>
        © 2025 ShopEase. Built with React.js, Node.js & MongoDB.
      </div>
    </div>
  </footer>
);

export default Footer;
