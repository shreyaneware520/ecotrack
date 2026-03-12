import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

import homeIcon from '../../assets/icons/home.svg';
import reportIcon from '../../assets/icons/report.svg';
import historyIcon from '../../assets/icons/history.svg';
import profileIcon from '../../assets/icons/profile.svg';

const Navbar = () => {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
        <img src={homeIcon} alt="Home" className="nav-icon" />
        <span>Home</span>
      </NavLink>
      <NavLink to="/report" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
        <div className="nav-item-report-wrapper">
          <div className="nav-item-report">
            <img src={reportIcon} alt="Report" className="nav-icon report-icon" />
          </div>
        </div>
        <span>Report</span>
      </NavLink>
      <NavLink to="/history" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
        <img src={historyIcon} alt="History" className="nav-icon" />
        <span>History</span>
      </NavLink>
      <NavLink to="/login" className="nav-item">
        <img src={profileIcon} alt="Profile" className="nav-icon" />
        <span>Profile</span>
      </NavLink>
    </nav>
  );
};

export default Navbar;
