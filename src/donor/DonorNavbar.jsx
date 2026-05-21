import { useState } from "react";
import { NavLink, useNavigate, Routes, Route } from "react-router-dom";
import { useAuth } from "../contextapi/AuthContext";
import {
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
  FiHome,
  FiSearch,
  FiHeart,
  FiFileText,
  FiEdit,
} from "react-icons/fi";

import DonorDashboard from "./DonorDashboard";
import BrowseCampaigns from "./BrowseCampaigns";
import MyDonations from "./MyDonations";
import TransactionHistory from "./TransactionHistory";
import DonorProfile from "./DonorProfile";
import UpdateProfile from "./UpdateProfile";

import "./donorcss/DonorNavbar.css";

export default function DonorNavBar() {
  const navigate = useNavigate();
  const { setIsDonorLoggedIn } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleLogout() {
    sessionStorage.clear();
    setIsDonorLoggedIn(false);
    navigate("/donor/login", { replace: true });
  }

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <div className="donor-app-container">
      <nav className={`donor-navbar ${isMenuOpen ? "open" : ""}`}>
        <div className="donor-sidebar-header">
          <div className="donor-logo">
            <span className="donor-logo-icon">❤️</span>
            <span className="donor-logo-text">HopeRaise Donor</span>
          </div>
          <button className="donor-sidebar-close" onClick={toggleMenu}>
            <FiX />
          </button>
        </div>

        <ul className="donor-nav-links">
          <li>
            <NavLink to="/donor/dashboard" onClick={() => setIsMenuOpen(false)}>
              <FiHome className="donor-nav-icon" />
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/donor/browse" onClick={() => setIsMenuOpen(false)}>
              <FiSearch className="donor-nav-icon" />
              Browse Campaigns
            </NavLink>
          </li>
          <li>
            <NavLink to="/donor/mydonations" onClick={() => setIsMenuOpen(false)}>
              <FiHeart className="donor-nav-icon" />
              My Donations
            </NavLink>
          </li>
          <li>
            <NavLink to="/donor/transactions" onClick={() => setIsMenuOpen(false)}>
              <FiFileText className="donor-nav-icon" />
              Transaction History
            </NavLink>
          </li>
          <li>
            <NavLink to="/donor/profile" onClick={() => setIsMenuOpen(false)}>
              <FiUser className="donor-nav-icon" />
              Profile
            </NavLink>
          </li>
          <li>
            <NavLink to="/donor/update" onClick={() => setIsMenuOpen(false)}>
              <FiEdit className="donor-nav-icon" />
              Update Profile
            </NavLink>
          </li>
        </ul>

        <div className="donor-user-section">
          <div className="donor-user-info">
            <FiUser className="donor-user-icon" />
            <span>Donor</span>
          </div>
          <button className="donor-logout-btn" onClick={handleLogout}>
            <FiLogOut />
            Logout
          </button>
        </div>
      </nav>

      {isMenuOpen && <div className="donor-overlay" onClick={toggleMenu}></div>}

      <div className="donor-content">
        <button className="donor-menu-toggle" onClick={toggleMenu}>
          {isMenuOpen ? (
            <>
              <FiX />
              Close Menu
            </>
          ) : (
            <>
              <FiMenu />
              Menu
            </>
          )}
        </button>

        <main className="donor-main-content">
          <Routes>
            <Route path="/donor/dashboard" element={<DonorDashboard />} />
            <Route path="/donor/browse" element={<BrowseCampaigns />} />
            <Route path="/donor/mydonations" element={<MyDonations />} />
            <Route path="/donor/transactions" element={<TransactionHistory />} />
            <Route path="/donor/profile" element={<DonorProfile />} />
            <Route path="/donor/update" element={<UpdateProfile />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}