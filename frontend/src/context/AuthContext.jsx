'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check for stored auth data on mount
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000/api';
      console.log('Login attempt with API base:', apiBase);
      console.log('Login credentials:', credentials);
      
      const response = await fetch(`${apiBase}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();
      console.log('Login response status:', response.status);
      console.log('Login response data:', data);

      if (response.ok) {
        setToken(data.token);
        setUser(data);
        
        // Store in localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data));
        
        return { success: true, data };
      } else {
        return { success: false, error: data.error || 'Login failed' };
      }
    } catch (error) {
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const signup = async (userData) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000/api'}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok) {
        // Check if we got authentication data (token) from signup
        if (data.token) {
          // Auto-login successful
          setToken(data.token);
          setUser(data);
          localStorage.setItem('token', data.token);
          localStorage.setItem('user', JSON.stringify(data));
          return { success: true, data, autoLogin: true };
        } else {
          // User created but no auto-login, return success without login
          return { success: true, data, autoLogin: false, message: 'User created successfully. Please login with your credentials.' };
        }
      } else {
        return { success: false, error: data.error || 'Signup failed' };
      }
    } catch (error) {
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Don't remove settings on logout if stay signed in is enabled
    const staySignedIn = localStorage.getItem('staySignedIn');
    if (staySignedIn !== 'true') {
      localStorage.removeItem('timeoutDuration');
      localStorage.removeItem('staySignedIn');
    }
    router.push('/login');
  };

  const updateUserSettings = async (settings) => {
    try {
      // In a real app, you'd save this to your backend
      // For now, we'll just update localStorage
      localStorage.setItem('timeoutDuration', settings.timeoutDuration.toString());
      localStorage.setItem('staySignedIn', settings.staySignedIn.toString());
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to update settings' };
    }
  };

  const isAuthenticated = () => {
    return !!token && !!user;
  };

  const value = {
    user,
    token,
    loading,
    login,
    signup,
    logout,
    isAuthenticated,
    updateUserSettings,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
