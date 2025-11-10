import React, { createContext, useEffect, useState } from 'react';
import api from '../api.jsx';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      // optionally fetch profile / user info
      (async () => {
        try {
          const res = await api.get('/profiles/me');
          setUser(res.data);
        } catch (err) {
          // token might be invalid
          console.error(err);
        }
      })();
    } else {
      localStorage.removeItem('token');
      delete api.defaults.headers.common['Authorization'];
      setUser(null);
    }
  }, [token]);

  return (
    <AuthContext.Provider value={{ token, setToken, user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
