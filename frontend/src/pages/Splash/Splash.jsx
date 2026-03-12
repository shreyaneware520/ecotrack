import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Splash.css';

const Splash = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Navigate to home after 3 seconds
    const timer = setTimeout(() => {
      navigate('/home');
    }, 3000);

    // Progress bar animation
    const interval = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(oldProgress + (100 / (3000 / 50)), 100);
      });
    }, 50);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [navigate]);

  return (
    <div className="splash-container">
      {/* Background Skyline (Simulated with gradient/shape or pseudo-element in CSS) */}
      <div className="skyline-bg"></div>

      <div className="splash-content">
        {/* Status Area (Top Right Placeholder for mobile icons if needed, or leave empty) */}
        
        {/* Central Graphic Area */}
        <div className="graphic-container">
          {/* Ripple Rings */}
          <div className="ripple ripple-1"></div>
          <div className="ripple ripple-2"></div>
          <div className="ripple ripple-3"></div>

          {/* Floating Badges */}
          <div className="badge badge-urban">
            <span className="badge-icon icon-building"></span>
            URBAN
          </div>
          <div className="badge badge-clean">
            <span className="badge-icon icon-leaf"></span>
            CLEAN
          </div>

          {/* Core Icon */}
          <div className="core-icon-container">
             <div className="waste-icon-illustration">
                <div className="bin-body"></div>
                <div className="bin-lid"></div>
                <div className="clock-badge">
                  <div className="clock-hand"></div>
                </div>
                <div className="bin-shadow"></div>
             </div>
          </div>
        </div>

        {/* Text Details Area */}
        <div className="text-container">
          <h1 className="brand-title">Ecotrack</h1>
          <div className="brand-subtitle-container">
             <span className="subtitle-line left"></span>
             <h2 className="brand-subtitle">SMART WASTE<br/>MONITORING</h2>
             <span className="subtitle-line right"></span>
          </div>
          <p className="brand-description">Smart Waste Monitoring for Cleaner<br/>Cities</p>
        </div>

        {/* Progress Bar & Footer */}
        <div className="bottom-container">
           <div className="progress-track">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              ></div>
           </div>
           
           <div className="footer-cert">
             <span className="cert-shield-icon"></span>
             <p>MUNICIPAL STANDARD CERTIFIED</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Splash;
