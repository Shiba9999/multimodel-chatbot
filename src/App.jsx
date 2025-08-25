import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import Login from "./pages/Login";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [motionClass, setMotionClass] = useState("content-settled-open");

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) setSidebarOpen(false);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const toggleSidebar = () => {
    setMotionClass(sidebarOpen ? "content-anim-closing" : "content-anim-opening");
    setSidebarOpen(v => !v);
    window.clearTimeout(toggleSidebar.__t);
    toggleSidebar.__t = window.setTimeout(() => {
      setMotionClass(!sidebarOpen ? "content-settled-open" : "content-settled-collapsed");
    }, 360);
  };

  useEffect(() => {
    setMotionClass(sidebarOpen ? "content-settled-open" : "content-settled-collapsed");
  }, [sidebarOpen]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Main dashboard with sidebar */}
        <Route
          path="/"
          element={
            <div className={`app-root ${motionClass} ${sidebarOpen ? "layout-sidebar-open" : "layout-sidebar-collapsed"}`}>
              <div className="main-motion-overlay" />
              <Sidebar open={sidebarOpen} onToggle={toggleSidebar} isMobile={isMobile} />
              <MainContent sidebarOpen={sidebarOpen} onToggleSidebar={toggleSidebar} isMobile={isMobile} />
            </div>
          }
        />
        {/* Login WITHOUT sidebar */}
        <Route path="/login" element={<Login />} />

      </Routes>
    </BrowserRouter>
  );
}
