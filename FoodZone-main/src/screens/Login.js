import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

export default function Login() {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  let navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    try {
      const response = await fetch("http://localhost:5000/api/loginuser", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: credentials.email,
          password: credentials.password
        })
      });

      const json = await response.json();
      console.log(json);

      if (!json.success) {
        setError("Invalid email or password");
      } 
      if(json.success) {
        localStorage.setItem('userEmail', credentials.email);
        localStorage.setItem('authtoken', json.authtoken);
        navigate("/");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setError("Could not connect to the server");
    } finally {
      setIsLoading(false);
    }
  };

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
    setError("");
  };

  return (
    <div className="login-container-new">
      <div className="login-background-new">
        <div className="login-bg-circle circle-1"></div>
        <div className="login-bg-circle circle-2"></div>
        <div className="login-bg-circle circle-3"></div>
      </div>
      
      <div className="login-card-new">
        <div className="login-header-new">
          <div className="logo-container-new">
            <span className="logo-icon-new">🍔</span>
            <h1 className="logo-text-new">FoodZone</h1>
          </div>
          <h2 className="welcome-text-new">Welcome Back!</h2>
          <p className="subtext-new">Sign in to access your account</p>
          {error && <div className="error-message-new">{error}</div>}
        </div>
        
        <form onSubmit={handleSubmit} className="login-form-new">
          <div className="form-group-new">
            <label htmlFor="email" className="input-label-new">Email Address</label>
            <div className="input-container-new">
              <input
                type="email"
                id="email"
                name="email"
                value={credentials.email}
                onChange={onChange}
                required
                autoComplete="username"
                className="input-field-new"
                placeholder="Enter your email"
              />
              <span className="input-icon-new">✉️</span>
            </div>
          </div>

          <div className="form-group-new">
            <label htmlFor="password" className="input-label-new">Password</label>
            <div className="input-container-new">
              <input
                type="password"
                id="password"
                name="password"
                value={credentials.password}
                onChange={onChange}
                required
                autoComplete="current-password"
                className="input-field-new"
                placeholder="Enter your password"
              />
              <span className="input-icon-new">🔒</span>
            </div>
          </div>

          <div className="form-options-new">
            <label className="remember-me-new">
              <input type="checkbox" className="checkbox-new" />
              <span className="remember-text-new">Remember me</span>
            </label>
            <Link to="/forgot-password" className="forgot-password-new">Forgot password?</Link>
          </div>

          <button type="submit" className="login-button-new" disabled={isLoading}>
            {isLoading ? (
              <span className="button-spinner-new"></span>
            ) : (
              "Sign In"
            )}
          </button>

          <div className="register-link-new">
            Don't have an account? <Link to="/createuser" className="signup-link-new">Sign up</Link>
          </div>
        </form>
      </div>
    </div>
  );
}