import React, { useState } from 'react';
import ComplaintCard from '../../components/ComplaintCard/ComplaintCard';
import './ComplaintHistory.css';

const ComplaintHistory = () => {
  const [filter, setFilter] = useState('All');

  const historyData = [
    { id: '1', title: 'Overflowing Bin', status: 'Pending', type: 'Garbage', date: 'Oct 24, 2023', image: 'https://images.unsplash.com/photo-1595278069441-2f29f80087a1?auto=format&fit=crop&q=80&w=200' },
    { id: '2', title: 'Plastic Waste in Park', status: 'In Progress', type: 'Plastic', date: 'Oct 22, 2023', image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=200' },
    { id: '3', title: 'Street Debris', status: 'Resolved', type: 'Other', date: 'Oct 15, 2023', image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=200' },
    { id: '4', title: 'Dead Animal on Road', status: 'Resolved', type: 'Dead Animal', date: 'Oct 10, 2023', image: 'https://images.unsplash.com/photo-1582218084534-118df0eb91dd?auto=format&fit=crop&q=80&w=200' },
  ];

  const filteredData = filter === 'All' 
    ? historyData 
    : historyData.filter(item => item.status === filter);

  return (
    <div className="history-container">
      <div className="page-header">
        <h2>Complaint History</h2>
        <p>Track the status of your reported waste issues.</p>
      </div>

      <div className="filter-scroll">
        <div className="filter-tabs">
          {['All', 'Pending', 'In Progress', 'Resolved'].map(tab => (
            <button 
              key={tab}
              className={`filter-btn ${filter === tab ? 'active' : ''}`}
              onClick={() => setFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="history-list">
        {filteredData.length > 0 ? (
          filteredData.map(complaint => (
            <ComplaintCard key={complaint.id} complaint={complaint} />
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
              </svg>
            </div>
            <p>No complaints found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplaintHistory;
