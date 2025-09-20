import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import FileConverter from './components/FileConverter';
import Pricing from './pages/Pricing';
import Updates from './pages/Updates';
import Guides from './pages/Guides';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<FileConverter />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/guides" element={<Guides />} />
            <Route path="/updates" element={<Navigate to="/guides" replace />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;