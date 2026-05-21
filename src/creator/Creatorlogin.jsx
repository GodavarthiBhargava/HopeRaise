import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contextapi/AuthContext';
import axios from 'axios';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import '../auth.css';

const API_URL = `${import.meta.env.VITE_API_URL}/creator`;

export default function CreatorLogin() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);
  const navigate = useNavigate();
  const { setIsCreatorLoggedIn } = useAuth();

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/checklogin`, form);
      if (res.status === 200) {
        const data = JSON.stringify(res.data);
        localStorage.setItem('creator', data);
        sessionStorage.setItem('creator', data);
        setIsCreatorLoggedIn(true);
        navigate('/creator/dashboard');
      }
    } catch (err) {
      setError(err.response?.data || 'Invalid credentials. Please try again.');
      setShake(true);
      setTimeout(() => setShake(false), 500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-split">
      {/* ── LEFT PANEL ── */}
      <div className="auth-split__left" style={{ background: 'linear-gradient(160deg,#064E3B 0%,#065F46 50%,#059669 100%)' }}>
        <span style={{ fontSize: 80, opacity: 0.9 }}>🚀</span>
        <h2 className="auth-panel__heading">Your Dashboard Awaits</h2>
        <p className="auth-panel__sub">Track donations, update campaigns, and see your impact in real-time.</p>
        <div className="auth-panel__chips">
          {['📈 ₹2.4L raised this month','👥 340 donors','🎯 78% goal reached'].map(c => (
            <span key={c} className="auth-panel__chip" style={{ borderRadius: 8 }}>{c}</span>
          ))}
        </div>
      </div>

      {/* ── RIGHT FORM ── */}
      <div className="auth-split__right">
        <Link to="/" className="auth-logo">
          <span className="auth-logo__icon">H</span>
          <span className="auth-logo__text">HopeRaise</span>
        </Link>

        <div className={`auth-card ${shake ? 'auth-shake' : ''}`}>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: '#1E293B', margin: '0 0 6px' }}>
            Sign in as Campaigner
          </h2>
          <p style={{ fontSize: 14, color: '#64748B', margin: '0 0 24px' }}>
            Access your campaign dashboard and donor insights.
          </p>

          {error && <div className="auth-alert" style={{ marginBottom: 16 }}>{error}</div>}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="auth-field">
              <label className="auth-label">Email</label>
              <div className="auth-input-wrap">
                <FiMail className="auth-input-icon" />
                <input id="username" type="email" className="auth-input" placeholder="your@email.com"
                  value={form.username} onChange={handleChange} required />
              </div>
            </div>

            <div className="auth-field">
              <label className="auth-label">Password</label>
              <div className="auth-input-wrap">
                <FiLock className="auth-input-icon" />
                <input id="password" type={showPw ? 'text' : 'password'} className="auth-input auth-input--has-right"
                  placeholder="Your password" value={form.password} onChange={handleChange} required />
                <button type="button" className="auth-input-icon-right" onClick={() => setShowPw(p => !p)}>
                  {showPw ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <div className="auth-row">
              <label className="auth-check-row">
                <input type="checkbox" /> Keep me signed in
              </label>
              <a href="#" className="auth-link auth-link--green">Forgot password?</a>
            </div>

            <button type="submit" className="auth-btn auth-btn--green" disabled={loading}>
              {loading ? 'Please wait...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="auth-divider" style={{ margin: '16px 0' }}>or</div>
          <button className="auth-btn auth-btn--google">
            <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#4285F4" d="M44.5 20H24v8.5h11.8C34.7 33.9 30.1 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 5.1 29.6 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21c10.5 0 20-7.6 20-21 0-1.4-.1-2.7-.5-4z"/></svg>
            Continue with Google
          </button>
        </div>

        <div style={{ marginTop: 20, textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>
            New to HopeRaise? <Link to="/creator/register" className="auth-link auth-link--green">Create a campaigner account →</Link>
          </p>
          <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>
            Are you a donor? <Link to="/donor/login" className="auth-link">Sign in here →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
