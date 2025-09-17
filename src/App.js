import React from 'react';
import { Routes, Route } from 'react-router-dom'; // 1. Import Routes and Route
import LandingPage from './pages/LandingPage';
import SignInPage from './pages/SignInPage';
import './App.css';
import CreateAccountPage from './pages/CreateAccountPage';
import AccountSettingsPage from './pages/AccountSettingsPage';

function App() {
  return (
    <div className="App">
      <Routes> {/* 2. This container holds all your routes */}
        <Route path="/" element={<LandingPage />} /> 
        <Route path="/signin" element={<SignInPage />} /> 
        <Route path="/create-account" element={<CreateAccountPage />} /> 
        <Route path="/settings" element={<AccountSettingsPage />} /> 
      </Routes>
    </div>
  );
}

export default App;