import React from 'react';
import './AccountSettingsPage.css'; // Link the CSS file

// Placeholder image URL - replace with a real one if you have it
const profileImageUrl = 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80';

const AccountSettingsPage = () => {
  return (
    <div className="settings-page-container">
      <div className="settings-card">
        <h1 className="settings-header">Account Settings</h1>
        
        <div className="profile-info-section">
          <div className="avatar-container">
            <img src={profileImageUrl} alt="User Avatar" className="avatar-img" />
            <div className="camera-icon-overlay">
              {/* Simple camera emoji or you can use an SVG icon */}
              📷
            </div>
          </div>
          <div className="user-details">
            <p className="user-name">Marry Doe</p>
            <p className="user-email">Marry@Gmail.Com</p>
          </div>
        </div>
        <p className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        <hr className="divider-line" />
      </div>
    </div>
  );
};

export default AccountSettingsPage;