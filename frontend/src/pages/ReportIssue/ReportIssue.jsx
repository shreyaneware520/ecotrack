import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UploadImage from '../../components/UploadImage/UploadImage';
import MapView from '../../components/Map/MapView';
import WasteTypeSelector from '../../components/WasteTypeSelector/WasteTypeSelector';
import './ReportIssue.css';

const ReportIssue = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    image: null,
    type: 'Garbage',
    notes: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would upload the form and image via API
    console.log('Submitting report:', formData);
    alert('Waste issue reported successfully!');
    navigate('/history');
  };

  return (
    <div className="report-container">
      <div className="page-header">
        <h2>Report Waste Problem</h2>
        <p>Help us identify and clean up waste in your area.</p>
      </div>

      <form className="report-form" onSubmit={handleSubmit}>
        <div className="section-card card">
          <UploadImage onImageChange={(file) => setFormData({...formData, image: file})} />
        </div>

        <div className="section-card card">
          <WasteTypeSelector 
            selected={formData.type} 
            onChange={(type) => setFormData({...formData, type})} 
          />
        </div>

        <div className="section-card card">
          <label className="section-label">Location</label>
          <div className="map-wrapper map-report">
            <MapView previewOnly={true} />
            <div className="location-text">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.53v.001l.007.003h.001zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" />
              </svg>
              <span>123 Main Street, City Center</span>
            </div>
          </div>
        </div>

        <div className="section-card card">
          <label className="section-label" htmlFor="notes">Additional Notes</label>
          <textarea 
            id="notes"
            className="notes-input" 
            placeholder="Describe the issue (optional)..."
            rows="3"
            value={formData.notes}
            onChange={(e) => setFormData({...formData, notes: e.target.value})}
          ></textarea>
        </div>

        <button type="submit" className="btn-primary submit-btn">
          Submit Complaint
        </button>
      </form>
    </div>
  );
};

export default ReportIssue;
