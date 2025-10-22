'use client';

import React from 'react';

const LoginError = ({ showError, error }) => {
  if (!showError) return null;

  return (
    <div style={{
      background: '#fee2e2',
      borderLeft: '4px solid #f87171',
      borderRadius: '8px',
      padding: '0.8rem 1rem',
      fontSize: '0.9rem',
      color: '#991b1b'
    }}>
      {error}
    </div>
  );
};

export default LoginError;
