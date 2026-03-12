import React from 'react';
import './ComplaintCard.css';

const ComplaintCard = ({ type, data }) => {
  // Render minimal card for "My Complaints"
  if (type === 'minimal') {
    return (
      <div className="complaint-card minimal">
        <div className="minimal-icon-wrapper">
           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
        </div>
        <div className="minimal-content">
          <h4 className="minimal-title">{data.title}</h4>
          <p className="minimal-subtitle">{data.subtitle}</p>
        </div>
      </div>
    );
  }

  // Render full card for "Nearby Issues"
  return (
    <div className="complaint-card full">
      <div className="full-image-container">
        {data.imageType === 'garbage' ? (
           <div className="card-image-placeholder garbage-bg"></div>
        ) : (
           <div className="card-image-placeholder graffiti-bg"></div>
        )}
      </div>
      
      <div className="full-content-container">
        <div className="full-header">
           <span className={`status-badge ${data.status.toLowerCase().replace(' ', '-')}`}>
             {data.status}
           </span>
           <span className="distance-text">{data.distance}</span>
        </div>
        
        <h4 className="full-title">{data.title}</h4>
        <p className="full-description">{data.description}</p>
        
        <div className="full-footer">
          {data.status === 'RESOLVED' ? (
             <span className="footer-icon resolved-icon">
               <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
             </span>
          ) : (
             <span className="footer-icon upvote-icon">
               <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>
             </span>
          )}
          <span className="footer-text">{data.footerText}</span>
        </div>
      </div>
    </div>
  );
};

export default ComplaintCard;
