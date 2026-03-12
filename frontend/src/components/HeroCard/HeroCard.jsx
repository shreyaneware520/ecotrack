import React from 'react';
import './HeroCard.css';

const HeroCard = () => {
  return (
    <div className="hero-card-container">
      <div className="hero-card">
        <div className="hero-content">
          <div className="hero-text-area">
            <h1 className="hero-title">Help keep your city clean</h1>
            <p className="hero-subtitle">See something? Report it in seconds.</p>
          </div>
          <div className="hero-icon">
            {/* Folder/Box with lines icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="9" y1="9" x2="15" y2="9"></line>
              <line x1="9" y1="13" x2="15" y2="13"></line>
            </svg>
          </div>
        </div>
        <button className="report-btn">
          <span className="btn-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
               <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
               <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            </svg>
          </span>
          Report Waste Issue
        </button>
      </div>
    </div>
  );
};

export default HeroCard;
