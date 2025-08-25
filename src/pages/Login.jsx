import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

export default function Login({ compact }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);
    toast.success("Login successful!", { position: "top-right", autoClose: 1000 });
    setTimeout(() => {
      navigate("/");
    }, 2100);
  };

  return (
    <section className={`auth-wrap ${compact ? "auth-compact" : ""}`}>
      <div className="auth-card">
        <h2 className="auth-title">Login</h2>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="auth-label">Email</label>
          <input 
            className="auth-input" 
            type="email" 
            placeholder="name@example.com" 
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <label className="auth-label">Password</label>
          <input 
            className="auth-input" 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button className="auth-submit" type="submit">Login</button>
        </form>

      </div>
    </section>
  );
}
