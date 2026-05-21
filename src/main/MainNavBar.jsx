import { useState, useEffect, useRef } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';

import Home from './Home';
import Contact from './Contact';
import NotFound from './NotFound';
import DonorLogin from '../donor/DonorLogin';
import DonorRegistration from '../donor/DonorRegistration';
import AdminLogin from '../admin/AdminLogin';
import CreatorLogin from '../creator/Creatorlogin';
import CreatorRegistration from '../creator/CreatorRegistration';

import './maincss/style.css';

export default function MainNavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setLoginOpen(false);
  }, [location]);

  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setLoginOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="hr-app">
      <nav className={`hr-nav ${scrolled ? 'hr-nav--scrolled' : ''}`}>
        <div className="hr-nav__inner">
          {/* Logo */}
          <Link to="/" className="hr-nav__logo">
            <span className="hr-nav__logo-icon">H</span>
            <span className="hr-nav__logo-text">HopeRaise</span>
          </Link>

          {/* Desktop links */}
          <ul className="hr-nav__links">
            <li><Link to="/" className="hr-nav__link">Home</Link></li>
            <li><Link to="/campaigns" className="hr-nav__link">Campaigns</Link></li>
            <li><Link to="/how-it-works" className="hr-nav__link">How It Works</Link></li>
            <li><Link to="/donor/registration" className="hr-nav__link">Donor SignUp</Link></li>

            {/* Login dropdown */}
            <li className="hr-nav__drop" ref={dropRef}>
              <button
                className="hr-nav__link hr-nav__drop-btn"
                onClick={() => setLoginOpen(o => !o)}
              >
                Login <span className={`hr-nav__caret ${loginOpen ? 'hr-nav__caret--open' : ''}`}>▾</span>
              </button>
              {loginOpen && (
                <ul className="hr-nav__drop-menu">
                  <li><Link to="/donor/login" className="hr-nav__drop-item">Donor</Link></li>
                  <li><Link to="/creator/login" className="hr-nav__drop-item">Creator</Link></li>
                  <li><Link to="/admin/login" className="hr-nav__drop-item">Admin</Link></li>
                </ul>
              )}
            </li>

            <li><Link to="/contact" className="hr-nav__link">Contact</Link></li>
          </ul>

          {/* CTA */}
          <Link to="/creator/register" className="hr-nav__cta">Start a Campaign</Link>

          {/* Hamburger */}
          <button className="hr-nav__burger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
            <span className={`hr-nav__burger-line ${menuOpen ? 'hr-nav__burger-line--open' : ''}`} />
          </button>
        </div>

        {/* Mobile panel */}
        <div className={`hr-nav__mobile ${menuOpen ? 'hr-nav__mobile--open' : ''}`}>
          <Link to="/" className="hr-nav__mob-link">Home</Link>
          <Link to="/campaigns" className="hr-nav__mob-link">Campaigns</Link>
          <Link to="/how-it-works" className="hr-nav__mob-link">How It Works</Link>
          <Link to="/donor/registration" className="hr-nav__mob-link">Donor SignUp</Link>
          <div className="hr-nav__mob-group">
            <span className="hr-nav__mob-label">Login as</span>
            <Link to="/donor/login" className="hr-nav__mob-link hr-nav__mob-link--indent">Donor</Link>
            <Link to="/creator/login" className="hr-nav__mob-link hr-nav__mob-link--indent">Creator</Link>
            <Link to="/admin/login" className="hr-nav__mob-link hr-nav__mob-link--indent">Admin</Link>
          </div>
          <Link to="/contact" className="hr-nav__mob-link">Contact</Link>
          <Link to="/creator/register" className="hr-nav__cta" style={{ marginTop: 8 }}>Start a Campaign</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/campaigns" element={<Home />} />
        <Route path="/how-it-works" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/donor/login" element={<DonorLogin />} />
        <Route path="/donor/registration" element={<DonorRegistration />} />
        <Route path="/creator/login" element={<CreatorLogin />} />
        <Route path="/creator/register" element={<CreatorRegistration />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
