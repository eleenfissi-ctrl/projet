import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Camera, Save, Key, User as UserIcon } from 'lucide-react';

const Profile = () => {
  const { user, setUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const fileInputRef = useRef();

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.put('/auth/updatedetails', formData);
      setUser(res.data.user);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Update failed' });
    }
    setLoading(false);
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmNewPassword) {
      return setMessage({ type: 'error', text: 'New passwords do not match' });
    }
    setLoading(true);
    try {
      await api.put('/auth/updatepassword', passwordData);
      setMessage({ type: 'success', text: 'Password updated successfully!' });
      setPasswordData({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Password update failed' });
    }
    setLoading(false);
  };

  const handleAvatarClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('avatar', file);

    setLoading(true);
    try {
      const res = await api.put('/auth/avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setUser({ ...user, avatar: res.data.avatar });
      setMessage({ type: 'success', text: 'Avatar updated!' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Avatar upload failed' });
    }
    setLoading(false);
  };

  const avatarUrl = user?.avatar?.startsWith('http') 
    ? user.avatar 
    : `http://localhost:5001/uploads/${user?.avatar}`;

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '2rem' }}>My Profile</h2>

      {message.text && (
        <div style={{ 
          padding: '1rem', 
          borderRadius: '0.75rem', 
          marginBottom: '2rem',
          background: message.type === 'success' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
          color: message.type === 'success' ? 'var(--success)' : 'var(--error)',
          textAlign: 'center'
        }}>
          {message.text}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        {/* Left Col: Avatar */}
        <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', height: 'fit-content' }}>
          <div style={{ position: 'relative', width: '150px', height: '150px', margin: '0 auto 1.5rem', borderRadius: '50%', overflow: 'hidden', border: '4px solid var(--primary)' }}>
            <img 
              src={avatarUrl} 
              alt="Avatar" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=' + user?.name }}
            />
            <button 
              onClick={handleAvatarClick}
              style={{ 
                position: 'absolute', 
                bottom: 0, 
                left: 0, 
                right: 0, 
                background: 'rgba(0,0,0,0.6)', 
                color: 'white', 
                border: 'none', 
                padding: '0.5rem', 
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'center'
              }}
            >
              <Camera size={18} />
            </button>
          </div>
          <input type="file" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} accept="image/*" />
          <h3>{user?.name}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{user?.email}</p>
        </div>

        {/* Right Col: Forms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Edit Details */}
          <div className="glass-card" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <UserIcon size={20} color="var(--primary)" />
              <h3 style={{ fontSize: '1.25rem' }}>Personal Information</h3>
            </div>
            <form onSubmit={handleProfileUpdate}>
              <div className="input-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required 
                />
              </div>
              <div className="input-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required 
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                <Save size={18} />
                Save Changes
              </button>
            </form>
          </div>

          {/* Change Password */}
          <div className="glass-card" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <Key size={20} color="var(--secondary)" />
              <h3 style={{ fontSize: '1.25rem' }}>Change Password</h3>
            </div>
            <form onSubmit={handlePasswordUpdate}>
              <div className="input-group">
                <label>Current Password</label>
                <input 
                  type="password" 
                  value={passwordData.currentPassword} 
                  onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                  required 
                />
              </div>
              <div className="input-group">
                <label>New Password</label>
                <input 
                  type="password" 
                  value={passwordData.newPassword} 
                  onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                  required 
                />
              </div>
              <div className="input-group">
                <label>Confirm New Password</label>
                <input 
                  type="password" 
                  value={passwordData.confirmNewPassword} 
                  onChange={(e) => setPasswordData({...passwordData, confirmNewPassword: e.target.value})}
                  required 
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ background: 'var(--secondary)' }} disabled={loading}>
                Update Password
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
