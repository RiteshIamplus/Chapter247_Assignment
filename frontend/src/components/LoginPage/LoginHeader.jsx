'use client';

import React from 'react';

const LoginHeader = ({ isLogin }) => {
  return (
    <div style={{
      background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <div style={{
        width: 64, height: 64,
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.2)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '0 auto 1rem'
      }}>
        <svg style={{ width: 32, height: 32, color: '#fff' }} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      </div>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>
        {isLogin ? 'Welcome Back! ' : 'Join Us! '}
      </h1>
      <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.95rem' }}>
        {isLogin ? 'Sign in to your account' : 'Create your account'}
      </p>
    </div>
  );
};

export default LoginHeader;
