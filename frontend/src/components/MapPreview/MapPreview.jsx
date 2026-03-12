import React from 'react';
import './MapPreview.css';

const MapPreview = () => {
  return (
    <div className="map-preview-container">
      <div className="map-header">
        <h3 className="section-title">Nearby Activity</h3>
        <a href="#map" className="view-link">View Map</a>
      </div>
      
      <div className="map-card">
        <div className="map-image-container">
           {/* Used a placeholder gradient/image style for the map */}
           <div className="map-background"></div>
           
           {/* Pin Marker */}
           <div className="map-pin">
             <div className="pin-head">
               <div className="pin-dot"></div>
             </div>
             <div className="pin-point"></div>
           </div>
           
           {/* Placeholders for map labels like the image */}
           <span className="map-label label-1">
             <span className="label-icon-purple">
               <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
             </span>
             Fantastic Caverns
           </span>
           <span className="map-label label-2">13</span>
           <span className="map-label label-3">160</span>
        </div>
      </div>
      
      <p className="map-footer-text">12 complaints resolved in your area this week</p>
    </div>
  );
};

export default MapPreview;
