import React from "react";

export default function Signup({ compact }){
  return (
    <section className={`auth-wrap ${compact ? "auth-compact" : ""}`}>
      <div className="auth-card">
        <h2 className="auth-title">Create Account</h2>
        <form className="auth-form" onSubmit={(e)=>e.preventDefault()}>
          <label className="auth-label">Full Name</label>
          <input className="auth-input" type="text" placeholder="John Doe" />
          <label className="auth-label">Email</label>
          <input className="auth-input" type="email" placeholder="name@example.com" />
          <label className="auth-label">Password</label>
          <input className="auth-input" type="password" placeholder="••••••••" />
          <button className="auth-submit">Sign up</button>
        </form>
        <p className="auth-hint">Have an account? <a className="auth-link" href="/login">Login</a></p>
      </div>
    </section>
  );
}
