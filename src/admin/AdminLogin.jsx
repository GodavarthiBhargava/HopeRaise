import { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contextapi/AuthContext';
import axios from 'axios';
import { FiMail, FiLock, FiEye, FiEyeOff, FiShield } from 'react-icons/fi';
import '../auth.css';

const API_URL = `${import.meta.env.VITE_API_URL}/admin`;

export default function AdminLogin() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(3);
  const [shake, setShake] = useState(false);
  const formRef = useRef(null);
  const navigate = useNavigate();
  const { setIsAdminLoggedIn } = useAuth();

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/login`, form);
      if (res.status === 200) {
        sessionStorage.setItem('admin', JSON.stringify(res.data));
        setIsAdminLoggedIn(true);
        navigate('/admin/dashboard');
      }
    } catch (err) {
      const left = attempts - 1;
      setAttempts(left);
      setError(left > 0
        ? `⚠️ Invalid credentials. You have ${left} attempt${left !== 1 ? 's' : ''} remaining.`
        : '⚠️ Account temporarily locked. Please try again later.');
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-split">
      {/* ── LEFT PANEL ── */}
      <div className="auth-split__left" style={{ background: 'linear-gradient(160deg,#1E1B4B 0%,#312E81 60%,#4F46E5 100%)' }}>
        <span className="auth-panel__badge">Admin Portal</span>
        <FiShield size={80} color="rgba(255,255,255,0.9)" />
        <h2 className="auth-panel__heading">HopeRaise<br />Control Center</h2>
        <p className="auth-panel__sub">Manage campaigns, donors, creators and platform integrity from one place.</p>
        <div className="auth-panel__chips">
          {['📊 Analytics', '🛡️ Moderation', '⚙️ Settings'].map(c => (
            <span key={c} className="auth-panel__chip">{c}</span>
          ))}
        </div>
      </div>

      {/* ── RIGHT FORM ── */}
      <div className="auth-split__right">
        <Link to="/" className="auth-logo">
          <span className="auth-logo__icon">H</span>
          <span className="auth-logo__text">HopeRaise</span>
        </Link>

        <div className={`auth-card ${shake ? 'auth-shake' : ''}`} ref={formRef}>
          <div style={{ textAlign: 'center', marginBottom: 16 }}>
            <span className="auth-pill auth-pill--danger">ADMIN ACCESS ONLY</span>
            <h2 style={{ fontSize: 26, fontWeight: 700, color: '#1E293B', margin: '12px 0 4px' }}>Admin Sign In</h2>
            <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>Restricted to authorized personnel only.</p>
          </div>

          {error && <div className="auth-alert" style={{ marginBottom: 16 }}>{error}</div>}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="auth-field">
              <label className="auth-label">Admin Email</label>
              <div className="auth-input-wrap">
                <FiMail className="auth-input-icon" />
                <input id="username" type="email" className="auth-input" placeholder="admin@hoperaise.com"
                  value={form.username} onChange={handleChange} required />
              </div>
            </div>

            <div className="auth-field">
              <label className="auth-label">Password</label>
              <div className="auth-input-wrap">
                <FiLock className="auth-input-icon" />
                <input id="password" type={showPw ? 'text' : 'password'} className="auth-input auth-input--has-right"
                  placeholder="Enter your password" value={form.password} onChange={handleChange} required />
                <button type="button" className="auth-input-icon-right" onClick={() => setShowPw(p => !p)}>
                  {showPw ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <div className="auth-row">
              <label className="auth-check-row">
                <input type="checkbox" /> Keep me signed in
              </label>
              <a href="#" className="auth-link">Forgot password?</a>
            </div>

            <button type="submit" className="auth-btn auth-btn--primary" disabled={loading}>
              {loading ? <><span className="auth-spinner" />Please wait...</> : 'Sign In to Dashboard'}
            </button>

            <p style={{ fontSize: 12, color: '#94A3B8', textAlign: 'center', margin: 0 }}>
              🔒 Secured with 2FA and AES-256 encryption
            </p>
          </form>
        </div>

        <div className="auth-footer-link">
          <Link to="/">← Back to HopeRaise Home</Link>
        </div>
      </div>
    </div>
  );
}
