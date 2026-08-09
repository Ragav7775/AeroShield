import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShieldCheck, Lock, User, AlertCircle, ArrowRight } from 'lucide-react';
import './VerificationPage.css';

export const VerificationPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const envUser = import.meta.env.VITE_ADMIN_USERNAME || 'admin';
    const envPass = import.meta.env.VITE_ADMIN_PASSWORD || 'password123';

    setTimeout(() => {
      if (username.trim() === envUser && password.trim() === envPass) {
        sessionStorage.setItem('isAdminVerified', 'true');
        sessionStorage.setItem('adminPassword', password.trim());
        const from = (location.state as any)?.from?.pathname || '/dashboard';
        navigate(from, { replace: true });
      } else {
        setError('Invalid username or password. Please check your credentials and try again.');
        setIsSubmitting(false);
      }
    }, 400);
  };

  return (
    <div className="verification-page-root">
      <div className="verification-card glass-panel">
        <div className="verification-header">
          <div className="shield-icon-badge">
            <ShieldCheck size={28} color="#FAB12F" />
          </div>
          <span className="badge-gold">Admin Portal Access</span>
          <h1 className="heading-luxury verification-title">Product Verification</h1>
          <p className="verification-sub">
            Please enter your administrator credentials to unlock and manage the catalog dashboard.
          </p>
        </div>

        {error && (
          <div className="verification-error" role="alert">
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="verification-form">
          <div className="form-group">
            <label htmlFor="username-input" className="form-label">
              Admin Username
            </label>
            <div className="input-icon-wrap">
              <User size={18} className="input-icon" />
              <input
                id="username-input"
                type="text"
                className="input-luxury with-icon"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="username"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password-input" className="form-label">
              Admin Password
            </label>
            <div className="input-icon-wrap">
              <Lock size={18} className="input-icon" />
              <input
                id="password-input"
                type="password"
                className="input-luxury with-icon"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>
          </div>

          <button type="submit" className="btn-gold verify-submit-btn" disabled={isSubmitting}>
            {isSubmitting ? (
              <span>Verifying Credentials...</span>
            ) : (
              <>
                <span>Authenticate & Access Dashboard</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
