import React, { useState } from 'react';
import './CreateAccountPage.css'; // Make sure to link the correct CSS file

const CreateAccountPage = () => {
  const [isAgency, setIsAgency] = useState(''); // State for radio buttons

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted!');
  };

  return (
    <div className="create-account-container">
      <div className="create-account-wrapper">
        <h1 className="create-account-heading">
          Create your<br />PopX account
        </h1>

        <form className="create-account-form" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="form-group-floating">
            <input 
              type="text" 
              id="fullName" 
              placeholder=" " 
              className="form-input-floating" 
              required 
            />
            <label htmlFor="fullName">Full Name*</label>
          </div>

          {/* Phone Number */}
          <div className="form-group-floating">
            <input 
              type="tel" // Use type="tel" for phone numbers
              id="phoneNumber" 
              placeholder=" " // Placeholder for example
              className="form-input-floating" 
              required 
            />
            <label htmlFor="phoneNumber">Phone number*</label>
          </div>

          {/* Email Address */}
          <div className="form-group-floating">
            <input 
              type="email" 
              id="emailAddress" 
              placeholder=" " 
              className="form-input-floating" 
              required 
            />
            <label htmlFor="emailAddress">Email address*</label>
          </div>

          {/* Password */}
          <div className="form-group-floating">
            <input 
              type="password" 
              id="password" 
              placeholder=" " 
              className="form-input-floating" 
              required 
            />
            <label htmlFor="password">Password*</label>
          </div>

          {/* Company Name (Optional) */}
          <div className="form-group-floating">
            <input 
              type="text" 
              id="companyName" 
              placeholder=" " 
              className="form-input-floating" 
            />
            <label htmlFor="companyName">Company name</label>
          </div>

          {/* Agency Radio Buttons */}
          <div className="form-group-radio">
            <label className="radio-question">Are you an Agency?*</label>
            <div className="radio-options">
              <input 
                type="radio" 
                id="agencyYes" 
                name="isAgency" 
                value="yes" 
                checked={isAgency === 'yes'} 
                onChange={(e) => setIsAgency(e.target.value)} 
                required 
              />
              <label htmlFor="agencyYes">Yes</label>

              <input 
                type="radio" 
                id="agencyNo" 
                name="isAgency" 
                value="no" 
                checked={isAgency === 'no'} 
                onChange={(e) => setIsAgency(e.target.value)} 
              />
              <label htmlFor="agencyNo">No</label>
            </div>
          </div>

          <button type="submit" className="create-account-btn">Create Account</button>
        </form>
      </div>
    </div>
  );
};

export default CreateAccountPage;