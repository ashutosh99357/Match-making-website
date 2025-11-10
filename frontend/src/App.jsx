import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.jsx';
import Signup from './pages/Signup.jsx';
import Login from './pages/Login.jsx';
import ProfileEditor from './pages/ProfileEditor.jsx';
import Matches from './pages/Matches.jsx';
import Home from './pages/Home.jsx';

export default function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/profile" element={<ProfileEditor/>} />
          <Route path="/matches" element={<Matches/>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
