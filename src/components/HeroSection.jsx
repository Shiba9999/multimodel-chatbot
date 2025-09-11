import React from "react";
import { useSelector } from 'react-redux';

export default function HeroSection() {
  const uploadedFiles = useSelector((state) => state.files.uploadedFiles);
  const isUploading = useSelector((state) => state.files.isUploading);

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

          {/* Uploaded Files Display */}
          {uploadedFiles.length > 0 && (
            <div className="uploaded-files-section" style={{ 
              background: "#f8f9fa", 
              padding: "16px", 
              borderRadius: "8px", 
              margin: "16px 0",
              border: "1px solid #e9ecef"
            }}>
              <h3 style={{ margin: "0 0 12px 0", fontSize: "16px", color: "#495057" }}>
                📁 Active Files ({uploadedFiles.length})
              </h3>
              <div className="files-grid" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="file-item" style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px 12px",
                    background: "white",
                    borderRadius: "6px",
                    borderLeft: "4px solid #28a745"
                  }}>
                    <span className="file-name" style={{ fontSize: "14px", fontWeight: 500 }}>
                      {file.filename}
                    </span>
                    <span 
                      className={`file-status ${file.status}`}
                      style={{ 
                        fontSize: "12px", 
                        color: file.status === 'completed' ? "#28a745" : "#6c757d",
                        fontWeight: 500
                      }}
                    >
                      {file.status}
                    </span>
                  </div>
                ))}
              </div>
              {isUploading && (
                <div style={{ marginTop: "8px", fontSize: "12px", color: "#6c757d" }}>
                  ⏳ Processing files...
                </div>
              )}
            </div>
          )}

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
