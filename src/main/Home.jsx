import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import heroImage from '../assets/crowdfunding-hero.png';
import './css/Home.css';

// ── Count-up hook ──────────────────────────────────────────────
function useCountUp(target, duration = 2000, started = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);
  return count;
}

// ── Intersection observer hook ─────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ── Testimonials data ──────────────────────────────────────────
const testimonials = [
  { quote: "HopeRaise helped me fund my daughter's surgery in just 3 weeks. The transparency and support were incredible.", name: 'Priya Sharma', role: 'Donor, Mumbai', initials: 'PS', color: '#4F46E5' },
  { quote: "I launched my education campaign and raised ₹8 lakhs. The platform is so easy to use and the community is amazing.", name: 'Rahul Verma', role: 'Campaign Creator, Delhi', initials: 'RV', color: '#7C3AED' },
  { quote: "Donating through HopeRaise feels safe and meaningful. I can track exactly where my money goes.", name: 'Anita Nair', role: 'Donor, Bangalore', initials: 'AN', color: '#06B6D4' },
  { quote: "Our NGO raised funds for 200 children's education. HopeRaise made it possible with zero hassle.", name: 'Suresh Patel', role: 'NGO Founder, Ahmedabad', initials: 'SP', color: '#10B981' },
  { quote: "The real-time progress tracking kept our donors engaged throughout the campaign. Highly recommend!", name: 'Meera Iyer', role: 'Campaign Creator, Chennai', initials: 'MI', color: '#F97316' },
];

// ── Campaign data ──────────────────────────────────────────────
const campaigns = [
  { title: 'Help Build a School in Rural Rajasthan', creator: 'Amit Kumar', avatar: 'AK', raised: 450000, goal: 600000, days: 12, category: 'Education', catColor: '#4F46E5', catBg: '#EDE9FE', img: heroImage },
  { title: 'Medical Aid for Cancer Patient Sunita', creator: 'Sunita Devi', avatar: 'SD', raised: 280000, goal: 500000, days: 8, category: 'Health', catColor: '#EF4444', catBg: '#FEF2F2', img: heroImage },
  { title: 'Green Startup: Solar Kits for Villages', creator: 'Rohan Mehta', avatar: 'RM', raised: 175000, goal: 300000, days: 21, category: 'Business', catColor: '#F97316', catBg: '#FFF7ED', img: heroImage },
];

export default function Home() {
  const navigate = useNavigate();

  // Stats section
  const [statsRef, statsInView] = useInView(0.3);
  const raised = useCountUp(12, 2000, statsInView);
  const donors = useCountUp(50000, 2000, statsInView);
  const camps = useCountUp(1200, 2000, statsInView);
  const trust = useCountUp(98, 2000, statsInView);

  // How it works tab
  const [activeTab, setActiveTab] = useState('creator');

  // Carousel
  const [carouselIdx, setCarouselIdx] = useState(0);
  const carouselRef = useRef(null);
  const trackRef = useRef(null);
  const pauseRef = useRef(false);

  // Calculate pixel offset per card (1/3 of container width)
  const getOffset = () => {
    if (!carouselRef.current) return 0;
    const cardW = carouselRef.current.offsetWidth / 3;
    return carouselIdx * cardW;
  };

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${getOffset()}px)`;
    }
  }, [carouselIdx]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!pauseRef.current) setCarouselIdx(i => (i + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Scroll-reveal for sections
  const [featRef, featInView] = useInView(0.1);
  const [catRef, catInView] = useInView(0.1);
  const [campRef, campInView] = useInView(0.1);
  const [howRef, howInView] = useInView(0.1);
  const [testRef, testInView] = useInView(0.1);
  const [ctaRef, ctaInView] = useInView(0.1);

  // Progress bar animation
  const [progRef, progInView] = useInView(0.2);

  const creatorSteps = [
    { num: 1, icon: '👤', title: 'Sign Up', text: 'Create your free account in minutes' },
    { num: 2, icon: '📝', title: 'Create Campaign', text: 'Set your goal, story and images' },
    { num: 3, icon: '📣', title: 'Share & Promote', text: 'Spread the word to your network' },
    { num: 4, icon: '💰', title: 'Receive Funds', text: 'Get funds directly to your account' },
  ];
  const donorSteps = [
    { num: 1, icon: '🔍', title: 'Browse Campaigns', text: 'Explore causes that inspire you' },
    { num: 2, icon: '❤️', title: 'Choose a Cause', text: 'Pick a campaign close to your heart' },
    { num: 3, icon: '🔒', title: 'Donate Securely', text: 'Give safely with bank-level security' },
    { num: 4, icon: '📊', title: 'Track Impact', text: 'See your donation make a difference' },
  ];

  return (
    <div className="hr-page">

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="hr-hero">
        <div className="hr-hero__bg-blob hr-hero__bg-blob--1" />
        <div className="hr-hero__bg-blob hr-hero__bg-blob--2" />
        <div className="hr-hero__bg-blob hr-hero__bg-blob--3" />
        <div className="hr-container hr-hero__inner">
          <div className="hr-hero__left">
            <span className="hr-pill hr-hero__badge">🌍 Trusted by 50,000+ donors</span>
            <h1 className="hr-hero__heading hr-anim-fadeup" style={{ '--delay': '0.1s' }}>
              Raise Hope.<br />Change Lives.
            </h1>
            <p className="hr-hero__sub hr-anim-fadeup" style={{ '--delay': '0.25s' }}>
              <span className="hr-hero__sub-accent">Together, anything is possible.</span>
            </p>
            <p className="hr-hero__body hr-anim-fadeup" style={{ '--delay': '0.35s' }}>
              HopeRaise empowers creators to launch meaningful campaigns for Education, Health, Business, and more — with complete transparency and real impact.
            </p>
            <div className="hr-hero__btns hr-anim-fadeup" style={{ '--delay': '0.45s' }}>
              <button className="hr-btn hr-btn--primary" onClick={() => navigate('/donor/login')}>Start Donating ♥</button>
              <button className="hr-btn hr-btn--outline" onClick={() => navigate('/creator/login')}>Launch Campaign 🚀</button>
            </div>
            <div className="hr-hero__trust hr-anim-fadeup" style={{ '--delay': '0.55s' }}>
              ✅ ₹12Cr+ Raised &nbsp;|&nbsp; 👥 50K+ Donors &nbsp;|&nbsp; 🎯 1,200+ Campaigns
            </div>
          </div>
          <div className="hr-hero__right">
            <div className="hr-hero__card-wrap">
              <img src={heroImage} alt="Community helping each other" className="hr-hero__img" />
              <div className="hr-hero__chip hr-hero__chip--tl">
                <span className="hr-chip-dot" />🎓 1,200 Campaigns
              </div>
              <div className="hr-hero__chip hr-hero__chip--br">
                💚 ₹12Cr Raised
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ────────────────────────────────────────── */}
      <section className="hr-stats" ref={statsRef}>
        <div className="hr-container hr-stats__inner">
          {[
            { val: `₹${raised} Cr+`, label: 'Raised' },
            { val: `${donors.toLocaleString()}+`, label: 'Donors' },
            { val: `${camps.toLocaleString()}+`, label: 'Campaigns' },
            { val: `${trust}%`, label: 'Trust Score' },
          ].map((s, i) => (
            <div className="hr-stats__item" key={i}>
              <span className="hr-stats__num">{s.val}</span>
              <span className="hr-stats__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────── */}
      <section className="hr-section hr-features" ref={featRef}>
        <div className="hr-container">
          <div className={`hr-section__head hr-reveal ${featInView ? 'hr-reveal--in' : ''}`}>
            <h2 className="hr-section__title">Why Choose HopeRaise?</h2>
            <div className="hr-section__line" />
            <p className="hr-section__sub">Everything you need to fundraise with confidence</p>
          </div>
          <div className="hr-features__grid">
            {[
              { icon: '📢', title: 'Launch Campaigns', desc: 'Start fundraising in minutes with goal tracking and visual progress bars.', highlight: false },
              { icon: '💝', title: 'Secure Donations', desc: 'Donors give safely with real-time updates and complete financial transparency.', highlight: true },
              { icon: '📈', title: 'Track Progress', desc: 'Monitor contributions live with beautiful analytics and progress dashboards.', highlight: false },
              { icon: '👥', title: 'Community Impact', desc: 'Build a network of changemakers and share your success story.', highlight: false },
              { icon: '🛡️', title: 'Trust & Security', desc: 'Bank-level encryption protects every transaction and donor record.', highlight: false },
              { icon: '🌐', title: 'Global Reach', desc: 'Connect with donors worldwide and make cross-border impact possible.', highlight: false },
            ].map((f, i) => (
              <div
                key={i}
                className={`hr-feat-card hr-reveal ${featInView ? 'hr-reveal--in' : ''} ${f.highlight ? 'hr-feat-card--highlight' : ''}`}
                style={{ '--stagger': `${i * 0.1}s` }}
              >
                <div className="hr-feat-card__icon">{f.icon}</div>
                <h3 className="hr-feat-card__title">{f.title}</h3>
                <p className="hr-feat-card__desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ───────────────────────────────────────── */}
      <section className="hr-section hr-categories" ref={catRef}>
        <div className="hr-container">
          <div className={`hr-section__head hr-reveal ${catInView ? 'hr-reveal--in' : ''}`}>
            <h2 className="hr-section__title">Support Causes That Matter</h2>
            <div className="hr-section__line" />
          </div>
          <div className="hr-cat__grid">
            {[
              { icon: '🎓', label: 'Education', bg: '#EDE9FE', color: '#4F46E5', border: '#4F46E5' },
              { icon: '🏥', label: 'Health & Medical', bg: '#FEF2F2', color: '#EF4444', border: '#EF4444' },
              { icon: '💼', label: 'Business & Startup', bg: '#FFF7ED', color: '#F97316', border: '#F97316' },
              { icon: '🧒', label: 'Orphan & Child Care', bg: '#F0FDF4', color: '#10B981', border: '#10B981' },
              { icon: '🌱', label: 'Environment', bg: '#F0FDF4', color: '#22C55E', border: '#22C55E' },
              { icon: '🤝', label: 'Community', bg: '#EFF6FF', color: '#3B82F6', border: '#3B82F6' },
            ].map((c, i) => (
              <div
                key={i}
                className={`hr-cat-card hr-reveal ${catInView ? 'hr-reveal--in' : ''}`}
                style={{ '--stagger': `${i * 0.08}s`, '--cat-bg': c.bg, '--cat-color': c.color, '--cat-border': c.border }}
              >
                <span className="hr-cat-card__icon">{c.icon}</span>
                <span className="hr-cat-card__label">{c.label}</span>
              </div>
            ))}
          </div>
          <div className="hr-cat__more">
            <a href="#" className="hr-cat__link">View All Campaigns →</a>
          </div>
        </div>
      </section>

      {/* ── CAMPAIGNS ────────────────────────────────────────── */}
      <section className="hr-section hr-campaigns" ref={campRef}>
        <div className="hr-container">
          <div className={`hr-campaigns__head hr-reveal ${campInView ? 'hr-reveal--in' : ''}`}>
            <h2 className="hr-section__title" style={{ textAlign: 'left' }}>Featured Campaigns</h2>
            <a href="#" className="hr-cat__link">View All →</a>
          </div>
          <div className="hr-camp__grid" ref={progRef}>
            {campaigns.map((c, i) => {
              const pct = Math.round((c.raised / c.goal) * 100);
              return (
                <div
                  key={i}
                  className={`hr-camp-card hr-reveal ${campInView ? 'hr-reveal--in' : ''}`}
                  style={{ '--stagger': `${i * 0.12}s` }}
                >
                  <div className="hr-camp-card__img-wrap">
                    <img src={c.img} alt={c.title} className="hr-camp-card__img" />
                    <span className="hr-pill hr-camp-card__cat" style={{ background: c.catBg, color: c.catColor }}>{c.category}</span>
                  </div>
                  <div className="hr-camp-card__body">
                    <h3 className="hr-camp-card__title">{c.title}</h3>
                    <div className="hr-camp-card__creator">
                      <span className="hr-avatar" style={{ background: c.catColor }}>{c.avatar}</span>
                      <span>by {c.creator}</span>
                    </div>
                    <div className="hr-camp-card__prog-row">
                      <span className="hr-camp-card__pct">{pct}%</span>
                    </div>
                    <div className="hr-prog-bar">
                      <div
                        className="hr-prog-bar__fill"
                        style={{ width: progInView ? `${pct}%` : '0%' }}
                      />
                    </div>
                    <div className="hr-camp-card__stats">
                      <span><strong>₹{(c.raised / 100000).toFixed(1)}L</strong> <span className="hr-muted">of ₹{(c.goal / 100000).toFixed(1)}L</span></span>
                      <span className="hr-muted">⏱ {c.days} days left</span>
                    </div>
                    <button className="hr-btn hr-btn--primary hr-btn--full" onClick={() => navigate('/donor/login')}>Donate Now</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section className="hr-section hr-how" ref={howRef}>
        <div className="hr-container">
          <div className={`hr-section__head hr-reveal ${howInView ? 'hr-reveal--in' : ''}`}>
            <h2 className="hr-section__title">How HopeRaise Works</h2>
            <div className="hr-section__line" />
          </div>
          <div className="hr-how__tabs">
            {['creator', 'donor'].map(t => (
              <button
                key={t}
                className={`hr-how__tab ${activeTab === t ? 'hr-how__tab--active' : ''}`}
                onClick={() => setActiveTab(t)}
              >
                {t === 'creator' ? 'For Creators' : 'For Donors'}
              </button>
            ))}
          </div>
          <div className={`hr-how__steps hr-reveal ${howInView ? 'hr-reveal--in' : ''}`}>
            {(activeTab === 'creator' ? creatorSteps : donorSteps).map((s, i, arr) => (
              <div className="hr-how__step-wrap" key={i}>
                <div className="hr-how__step">
                  <div className="hr-how__num">{s.num}</div>
                  <div className="hr-how__step-icon">{s.icon}</div>
                  <h4 className="hr-how__step-title">{s.title}</h4>
                  <p className="hr-how__step-text">{s.text}</p>
                </div>
                {i < arr.length - 1 && <div className="hr-how__arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="hr-section hr-test" ref={testRef}>
        <div className="hr-container">
          <div className={`hr-section__head hr-reveal ${testInView ? 'hr-reveal--in' : ''}`}>
            <h2 className="hr-section__title">What Our Community Says</h2>
            <div className="hr-section__line" />
          </div>
          <div
            className="hr-carousel"
            ref={carouselRef}
            onMouseEnter={() => { pauseRef.current = true; }}
            onMouseLeave={() => { pauseRef.current = false; }}
          >
            <div
              className="hr-carousel__track"
              ref={trackRef}
            >
              {[...testimonials, ...testimonials].map((t, i) => (
                <div className="hr-test-card" key={i}>
                  <span className="hr-test-card__quote">"</span>
                  <p className="hr-test-card__text">{t.quote}</p>
                  <div className="hr-test-card__bottom">
                    <span className="hr-avatar" style={{ background: t.color, width: 44, height: 44, fontSize: 15 }}>{t.initials}</span>
                    <div>
                      <div className="hr-test-card__name">{t.name}</div>
                      <div className="hr-muted" style={{ fontSize: 13 }}>{t.role}</div>
                      <div className="hr-test-card__stars">★★★★★</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="hr-carousel__dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`hr-carousel__dot ${carouselIdx % testimonials.length === i ? 'hr-carousel__dot--active' : ''}`}
                onClick={() => setCarouselIdx(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────── */}
      <section className="hr-cta" ref={ctaRef}>
        <div className={`hr-container hr-cta__inner hr-reveal ${ctaInView ? 'hr-reveal--in' : ''}`}>
          <div className="hr-cta__left">
            <h2 className="hr-cta__heading">Ready to Make a Difference?</h2>
            <p className="hr-cta__sub">Join thousands of donors and creators building a better world together.</p>
            <div className="hr-cta__btns">
              <button className="hr-btn hr-btn--white" onClick={() => navigate('/donor/login')}>Start Donating</button>
              <button className="hr-btn hr-btn--outline-white" onClick={() => navigate('/creator/login')}>Launch a Campaign</button>
            </div>
          </div>
          <div className="hr-cta__right">
            <div className="hr-cta__illus">
              <span style={{ fontSize: 80 }}>🌍</span>
              <div className="hr-cta__illus-card">
                <span>💚</span> Campaign Funded!<br />
                <small>₹5,00,000 raised</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer className="hr-footer">
        <div className="hr-container hr-footer__grid">
          <div className="hr-footer__brand">
            <div className="hr-footer__logo">
              <span className="hr-logo-icon">H</span>
              <span className="hr-footer__logo-text">HopeRaise</span>
            </div>
            <p className="hr-footer__tagline">Connect. Give. Change.</p>
            <div className="hr-footer__socials">
              {['𝕏', '📸', '💼', '📘'].map((s, i) => (
                <a key={i} href="#" className="hr-footer__social">{s}</a>
              ))}
            </div>
          </div>
          <div className="hr-footer__col">
            <h4 className="hr-footer__col-head">Quick Links</h4>
            {['Home', 'About Us', 'Campaigns', 'How It Works', 'Blog'].map(l => (
              <a key={l} href="#" className="hr-footer__link">{l}</a>
            ))}
          </div>
          <div className="hr-footer__col">
            <h4 className="hr-footer__col-head">Support</h4>
            {['FAQ', 'Contact Us', 'Report a Campaign', 'Privacy Policy', 'Terms of Service'].map(l => (
              <a key={l} href="#" className="hr-footer__link">{l}</a>
            ))}
          </div>
          <div className="hr-footer__col">
            <h4 className="hr-footer__col-head">Stay Updated</h4>
            <input className="hr-footer__input" type="email" placeholder="Your email address" />
            <button className="hr-btn hr-btn--primary" style={{ marginTop: 10, width: '100%' }}>Subscribe</button>
          </div>
        </div>
        <div className="hr-footer__divider" />
        <div className="hr-container hr-footer__bottom">
          <span>© 2025 HopeRaise. All rights reserved.</span>
          <span style={{ color: '#06B6D4' }}>Made with ♥ for Change</span>
        </div>
      </footer>
    </div>
  );
}
