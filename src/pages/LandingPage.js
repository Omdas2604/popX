import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-container">
      <div className="content-wrapper">
        <h1>Welcome to PopX</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
        <div className="button-container">
           <Link to="/create-account" className="btn btn-primary">
            Create Account
          </Link>
           <Link to="/signin" className="btn btn-secondary">
            Already Registered? Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;