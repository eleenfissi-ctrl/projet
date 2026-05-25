import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Shield, Smartphone, CheckCircle, XCircle, Loader } from 'lucide-react';

const Security = () => {
  const { user, setUser } = useAuth();
  const [is2FAEnabled, setIs2FAEnabled] = useState(user?.isTwoFactorEnabled);
  const [setupData, setSetupData] = useState(null);
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [step, setStep] = useState('initial'); // initial, setup, enabled

  useEffect(() => {
    setIs2FAEnabled(user?.isTwoFactorEnabled);
  }, [user]);

  const initiateSetup = async () => {
    setLoading(true);
    try {
      const res = await api.get('/auth/2fa/setup');
      setSetupData(res.data);
      setStep('setup');
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to initiate 2FA setup' });
    }
    setLoading(false);
  };

  const verifyAndEnable = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/2fa/verify', { token });
      setIs2FAEnabled(true);
      setUser({ ...user, isTwoFactorEnabled: true });
      setMessage({ type: 'success', text: 'Two-factor authentication enabled!' });
      setStep('initial');
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Invalid code' });
    }
    setLoading(false);
  };

  const disable2FA = async () => {
    if (!window.confirm('Are you sure you want to disable 2FA? This will reduce your account security.')) return;
    
    setLoading(true);
    try {
      await api.post('/auth/2fa/disable');
      setIs2FAEnabled(false);
      setUser({ ...user, isTwoFactorEnabled: false });
      setMessage({ type: 'success', text: '2FA has been disabled.' });
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to disable 2FA' });
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Shield color="var(--primary)" />
          Security Settings
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage your account security and authentication methods.</p>
      </header>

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

      <div className="glass-card" style={{ padding: '2.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            <div style={{ padding: '0.75rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '1rem', height: 'fit-content' }}>
              <Smartphone size={24} color="var(--primary)" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Two-Factor Authentication (2FA)</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '400px' }}>
                Add an extra layer of security to your account by requiring a code from your phone when you log in.
              </p>
            </div>
          </div>
          <div style={{ 
            padding: '0.4rem 1rem', 
            borderRadius: '2rem', 
            background: is2FAEnabled ? 'rgba(34, 197, 94, 0.1)' : 'rgba(148, 163, 184, 0.1)',
            color: is2FAEnabled ? 'var(--success)' : 'var(--text-muted)',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            {is2FAEnabled ? <CheckCircle size={14} /> : <XCircle size={14} />}
            {is2FAEnabled ? 'ENABLED' : 'DISABLED'}
          </div>
        </div>

        {step === 'initial' && (
          <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
            {is2FAEnabled ? (
              <button onClick={disable2FA} className="btn btn-outline" style={{ color: 'var(--error)', borderColor: 'rgba(239, 68, 68, 0.2)' }} disabled={loading}>
                Disable Two-Factor Authentication
              </button>
            ) : (
              <button onClick={initiateSetup} className="btn btn-primary" disabled={loading}>
                Enable 2FA
              </button>
            )}
          </div>
        )}

        {step === 'setup' && setupData && (
          <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '2rem', textAlign: 'center' }}>
            <h4 style={{ marginBottom: '1rem' }}>Scan QR Code</h4>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              Scan this QR code with an authenticator app (like Google Authenticator or Authy).
            </p>
            <div style={{ background: 'white', padding: '1rem', display: 'inline-block', borderRadius: '1rem', marginBottom: '1.5rem' }}>
              <img src={setupData.qrCode} alt="2FA QR Code" />
            </div>
            <div style={{ marginBottom: '2rem' }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Manual entry key:</p>
              <code style={{ background: 'rgba(0,0,0,0.2)', padding: '0.2rem 0.5rem', borderRadius: '0.4rem' }}>{setupData.secret}</code>
            </div>

            <form onSubmit={verifyAndEnable} style={{ maxWidth: '300px', margin: '0 auto' }}>
              <div className="input-group">
                <label>Verification Code</label>
                <input 
                  type="text" 
                  placeholder="Enter 6-digit code" 
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  maxLength="6"
                  required
                  style={{ textAlign: 'center', letterSpacing: '0.5em', fontSize: '1.2rem' }}
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="button" onClick={() => setStep('initial')} className="btn btn-outline" style={{ flex: 1 }}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={loading}>
                  {loading ? <Loader className="animate-spin" /> : 'Verify'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Security;
