import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Home from '../pages/Home/Home';
import Login from '../pages/Login/Login';
import ReportIssue from '../pages/ReportIssue/ReportIssue';
import ComplaintDetails from '../pages/ComplaintDetails/ComplaintDetails';
import ComplaintHistory from '../pages/ComplaintHistory/ComplaintHistory';
import Splash from '../pages/Splash/Splash';

import UserLayout from '../layouts/UserLayout';
import DashboardLayout from '../layouts/DashboardLayout';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Splash />} />
        
        <Route element={<UserLayout />}>
          <Route path="/login" element={<Login />} />
        </Route>
        
        <Route element={<DashboardLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/report" element={<ReportIssue />} />
          <Route path="/details" element={<ComplaintDetails />} />
          <Route path="/details/:id" element={<ComplaintDetails />} />
          <Route path="/history" element={<ComplaintHistory />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
