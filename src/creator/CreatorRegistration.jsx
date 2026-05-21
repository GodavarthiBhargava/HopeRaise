import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { FiUser, FiMail, FiPhone, FiLock, FiEye, FiEyeOff, FiGlobe, FiCheck } from 'react-icons/fi';
import '../auth.css';

const API_URL = `${import.meta.env.VITE_API_URL}/creator`;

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

const CATEGORIES = ['🎓 Education','🏥 Health','💼 Business','🧒 Orphan Care','🌱 Environment','🤝 Community'];

export default function CreatorRegistration() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '', email: '', mobileno: '', password: '', confirmPassword: '',
    orgName: '', orgType: '', website: '', bio: '', registered: '',
    regNumber: '', goalRange: '', hearAbout: '', username: '',
  });
  const [photoPreview, setPhotoPreview] = useState(null);
  const [showPw, setShowPw] = useState(false);
  const [showCpw, setShowCpw] = useState(false);
  const [category, setCategory] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const strength = getStrength(form.password);
  const pwMatch = form.password && form.confirmPassword && form.password === form.confirmPassword;

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (file) setPhotoPreview(URL.createObjectURL(file));
  };

  const next = (e) => {
    e.preventDefault();
    if (step === 1 && form.password !== form.confirmPassword) {
      setError('Passwords do not match.'); return;
    }
    setError('');
    setStep(s => s + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) { setError('Please agree to the Creator Terms.'); return; }
    setLoading(true);
    setError('');
    try {
      const payload = {
        name: form.name,
        email: form.email,
        username: form.email,
        password: form.password,
      };
      await axios.post(`${API_URL}/register`, payload);
      navigate('/creator/login');
    } catch (err) {
      setError(err.response?.data || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const stepClass = (n) => {
    if (step > n) return 'auth-step--done-green';
    if (step === n) return 'auth-step--active-green';
    return '';
  };
  const lineClass = (n) => step > n ? 'auth-step__line--done-green' : '';

  return (
    <div className="auth-split">
      {/* ── LEFT PANEL ── */}
      <div className="auth-split__left" style={{ background: 'linear-gradient(160deg,#ECFDF5 0%,#D1FAE5 100%)' }}>
        <span style={{ fontSize: 72 }}>🚀</span>
        <h2 style={{ fontSize: 30, fontWeight: 800, color: '#1E293B', margin: 0 }}>Launch Your Campaign</h2>
        <p style={{ fontSize: 15, color: '#475569', lineHeight: 1.75, maxWidth: 280, margin: 0 }}>
          Turn your idea into impact. Create your campaign in minutes and connect with thousands of donors ready to support you.
        </p>
        <div className="auth-panel__benefits">
          {['Campaign live in under 10 minutes','Goal tracking + real-time analytics','Direct bank transfer of funds'].map(b => (
            <div key={b} className="auth-panel__benefit">
              <span className="auth-panel__benefit-icon" style={{ background: '#059669' }}>✓</span>
              <span>{b}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 12, color: '#64748B', marginTop: 8 }}>
          🔒 Verified by HopeRaise &nbsp;|&nbsp; 💳 Secure payouts &nbsp;|&nbsp; 📞 Dedicated support
        </p>
      </div>

      {/* ── RIGHT FORM ── */}
      <div className="auth-split__right">
        <Link to="/" className="auth-logo">
          <span className="auth-logo__icon">H</span>
          <span className="auth-logo__text">HopeRaise</span>
        </Link>

        <div className="auth-card" style={{ maxWidth: 520 }}>
          {/* Step bar */}
          <div className="auth-steps">
            {['Personal Info','Organization','Campaign Type'].map((label, i) => (
              <>
                <div key={label} className={`auth-step ${stepClass(i + 1)}`}>
                  <span className="auth-step__num">{step > i + 1 ? '✓' : i + 1}</span>
                  <span className="auth-step__label">{label}</span>
                </div>
                {i < 2 && <div key={`line-${i}`} className={`auth-step__line ${lineClass(i + 1)}`} />}
              </>
            ))}
          </div>

          {error && <div className="auth-alert" style={{ marginBottom: 16 }}>{error}</div>}

          {/* ── STEP 1 ── */}
          {step === 1 && (
            <form className="auth-step-panel" onSubmit={next} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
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
                  <label className="auth-label">Phone</label>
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
                    placeholder="Repeat password" value={form.confirmPassword} onChange={handleChange} required />
                  <button type="button" className="auth-input-icon-right" onClick={() => setShowCpw(p => !p)}>
                    {pwMatch ? <FiCheck color="#10B981" /> : (showCpw ? <FiEyeOff /> : <FiEye />)}
                  </button>
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Profile Photo</label>
                <div className="auth-upload">
                  {photoPreview
                    ? <img src={photoPreview} className="auth-upload__preview" alt="preview" />
                    : <><span>📷</span> Upload profile photo</>}
                  <input type="file" accept="image/*" onChange={handlePhoto} />
                </div>
              </div>

              <button type="submit" className="auth-btn auth-btn--green">Next →</button>
            </form>
          )}

          {/* ── STEP 2 ── */}
          {step === 2 && (
            <form className="auth-step-panel" onSubmit={next} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="auth-field">
                <label className="auth-label">Organization / Campaign Name</label>
                <input id="orgName" type="text" className="auth-input auth-input--no-icon"
                  placeholder="Your org or campaign name" value={form.orgName} onChange={handleChange} required />
              </div>

              <div className="auth-field">
                <label className="auth-label">Organization Type</label>
                <select id="orgType" className="auth-select" value={form.orgType} onChange={handleChange} required>
                  <option value="">Select type</option>
                  {['Individual','NGO','Startup','School/College','Hospital','Other'].map(o => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div className="auth-field">
                <label className="auth-label">Website URL <span style={{ color: '#94A3B8', fontWeight: 400 }}>(optional)</span></label>
                <div className="auth-input-wrap">
                  <FiGlobe className="auth-input-icon" />
                  <input id="website" type="url" className="auth-input" placeholder="https://yoursite.com"
                    value={form.website} onChange={handleChange} />
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Short Bio</label>
                <textarea id="bio" className="auth-textarea" rows={4}
                  placeholder="Briefly describe yourself or your organization..."
                  maxLength={300} value={form.bio} onChange={handleChange} />
                <div className="auth-char-count">{form.bio.length}/300</div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Legally Registered?</label>
                <div className="auth-radio-pills">
                  {['Yes, legally registered','No, individual project'].map(r => (
                    <span key={r} className={`auth-radio-pill ${form.registered === r ? 'auth-radio-pill--active' : ''}`}
                      onClick={() => setForm(f => ({ ...f, registered: r }))}>{r}</span>
                  ))}
                </div>
                {form.registered === 'Yes, legally registered' && (
                  <div className="auth-slide-in" style={{ marginTop: 10 }}>
                    <input id="regNumber" type="text" className="auth-input auth-input--no-icon"
                      placeholder="GST / Registration Number" value={form.regNumber} onChange={handleChange} />
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="auth-btn auth-btn--ghost" onClick={() => setStep(1)}>← Back</button>
                <button type="submit" className="auth-btn auth-btn--green" style={{ flex: 1 }}>Next →</button>
              </div>
            </form>
          )}

          {/* ── STEP 3 ── */}
          {step === 3 && (
            <form className="auth-step-panel" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="auth-field">
                <label className="auth-label">Primary cause category</label>
                <div className="auth-pills-grid" style={{ marginTop: 6 }}>
                  {CATEGORIES.map(c => (
                    <span key={c} className={`auth-pill-sel ${category === c ? 'auth-pill-sel--active' : ''}`}
                      style={category === c ? { background: '#059669', borderColor: '#059669' } : {}}
                      onClick={() => setCategory(c)}>{c}</span>
                  ))}
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Typical campaign goal range</label>
                <select id="goalRange" className="auth-select" value={form.goalRange} onChange={handleChange} required>
                  <option value="">Select range</option>
                  {['Under ₹50,000','₹50K–₹5L','₹5L–₹50L','₹50L+'].map(o => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div className="auth-field">
                <label className="auth-label">How did you hear about us?</label>
                <select id="hearAbout" className="auth-select" value={form.hearAbout} onChange={handleChange} required>
                  <option value="">Select</option>
                  {['Social Media','Friend/Referral','Google Search','NGO Network','Other'].map(o => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <label className="auth-check-row">
                <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
                I agree to HopeRaise <a href="#" className="auth-link auth-link--green" style={{ margin: '0 3px' }}>Creator Terms</a> and Code of Conduct
              </label>

              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="auth-btn auth-btn--ghost" onClick={() => setStep(2)}>← Back</button>
                <button type="submit" className="auth-btn auth-btn--green" disabled={loading} style={{ flex: 1 }}>
                  {loading ? 'Please wait...' : 'Create Campaigner Account 🚀'}
                </button>
              </div>
            </form>
          )}
        </div>

        <div style={{ marginTop: 20, textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>
            Already have an account? <Link to="/creator/login" className="auth-link auth-link--green">Sign in →</Link>
          </p>
          <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>
            Looking to donate instead? <Link to="/donor/registration" className="auth-link">Register as donor →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
