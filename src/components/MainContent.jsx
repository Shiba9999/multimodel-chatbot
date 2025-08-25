import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Menu from "@mui/icons-material/Menu";
import HeroSection from "./HeroSection";
import ChatInterface from "./ChatInterface";
import FeatureCard from "./FeatureCard";
import Login from "../pages/Login";
import Button from '@mui/material/Button';

export default function MainContent({ sidebarOpen, onToggleSidebar, isMobile, page }) {
  const location = useLocation();
  const navigate = useNavigate();

  // Check if user is logged in by looking for email in localStorage
  const userEmail = localStorage.getItem("userEmail");

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userPassword");
    toast.info("Logged out successfully!", { position: "top-right", autoClose: 2000 });
    navigate("/login");
  };

  const renderBody = () => {
    if (page === "login") return <Login compact />;
    return (
      <>
        <HeroSection />
        <ChatInterface />
        <FeatureCard />
      </>
    );
  };

  return (
    <div className="main-content">
      {isMobile && (
        <button className="mobile-menu-btn" onClick={onToggleSidebar} aria-label="menu">
          <Menu />
        </button>
      )}

      {/* Top-right actions bar */}
      {location.pathname !== "/login" && (
        <div className="topbar-actions">
          {userEmail ? (
            <>
              <span className="user-email">{userEmail}</span>
              <Button
                variant="outlined"
                color="primary"
                size="small"
                style={{ marginLeft: "16px", textTransform: "none", borderRadius: "6px", fontWeight: 500 }}
                onClick={handleLogout}
              >
                Logout
              </Button>
            </>
          ) : (
            <Link to="/login" className="btn-auth btn-login">Login</Link>
          )}
        </div>
      )}

      <div className="page-wrap">
        {renderBody()}
      </div>
    </div>
  );
}
