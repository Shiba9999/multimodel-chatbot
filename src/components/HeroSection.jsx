import React from "react";


export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container">
        {/* Left Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            Empower Your Workflow with <span>Multimodal AI</span>
          </h1>
          <p className="hero-subtitle">
            Unify your documents, visuals, audio, and video into one intelligent workspace.
            Search, summarize, and generate — seamlessly and securely.
          </p>

          {/* Badges */}
          <div className="badges">
            <span className="badge">📄 Document Insights</span>
            <span className="badge">🧠 Visual Reasoning</span>
            <span className="badge">🗂️ Multi-session Memory</span>
            <span className="badge">🎨 Creative Generation</span>
          </div>

          {/* CTA Buttons */}
          <div className="cta-buttons">
            <button className="btn primary">Try It Now</button>
            <button className="btn secondary">Watch Demo</button>
          </div>
        </div>

        {/* Right Illustration */}
        <div className="hero-illustration">
          <img
            src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg"
            alt="AI Workspace Dashboard Illustration"
            className="hero-image"
          />

        </div>
      </div>
    </section>
  );
}
