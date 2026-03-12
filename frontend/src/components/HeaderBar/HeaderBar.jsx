import React from 'react';
import './HeaderBar.css';

const HeaderBar = () => {
  return (
    <header className="header-bar">
      <div className="header-left">
        <div className="avatar">
           <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="User Avatar" />
        </div>
        <div className="user-info">
          <h2 className="user-name">Welcome, Alex</h2>
          <p className="user-location">
            <span className="location-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            </span>
            Springfield, Central
          </p>
        </div>
      </div>
      <div className="header-right">
        <button className="icon-btn search-btn" aria-label="Search">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        </button>
        <button className="icon-btn notification-btn" aria-label="Notifications">
            <span className="notification-dot"></span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
        </button>
      </div>
    </header>
  );
};

export default HeaderBar;
