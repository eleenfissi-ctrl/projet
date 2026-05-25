import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { CheckCircle, XCircle, Loader } from 'lucide-react';

const VerifyEmail = () => {
  const { token } = useParams();
  const [status, setStatus] = useState('verifying'); // verifying, success, error
  const [message, setMessage] = useState('');

  useEffect(() => {
    const verifyToken = async () => {
      try {
        const res = await api.get(`/auth/verify-email/${token}`);
        setStatus('success');
        setMessage(res.data.message);
      } catch (err) {
        setStatus('error');
        setMessage(err.response?.data?.message || 'Verification failed');
      }
    };
    verifyToken();
  }, [token]);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '1rem' }}>
      <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '400px', padding: '3rem', textAlign: 'center' }}>
        {status === 'verifying' && (
          <>
            <Loader size={60} className="animate-spin" style={{ color: 'var(--primary)', marginBottom: '1.5rem' }} />
            <h2>Verifying Email</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Please wait while we verify your account...</p>
          </>
        )}

        {status === 'success' && (
          <>
            <CheckCircle size={60} style={{ color: 'var(--success)', marginBottom: '1.5rem' }} />
            <h2 style={{ color: 'var(--success)' }}>Account Verified!</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '1rem', marginBottom: '2rem' }}>{message}</p>
            <Link to="/" className="btn btn-primary" style={{ width: '100%' }}>Go to Login</Link>
          </>
        )}

        {status === 'error' && (
          <>
            <XCircle size={60} style={{ color: 'var(--error)', marginBottom: '1.5rem' }} />
            <h2 style={{ color: 'var(--error)' }}>Verification Failed</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '1rem', marginBottom: '2rem' }}>{message}</p>
            <Link to="/" className="btn btn-outline" style={{ width: '100%' }}>Back to Login</Link>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
