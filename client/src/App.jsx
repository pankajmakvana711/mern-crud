import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import './App.css';

function AppContent() {
  const [message, setMessage] = useState({ text: '', type: '' });

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => {
      setMessage({ text: '', type: '' });
    }, 4000);
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-brand">
          <Link to="/">User Manager</Link>
        </div>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/add" className="nav-btn btn-primary"> Add User</Link>
        </div>
      </nav>

      {message.text && (
        <div className={`global-message slide-in ${message.type}`}>
          {message.text}
        </div>
      )}

      <main className="app-main fade-in">
        <Routes>
          <Route path="/" element={<UserList showMessage={showMessage} />} />
          <Route path="/add" element={<UserForm showMessage={showMessage} />} />
          <Route path="/edit/:id" element={<UserForm showMessage={showMessage} />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
