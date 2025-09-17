import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Changed from Link to useNavigate
import './SignInPage.css';

const SignInPage = () => {
  // 1. Manage state for email and password inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate(); // Hook for programmatic navigation

  // 2. Function to handle the login logic
  const handleLogin = () => {
    // Check if both fields have a value
    if (email && password) {
      navigate('/settings'); // Navigate if valid
    } else {
      alert('Please fill in both email and password.'); // Show error if not
    }
  };

  return (
    <div className="signin-container">
      <div className="signin-content-wrapper">
        <h1 className="signin-heading">
          Signin to your<br />PopX account
        </h1>
        <p className="signin-description">
          Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
        </p>

        {/* Removed the <form> tag to prevent default submission behavior */}
        <div className="signin-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              placeholder="Enter email address" 
              className="form-input"
              value={email} // Bind value to state
              onChange={(e) => setEmail(e.target.value)} // Update state on change
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              placeholder="Enter password" 
              className="form-input"
              value={password} // Bind value to state
              onChange={(e) => setPassword(e.target.value)} // Update state on change
            />
          </div>

          {/* 3. Changed from Link to a button with logic */}
          <button 
            type="button"
            className="login-btn" 
            onClick={handleLogin}
            disabled={!email || !password} // Button is disabled if fields are empty
          >
            Login
          </button>
        </div>
      </div> 
    </div>
  );
};

export default SignInPage;