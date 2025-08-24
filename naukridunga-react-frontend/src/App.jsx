import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import JobListPage from './pages/JobListPage';
import AdminPanelPage from './pages/AdminPanelPage';
// import ProtectedRoute from './components/ProtectedRoute';

function App() {
  // TODO: Add authentication state
  // const isAuthenticated = false;
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<JobListPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/admin" element={<AdminPanelPage />} />
          {/* <Route path="/dashboard" element={<ProtectedRoute isAuthenticated={isAuthenticated}><DashboardPage /></ProtectedRoute>} /> */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
