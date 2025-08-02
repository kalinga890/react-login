import React, { useState } from 'react';
import '../styles/style.css';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please fill in all fields.");
      return;
    }
    alert(`Email: ${email}\nPassword: ${password}`);
  };

  const handleForgotPassword = () => {
    alert("Forgot password clicked!");
    // Optional: Navigate to another page or open a modal
  };

  return (
    <div className="form-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <small>
            <input
              type="checkbox"
              onChange={() => setShowPassword(!showPassword)}
              checked={showPassword}
              id="togglePass"
            />
            <label htmlFor="togglePass" style={{ marginLeft: '6px' }}>
              Show Password
            </label>
          </small>
        </div>

        <div style={{ textAlign: 'right', marginBottom: '1rem' }}>
          <button
            type="button"
            className="link-button"
            onClick={handleForgotPassword}
          >
            Forgot password?
          </button>
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginForm;
