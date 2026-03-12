import axios from 'axios';

// Base URL would point to MERN backend, e.g., http://localhost:5000/api
const API_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Mock services for now
export const reportWaste = async (complaintData) => {
  console.log('Reporting waste:', complaintData);
  return { data: { success: true, message: 'Report submitted successfully' } };
};

export const getComplaints = async () => {
  console.log('Fetching complaints...');
  // Mock data
  return { 
    data: [
      { id: '1', title: 'Overflowing Bin', status: 'Pending', date: '2023-11-01', location: 'Main Street', type: 'Garbage' },
      { id: '2', title: 'Plastic Waste in Park', status: 'In Progress', date: '2023-11-02', location: 'Central Park', type: 'Plastic' },
    ] 
  };
};

export const getComplaintDetails = async (id) => {
  console.log(`Fetching details for complaint ${id}...`);
  return {
    data: { id, title: 'Overflowing Bin', status: 'Pending', date: '2023-11-01', location: 'Main Street', type: 'Garbage', notes: 'Smells terrible.' }
  };
};

export default api;
