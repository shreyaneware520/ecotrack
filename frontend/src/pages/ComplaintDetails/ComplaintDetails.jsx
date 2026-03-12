import React from 'react';
import { useParams, Link } from 'react-router-dom';
import MapView from '../../components/Map/MapView';
import ComplaintTimeline from '../../components/Timeline/ComplaintTimeline';
import './ComplaintDetails.css';

const ComplaintDetails = () => {
  const { id } = useParams();
  
  // Mock data for display
  const complaint = {
    id: id || 'TKT-8932',
    title: 'Overflowing Public Bin',
    type: 'Garbage',
    status: 'Cleaning',
    date: 'Oct 24, 2023 at 10:30 AM',
    location: '123 Main Street, Central Park Area',
    description: 'The bin has been overflowing for two days, scattering trash across the sidewalk.',
    image: 'https://images.unsplash.com/photo-1595278069441-2f29f80087a1?auto=format&fit=crop&q=80&w=400'
  };

  return (
    <div className="details-container">
      <div className="details-header">
        <Link to="/history" className="back-btn">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
          </svg>
          Back
        </Link>
        <div className="ticket-id">Ticket #{complaint.id}</div>
      </div>

      <div className="image-section card">
        <img src={complaint.image} alt={complaint.title} className="detail-image" />
        <div className="badge-row">
          <span className="type-badge">{complaint.type}</span>
          <span className="status-badge status-cleaning">{complaint.status}</span>
        </div>
      </div>

      <div className="info-section card">
        <h2 className="detail-title">{complaint.title}</h2>
        <p className="detail-date">{complaint.date}</p>
        
        <div className="detail-description">
          <p>{complaint.description}</p>
        </div>

        <div className="location-info">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.53v.001l.007.003h.001zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" />
          </svg>
          <span>{complaint.location}</span>
        </div>
      </div>

      <div className="status-section card">
        <h3>Processing Status</h3>
        <ComplaintTimeline currentStatus={complaint.status} />
      </div>

      <div className="map-section card">
        <h3>Location Map</h3>
        <div className="details-map-wrapper">
          <MapView previewOnly={true} />
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetails;
