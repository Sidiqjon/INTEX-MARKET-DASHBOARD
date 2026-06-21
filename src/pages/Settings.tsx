import React from 'react';
import { UserOutlined, InfoCircleOutlined } from '@ant-design/icons';

const Settings: React.FC = () => {
  const adminName = localStorage.getItem('admin') || 'Intex-Admin';

  const cardStyle: React.CSSProperties = {
    background: '#fff',
    borderRadius: 24,
    padding: '28px 32px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    marginBottom: 20,
  };

  const sectionTitle: React.CSSProperties = {
    fontSize: 18,
    fontWeight: 600,
    color: '#00979D',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  };

  const rowStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid #f0f0f0',
    fontSize: 15,
  };

  return (
    <div className="container mx-auto" style={{ maxWidth: 700 }}>
      <div style={cardStyle}>
        <div style={sectionTitle}>
          <UserOutlined /> Admin Profile
        </div>
        <div style={rowStyle}>
          <span style={{ color: '#999' }}>Username</span>
          <span style={{ fontWeight: 500 }}>{adminName}</span>
        </div>
        <div style={{ ...rowStyle, borderBottom: 'none' }}>
          <span style={{ color: '#999' }}>Role</span>
          <span style={{ fontWeight: 500 }}>Administrator</span>
        </div>
      </div>

      <div style={cardStyle}>
        <div style={sectionTitle}>
          <InfoCircleOutlined /> About
        </div>
        <div style={rowStyle}>
          <span style={{ color: '#999' }}>Application</span>
          <span style={{ fontWeight: 500 }}>Intex Market Admin Dashboard</span>
        </div>
        <div style={rowStyle}>
          <span style={{ color: '#999' }}>Version</span>
          <span style={{ fontWeight: 500 }}>1.0.0</span>
        </div>
        <div style={{ ...rowStyle, borderBottom: 'none' }}>
          <span style={{ color: '#999' }}>Support</span>
          <span style={{ fontWeight: 500 }}>support@intex-market.uz</span>
        </div>
      </div>
    </div>
  );
};

export default React.memo(Settings);