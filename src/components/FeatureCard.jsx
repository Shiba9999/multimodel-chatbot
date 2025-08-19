import React from "react";

const items = [
  ["📄","Process PDF Documents"],
  ["🖼️","Analyze Images"],
  ["🎵","Handle Audio Files"],
  ["🎬","Process Video Content"],
  ["💬","Multi‑turn Conversations"],
  ["🎨","Generate Images"],
];

export default function FeatureCard(){
  return (
    <section className="features">
      <div className="features-head">
        <span style={{fontSize:22}}>🚀</span>
        <div className="features-title">What You Can Do</div>
      </div>
      <div className="features-grid">
        {items.map(([icon,label])=>(
          <div key={label} className="feature-card">
            <span className="feature-icn">{icon}</span>
            <span className="feature-label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
