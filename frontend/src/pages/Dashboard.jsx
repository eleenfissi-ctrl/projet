import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { User, Settings, ShieldCheck, Mail } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header className="animate-fade-in" style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Welcome, {user?.name}!</h1>
        <p style={{ color: 'var(--text-muted)' }}>Here's an overview of your account and security status.</p>
      </header>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '2rem' 
      }}>
        {/* Profile Card */}
        <div className="glass-card animate-fade-in" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ padding: '0.75rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '1rem', color: 'var(--primary)' }}>
              <User size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem' }}>Account Profile</h3>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>EMAIL</p>
            <p>{user?.email}</p>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>ROLE</p>
            <span style={{ 
              display: 'inline-block', 
              padding: '0.25rem 0.75rem', 
              background: 'rgba(99, 102, 241, 0.2)', 
              borderRadius: '2rem', 
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--primary)',
              fontWeight: 'bold'
            }}>
              {user?.role}
            </span>
          </div>
          <Link to="/profile" className="btn btn-outline" style={{ width: '100%' }}>
            Edit Profile
          </Link>
        </div>

        {/* Security Card */}
        <div className="glass-card animate-fade-in" style={{ padding: '2rem', animationDelay: '0.1s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ padding: '0.75rem', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '1rem', color: 'var(--success)' }}>
              <ShieldCheck size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem' }}>Security Status</h3>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <p style={{ fontWeight: '600' }}>Email Verified</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Your email is confirmed.</p>
            </div>
            <ShieldCheck color="var(--success)" size={24} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <p style={{ fontWeight: '600' }}>Password Status</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Last changed: Just now</p>
            </div>
            <Settings color="var(--text-muted)" size={24} />
          </div>
          <Link to="/security" className="btn btn-outline" style={{ width: '100%' }}>
            Security Settings
          </Link>
        </div>

        {/* Integration Card */}
        <div className="glass-card animate-fade-in" style={{ padding: '2rem', animationDelay: '0.2s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ padding: '0.75rem', background: 'rgba(236, 72, 153, 0.1)', borderRadius: '1rem', color: 'var(--secondary)' }}>
              <Mail size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem' }}>Connected Services</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Manage your linked social accounts and email services.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'rgba(0,0,0,0.1)', borderRadius: '0.75rem' }}>
             <img src="https://www.google.com/favicon.ico" alt="Google" style={{ width: '20px' }} />
             <div style={{ flex: 1 }}>
               <p style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>Google Account</p>
               <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user?.googleId ? 'Connected' : 'Not linked'}</p>
             </div>
             {!user?.googleId && <button style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 'bold', cursor: 'pointer' }}>Link</button>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
