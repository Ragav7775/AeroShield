import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logoUrl from '../../assets/logo.webp';
import { Umbrella, Layers, GitCompare, FlaskConical, Mail, LayoutDashboard, Menu, X } from 'lucide-react';
import './Navbar.css';

interface NavbarProps {
  comparedCount?: number;
}

const navItems = [
  { id: 'home', label: 'Home', path: '/', icon: Umbrella },
  { id: 'products', label: 'Products', path: '/products', icon: Layers },
  { id: 'compare', label: 'Compare', path: '/compare', icon: GitCompare },
  { id: 'tech', label: 'Material Lab', path: '/tech', icon: FlaskConical },
  { id: 'inquiry', label: 'Inquiry', path: '/inquiry', icon: Mail },
  { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
];

export const Navbar: React.FC<NavbarProps> = ({ comparedCount = 0 }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', fn, { passive: true });
    fn();
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isCurrentPath = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className={`navbar-wrap ${scrolled ? 'solid' : 'transparent'}`}>
      <div className="navbar-inner">
        {/* Brand */}
        <Link to="/" className="navbar-brand" onClick={handleNavClick}>
          <div className="navbar-logo">
            <img src={logoUrl} alt="AeroShield" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <div className="navbar-brand-text">
            <span className="navbar-brand-name">AeroShield</span>
            <span className="navbar-brand-tag">Rain Protection Works</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav>
          <ul className="navbar-links">
            {navItems.map(({ id, label, path, icon: Icon }) => (
              <li key={id}>
                <Link
                  to={path}
                  className={`nav-link-btn ${isCurrentPath(path) ? 'active' : ''}`}
                  onClick={handleNavClick}
                >
                  <Icon size={15} />
                  {label}
                  {id === 'compare' && comparedCount > 0 && (
                    <span className="compare-badge">{comparedCount}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right */}
        <div className="navbar-cta">
          <button className="btn-gold" onClick={() => { navigate('/products'); handleNavClick(); }}>
            Explore Catalog
          </button>
          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation menu">
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="mobile-menu">
          {navItems.map(({ id, label, path, icon: Icon }) => (
            <Link
              key={id}
              to={path}
              className={`mobile-nav-btn ${isCurrentPath(path) ? 'active' : ''}`}
              onClick={handleNavClick}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Icon size={16} />
                <span>{label}</span>
              </div>
              {id === 'compare' && comparedCount > 0 && (
                <span className="compare-badge">{comparedCount}</span>
              )}
            </Link>
          ))}
          <button
            className="btn-gold"
            style={{ marginTop: 8 }}
            onClick={() => { navigate('/products'); handleNavClick(); }}
          >
            Explore Catalog
          </button>
        </div>
      )}
    </header>
  );
};

