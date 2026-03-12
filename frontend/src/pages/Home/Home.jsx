import React from 'react';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import HeroCard from '../../components/HeroCard/HeroCard';
import CleanlinessScore from '../../components/CleanlinessScore/CleanlinessScore';
import ComplaintCard from '../../components/ComplaintCard/ComplaintCard';
import MapPreview from '../../components/MapPreview/MapPreview';
import BottomNavbar from '../../components/BottomNavbar/BottomNavbar';
import './Home.css';

const Home = () => {
  // Temporary mock data for My Complaints section
  const myComplaint = {
    title: 'Overflowing Bin',
    subtitle: 'Submitted 2h ago'
  };

  // Temporary mock data for Nearby Issues section
  const nearbyIssues = [
    {
      id: 1,
      imageType: 'garbage',
      status: 'IN PROGRESS',
      title: 'Illegal Dumping - Oak St',
      description: 'Large furniture and construction debris...',
      footerText: '24 Citizens upvoted',
      distance: '0.4 km away'
    },
    {
      id: 2,
      imageType: 'graffiti',
      status: 'RESOLVED',
      title: 'Graffiti - Main Square',
      description: 'Wall cleaned by municipal team...',
      footerText: 'Verified by 5 citizens',
      distance: '1.2 km away'
    }
  ];

  return (
    <div className="home-container">
      <HeaderBar />
      
      <main className="home-content">
        <HeroCard />
        <CleanlinessScore score={84} />
        
        {/* My Complaints Section */}
        <section className="dashboard-section">
          <div className="section-header">
            <h3 className="section-title">My Complaints</h3>
            <span className="badge-pill filter-badge">3 Active</span>
          </div>
          <ComplaintCard type="minimal" data={myComplaint} />
        </section>
        
        {/* Nearby Activity Section (Map) */}
        <MapPreview />
        
        {/* Nearby Issues Section */}
        <section className="dashboard-section">
          <div className="section-header">
            <h3 className="section-title">Nearby Issues</h3>
          </div>
          <div className="issues-list">
            {nearbyIssues.map(issue => (
              <ComplaintCard key={issue.id} type="full" data={issue} />
            ))}
          </div>
        </section>
        
        {/* Extra spacing at the bottom so the last item isn't hidden behind the fixed navbar */}
        <div className="bottom-spacing"></div>
      </main>

      <BottomNavbar />
    </div>
  );
};

export default Home;
