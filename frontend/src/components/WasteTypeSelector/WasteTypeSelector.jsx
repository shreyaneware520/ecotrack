import React from 'react';
import './WasteTypeSelector.css';

const WasteTypeSelector = ({ selected, onChange }) => {
  const types = ['Plastic', 'Garbage', 'Dead Animal', 'Other'];

  return (
    <div className="waste-type-container">
      <label className="section-label">Waste Type</label>
      <div className="type-grid">
        {types.map((type) => (
          <button
            key={type}
            type="button"
            className={`type-btn ${selected === type ? 'active' : ''}`}
            onClick={() => onChange(type)}
          >
            {type}
          </button>
        ))}
      </div>
    </div>
  );
};

export default WasteTypeSelector;
