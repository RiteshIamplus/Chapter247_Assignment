'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../src/context/AuthContext';
import LoginHeader from '../../src/components/LoginPage/LoginHeader';
import LoginForm from '../../src/components/LoginPage/LoginForm';
import LoginError from '../../src/components/LoginPage/LoginError';
import DemoCredentials from '../../src/components/LoginPage/DemoCredentials';


export default function LoginPage() {
  const { login, signup, isAuthenticated } = useAuth();
  const router = useRouter();

  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: '',
    firstName: '',
    lastName: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showError, setShowError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      router.push('/tasks');
    }
  }, [isAuthenticated, router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value.trim()
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let result;
      if (isLogin) {
        result = await login({
          username: formData.username.trim(),
          password: formData.password
        });
      } else {
        result = await signup({
          username: formData.username.trim(),
          password: formData.password,
          email: formData.email.trim(),
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim()
        });
      }

      if (result.success) {
        if (result.autoLogin) {
          console.log("Welcome!  You've been successfully logged in.");
          router.push('/tasks');
        } else {
          console.log("Account created! ✅ Please login with your credentials.");
          setError('✅ ' + (result.message || 'User created successfully. Please login.'));
          setIsLogin(true);
        }
      } else {
        setError(result.error);
        setShowError(true);
      }
    } catch (error) {
      setError(error.message || 'An error occurred');
      setShowError(true);
    } finally {
      setLoading(false);
    }
  };

  if (isAuthenticated()) return null;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #dbeafe, #ede9fe, #f3e8ff)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '1rem'
    }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div style={{
          background: 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(15px)',
          borderRadius: '20px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          border: '1px solid rgba(255,255,255,0.3)',
          overflow: 'hidden'
        }}>
          <LoginHeader isLogin={isLogin} />

          {/* Form */}
          <div style={{ padding: '2rem' }}>
            <LoginForm 
              formData={formData}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
              loading={loading}
              isLogin={isLogin}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              onToggleMode={() => {
                setIsLogin(!isLogin);
                setError('');
                setShowError(false);
                setFormData({ username: '', password: '', email: '', firstName: '', lastName: '' });
              }}
            />
            
            <LoginError showError={showError} error={error} />
          </div>

          <DemoCredentials />
        </div>
      </div>
    </div>
  );
}
