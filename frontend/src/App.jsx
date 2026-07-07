import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './AuthContext';
import Login from './pages/Login';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminDashboard from './pages/AdminDashboard';

const ProtectedRoute = ({ children, role }) => {
    const { user, loading } = useContext(AuthContext);
    if (loading) return <div className="flex h-screen items-center justify-center">Loading...</div>;
    if (!user) return <Navigate to="/login" />;
    if (role && user.role !== role) return <Navigate to="/" />;
    return children;
};

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route 
                    path="/patient/dashboard" 
                    element={<ProtectedRoute role="Patient"><PatientDashboard /></ProtectedRoute>} 
                />
                <Route 
                    path="/doctor/dashboard" 
                    element={<ProtectedRoute role="Doctor"><DoctorDashboard /></ProtectedRoute>} 
                />
                <Route 
                    path="/admin/dashboard" 
                    element={<ProtectedRoute role="Admin"><AdminDashboard /></ProtectedRoute>} 
                />
                <Route path="/" element={<Navigate to="/login" />} />
            </Routes>
        </Router>
    );
};

const Root = () => (
    <AuthProvider>
        <App />
    </AuthProvider>
);

export default Root;
