import React from "react";
import { Link } from "react-router-dom";
import Menu from "@mui/icons-material/Menu";
import HeroSection from "./HeroSection";
import ChatInterface from "./ChatInterface";
import FeatureCard from "./FeatureCard";
import Login from "../pages/Login";
import Signup from "../pages/Signup";


export default function MainContent({ sidebarOpen, onToggleSidebar, isMobile, page }){
  const renderBody = () => {
    if (page === "login") return <Login compact />;
    if (page === "signup") return <Signup compact />;
    return (
      <>
        <HeroSection/>
        <ChatInterface/>
        <FeatureCard/>
      </>
    );
  };

  return (
    <div className="main-content">
      {isMobile && (
        <button className="mobile-menu-btn" onClick={onToggleSidebar} aria-label="menu">
          <Menu/>
        </button>
      )}

      {/* Top-right Auth actions bar */}
      <div className="topbar-actions">
        <Link to="/login" className="btn-auth btn-login">Login</Link>
        <Link to="/signup" className="btn-auth btn-signup">Sign up</Link>
      </div>

      <div className="page-wrap">
        {renderBody()}
      </div>
    </div>
  );
}
