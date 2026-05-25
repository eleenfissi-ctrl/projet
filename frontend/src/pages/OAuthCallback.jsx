import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader } from 'lucide-react';

const OAuthCallback = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { oauthLogin } = useAuth();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');

    if (token) {
      oauthLogin(token);
      setTimeout(() => {
        navigate('/dashboard');
      }, 500);
    } else {
      navigate('/');
    }
  }, [location, navigate, oauthLogin]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <Loader size={48} className="animate-spin" style={{ color: 'var(--primary)', marginBottom: '1.5rem' }} />
      <h2>Finalizing Login...</h2>
      <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>You're being redirected to your dashboard.</p>
    </div>
  );
};

export default OAuthCallback;
