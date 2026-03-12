import React from 'react';
import './CleanlinessScore.css';

const CleanlinessScore = ({ score = 84 }) => {
  return (
    <div className="score-card-container">
      <div className="score-card">
        <div className="score-icon-wrapper">
          <span className="star-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </span>
        </div>
        
        <h3 className="score-title">CLEANLINESS SCORE</h3>
        
        <div className="score-value">
          <span className="score-big">{score}</span>
          <span className="score-small">/100</span>
        </div>
        
        <div className="score-progress-container">
          <div className="score-progress-track">
            <div 
              className="score-progress-fill" 
              style={{ width: `${score}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CleanlinessScore;
