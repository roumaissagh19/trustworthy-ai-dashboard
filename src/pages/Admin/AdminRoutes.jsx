import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import MainDashboard from './MainDashboard';
import ManageDomains from './ManageDomains';
import UserRatings from './UserRatings';
import ManageUsers from './ManageUsers'
const AdminRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="stats" element={<MainDashboard />} />
        <Route path="domains" element={<ManageDomains />} />
        <Route path="ratings" element={<UserRatings />} />
        <Route path="users" element={<ManageUsers />} />
      </Route>
    </Routes>
  );
};

export default AdminRoutes;