import React from "react";

export default function HeroSection(){
  return (
    <section className="hero">
      <div className="hero-card">
        <div className="hero-emoji">🧑‍💻</div>
        <h1 className="hero-title">Welcome to Enterprise Multimodal AI Chatbot</h1>
        <p className="hero-sub">Get started by creating your first chat session</p>
        <div className="hero-badges">
          <span className="badge badge-amber">⚡ PDF Image Extraction</span>
          <span className="badge badge-rose">🔴 Smart Image Matching</span>
          <span className="badge badge-blue">🔵 Multiple Sessions</span>
          <span className="badge badge-violet">🎨 DALL‑E Generation</span>
        </div>
      </div>
    </section>
  );
}
