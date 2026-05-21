import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { FiUser, FiMail, FiPhone, FiLock, FiEye, FiEyeOff, FiCheck } from 'react-icons/fi';
import '../auth.css';

const API_URL = `${import.meta.env.VITE_API_URL}/donor`;

function getStrength(pw) {
  if (!pw) return 0;
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}
const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
const strengthColors = ['', '#EF4444', '#F59E0B', '#3B82F6', '#10B981'];

const CAUSES = ['🎓 Education','🏥 Health','💼 Business','🧒 Orphan Care','🌱 Environment','🤝 Community'];
const RANGES = ['Under ₹500','₹500–₹2000','₹2000+','No preference'];

export default function DonorRegistration() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '', email: '', mobileno: '', password: '', confirmPassword: '',
    username: '', location: '', gender: 'Other', dob: '2000-01-01',
  });
  const [showPw, setShowPw] = useState(false);
  const [showCpw, setShowCpw] = useState(false);
  const [causes, setCauses] = useState([]);
  const [range, setRange] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const strength = getStrength(form.password);
  const pwMatch = form.password && form.confirmPassword && form.password === form.confirmPassword;

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const toggleCause = (c) => setCauses(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);

  const goStep2 = (e) => {
    e.preventDefault();
    if (!agreed) { setError('Please agree to the Terms of Service.'); return; }
    if (form.password !== form.confirmPassword) { setError('Passwords do not match.'); return; }
    setError('');
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const payload = { ...form, username: form.email };
      await axios.post(`${API_URL}/registration`, payload);
      navigate('/donor/login');
    } catch (err) {
      setError(err.response?.data || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-split">
      {/* ── LEFT PANEL ── */}
      <div className="auth-split__left" style={{ background: 'linear-gradient(160deg,#EDE9FE 0%,#DDD6FE 100%)' }}>
        <span style={{ fontSize: 72 }}>🤲</span>
        <h2 style={{ fontSize: 30, fontWeight: 800, color: '#1E293B', margin: 0 }}>Join as a Donor</h2>
        <p style={{ fontSize: 15, color: '#475569', lineHeight: 1.75, maxWidth: 280, margin: 0 }}>
          Your generosity fuels real change. Sign up to discover campaigns, donate securely, and track your impact.
        </p>
        <div className="auth-panel__benefits">
          {['Browse 1,200+ verified campaigns','100% transparent fund tracking','Instant donation receipts'].map(b => (
            <div key={b} className="auth-panel__benefit">
              <span className="auth-panel__benefit-icon">✓</span>
              <span>{b}</span>
            </div>
          ))}
        </div>
        <div className="auth-panel__avatars">
          {['AK','SR','PM','NJ'].map((a,i) => (
            <span key={i} className="auth-panel__avatar" style={{ background: ['#4F46E5','#7C3AED','#06B6D4','#10B981'][i] }}>{a}</span>
          ))}
          <span className="auth-panel__avatar-text">Join 50,000+ donors already giving</span>
        </div>
      </div>

      {/* ── RIGHT FORM ── */}
      <div className="auth-split__right">
        <Link to="/" className="auth-logo">
          <span className="auth-logo__icon">H</span>
          <span className="auth-logo__text">HopeRaise</span>
        </Link>

        <div className="auth-card" style={{ maxWidth: 500 }}>
          {/* Step indicator */}
          <div className="auth-steps">
            <div className={`auth-step ${step >= 1 ? 'auth-step--active' : ''}`}>
              <span className="auth-step__num">1</span>
              <span className="auth-step__label">Account Info</span>
            </div>
            <div className={`auth-step__line ${step >= 2 ? 'auth-step__line--done' : ''}`} />
            <div className={`auth-step ${step === 2 ? 'auth-step--active' : ''}`}>
              <span className="auth-step__num">2</span>
              <span className="auth-step__label">Preferences</span>
            </div>
          </div>

          {error && <div className="auth-alert" style={{ marginBottom: 16 }}>{error}</div>}

          {step === 1 && (
            <form className="auth-step-panel" onSubmit={goStep2} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="auth-field">
                <label className="auth-label">Full Name</label>
                <div className="auth-input-wrap">
                  <FiUser className="auth-input-icon" />
                  <input id="name" type="text" className="auth-input" placeholder="Your full name"
                    value={form.name} onChange={handleChange} required />
                </div>
              </div>

              <div className="auth-col2">
                <div className="auth-field">
                  <label className="auth-label">Email</label>
                  <div className="auth-input-wrap">
                    <FiMail className="auth-input-icon" />
                    <input id="email" type="email" className="auth-input" placeholder="you@email.com"
                      value={form.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="auth-field">
                  <label className="auth-label">Phone Number</label>
                  <div className="auth-input-wrap">
                    <FiPhone className="auth-input-icon" />
                    <input id="mobileno" type="tel" className="auth-input" placeholder="+91 XXXXX XXXXX"
                      value={form.mobileno} onChange={handleChange} required />
                  </div>
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Password</label>
                <div className="auth-input-wrap">
                  <FiLock className="auth-input-icon" />
                  <input id="password" type={showPw ? 'text' : 'password'} className="auth-input auth-input--has-right"
                    placeholder="Create a password" value={form.password} onChange={handleChange} required />
                  <button type="button" className="auth-input-icon-right" onClick={() => setShowPw(p => !p)}>
                    {showPw ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {form.password && (
                  <>
                    <div className="auth-strength">
                      {[1,2,3,4].map(i => (
                        <div key={i} className="auth-strength__seg"
                          style={{ background: i <= strength ? strengthColors[strength] : undefined }} />
                      ))}
                    </div>
                    <div className="auth-strength__label" style={{ color: strengthColors[strength] }}>
                      {strengthLabels[strength]}
                    </div>
                  </>
                )}
              </div>

              <div className="auth-field">
                <label className="auth-label">Confirm Password</label>
                <div className="auth-input-wrap">
                  <FiLock className="auth-input-icon" />
                  <input id="confirmPassword" type={showCpw ? 'text' : 'password'}
                    className={`auth-input auth-input--has-right ${form.confirmPassword && !pwMatch ? 'auth-input--error' : ''}`}
                    placeholder="Repeat your password" value={form.confirmPassword} onChange={handleChange} required />
                  <button type="button" className="auth-input-icon-right" onClick={() => setShowCpw(p => !p)}>
                    {pwMatch ? <FiCheck color="#10B981" /> : (showCpw ? <FiEyeOff /> : <FiEye />)}
                  </button>
                </div>
              </div>

              <label className="auth-check-row">
                <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
                I agree to the <a href="#" className="auth-link" style={{ margin: '0 3px' }}>Terms of Service</a> and
                <a href="#" className="auth-link" style={{ marginLeft: 3 }}>Privacy Policy</a>
              </label>

              <button type="submit" className="auth-btn auth-btn--primary">Continue →</button>
            </form>
          )}

          {step === 2 && (
            <form className="auth-step-panel" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="auth-field">
                <label className="auth-label">What causes do you care about?</label>
                <div className="auth-pills-grid" style={{ marginTop: 6 }}>
                  {CAUSES.map(c => (
                    <span key={c} className={`auth-pill-sel ${causes.includes(c) ? 'auth-pill-sel--active' : ''}`}
                      onClick={() => toggleCause(c)}>{c}</span>
                  ))}
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Preferred donation range</label>
                <div className="auth-radio-pills" style={{ marginTop: 6 }}>
                  {RANGES.map(r => (
                    <span key={r} className={`auth-radio-pill ${range === r ? 'auth-radio-pill--active' : ''}`}
                      onClick={() => setRange(r)}>{r}</span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="auth-btn auth-btn--ghost" onClick={() => setStep(1)}>← Back</button>
                <button type="submit" className="auth-btn auth-btn--primary" disabled={loading} style={{ flex: 1 }}>
                  {loading ? 'Please wait...' : 'Create My Account 🎉'}
                </button>
              </div>
            </form>
          )}

          <div className="auth-divider" style={{ margin: '16px 0' }}>or sign up with</div>
          <button className="auth-btn auth-btn--google">
            <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#4285F4" d="M44.5 20H24v8.5h11.8C34.7 33.9 30.1 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 5.1 29.6 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21c10.5 0 20-7.6 20-21 0-1.4-.1-2.7-.5-4z"/></svg>
            Continue with Google
          </button>
        </div>

        <div className="auth-footer-link">
          Already a donor? <Link to="/donor/login">Sign in →</Link>
        </div>
      </div>
    </div>
  );
}
