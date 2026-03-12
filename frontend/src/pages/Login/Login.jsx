import React from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

const Login = () => {
  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1 className="brand-title">Antigravity</h1>
          <p className="brand-subtitle">Smart Waste Monitoring</p>
        </div>
        
        <form className="login-form">
          <div className="input-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" />
          </div>
          <button type="button" className="btn-primary login-btn">Login</button>
        </form>

        <div className="divider">
          <span>or</span>
        </div>

        <button className="btn-google">
          Continue with Google
        </button>
        
        <Link to="/" className="btn-guest">
          Continue as Guest
        </Link>
      </div>
    </div>
  );
};

export default Login;
