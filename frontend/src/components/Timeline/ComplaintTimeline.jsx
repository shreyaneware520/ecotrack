import React from 'react';
import './ComplaintTimeline.css';

const ComplaintTimeline = ({ currentStatus }) => {
  const steps = [
    { title: 'Reported', status: 'Reported' },
    { title: 'Verified', status: 'Verified' },
    { title: 'Assigned', status: 'Assigned' },
    { title: 'Cleaning', status: 'Cleaning' },
    { title: 'Resolved', status: 'Resolved' }
  ];

  // Helper to determine step states
  const getStepState = (index) => {
    const currentIndex = steps.findIndex(s => s.status.toLowerCase() === currentStatus.toLowerCase()) || 0;
    if (index < currentIndex) return 'completed';
    if (index === currentIndex) return 'current';
    return 'pending';
  };

  return (
    <div className="timeline-container">
      {steps.map((step, index) => {
        const state = getStepState(index);
        return (
          <div key={step.status} className={`timeline-step ${state}`}>
            <div className="step-indicator">
              <div className="step-dot">
                {state === 'completed' && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              {index < steps.length - 1 && <div className="step-line"></div>}
            </div>
            <div className="step-content">
              <p className="step-title">{step.title}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ComplaintTimeline;
