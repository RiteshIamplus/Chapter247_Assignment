'use client';

import React from 'react';

const DemoCredentials = () => {
  return (
    <div style={{
      background: '#f9fafb',
      padding: '1.5rem',
      borderTop: '1px solid #e5e7eb',
      fontSize: '0.9rem'
    }}>
      <h3 style={{ fontWeight: 600, marginBottom: '0.5rem', color: '#374151' }}>Demo Credentials:</h3>
      <div style={{ color: '#4b5563' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Username:</span> <span style={{ fontFamily: 'monospace' }}>kminchelle</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Password:</span> <span style={{ fontFamily: 'monospace' }}>0lelplR</span>
        </div>
        <div style={{ marginTop: 8, fontSize: '0.8rem', color: '#6b7280' }}>
          Or try: <span style={{ fontFamily: 'monospace' }}>emilys</span> / <span style={{ fontFamily: 'monospace' }}>atuny0</span>
        </div>
      </div>
    </div>
  );
};

export default DemoCredentials;
