import React from "react";

export default function Login({ compact }){
  return (
    <section className={`auth-wrap ${compact ? "auth-compact" : ""}`}>
      <div className="auth-card">
        <h2 className="auth-title">Login</h2>
        <form className="auth-form" onSubmit={(e)=>e.preventDefault()}>
          <label className="auth-label">Email</label>
          <input className="auth-input" type="email" placeholder="name@example.com" />
          <label className="auth-label">Password</label>
          <input className="auth-input" type="password" placeholder="••••••••" />
          <button className="auth-submit">Login</button>
        </form>
        <p className="auth-hint">No account? <a className="auth-link" href="/signup">Sign up</a></p>
      </div>
    </section>
  );
}
