'use client';

import React from 'react';

const Header = ({ user, timeRemaining, onSettingsClick, onLogout, todos, completedCount, pendingCount }) => {
  return (
    <div style={{
      background: '#3b82f6',
      color: 'white',
      padding: '2rem 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 1rem',
        position: 'relative'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Welcome section */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div>
                  <h1 style={{
                    fontSize: '1.875rem',
                    fontWeight: 'bold',
                    color: 'white',
                    margin: 0
                  }}>
                    Welcome back, {user?.firstName || user?.username}!
                  </h1>
                  <p style={{
                    color: 'rgba(255,255,255,0.9)',
                    fontSize: '1.125rem',
                    margin: 0
                  }}>
                    Let's get things done today
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                {/* Countdown Timer Display */}
                {timeRemaining && timeRemaining > 0 && (
                  <div style={{
                    background: 'rgba(239, 68, 68, 0.2)',
                    border: '1px solid rgba(252, 165, 165, 0.3)',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '12px',
                    backdropFilter: 'blur(10px)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>
                      Session expires in: <span style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>{Math.ceil(timeRemaining / 1000)}s</span>
                    </span>
                  </div>
                )}
                
                <button
                  onClick={onSettingsClick}
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '12px',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.3)'}
                  onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
                  title="Settings"
                >
                  Settings
                </button>
                <button
                  onClick={onLogout}
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '12px',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.3)'}
                  onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
                >
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* Statistics Cards */}
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
              {/* Total Tasks Card */}
              <div style={{
                background: 'rgba(255,255,255,0.2)',
                backdropFilter: 'blur(15px)',
                borderRadius: '16px',
                padding: '1rem',
                textAlign: 'center',
                border: '1px solid rgba(255,255,255,0.3)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                minHeight: '120px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.25rem' }}>{todos?.length || 0}</div>
                  <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.75rem', fontWeight: '500' }}>Total Tasks</div>
                  <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem', marginTop: '0.25rem' }}>All your tasks</div>
                </div>
              </div>

              {/* Completed Tasks Card */}
              <div style={{
                background: 'rgba(255,255,255,0.2)',
                backdropFilter: 'blur(15px)',
                borderRadius: '16px',
                padding: '1rem',
                textAlign: 'center',
                border: '1px solid rgba(255,255,255,0.3)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                minHeight: '120px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.25rem' }}>{completedCount || 0}</div>
                  <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.75rem', fontWeight: '500' }}>Completed</div>
                  <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem', marginTop: '0.25rem' }}>Great job!</div>
                </div>
              </div>

              {/* Pending Tasks Card */}
              <div style={{
                background: 'rgba(255,255,255,0.2)',
                backdropFilter: 'blur(15px)',
                borderRadius: '16px',
                padding: '1rem',
                textAlign: 'center',
                border: '1px solid rgba(255,255,255,0.3)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                minHeight: '120px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.25rem' }}>{pendingCount || 0}</div>
                  <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.75rem', fontWeight: '500' }}>Pending</div>
                  <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem', marginTop: '0.25rem' }}>Keep going!</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
