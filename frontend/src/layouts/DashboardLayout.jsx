import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';

const DashboardLayout = () => {
  return (
    <div className="dashboard-layout" style={{ paddingBottom: '70px', minHeight: '100vh', position: 'relative' }}>
      <main className="dashboard-content" style={{ padding: '1rem', maxWidth: '600px', margin: '0 auto' }}>
        <Outlet />
      </main>
      <Navbar />
    </div>
  );
};

export default DashboardLayout;
