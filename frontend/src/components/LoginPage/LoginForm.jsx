'use client';

import React from 'react';

const LoginForm = ({ 
  formData, 
  handleChange, 
  handleSubmit, 
  loading, 
  isLogin, 
  showPassword, 
  setShowPassword,
  onToggleMode
}) => {
  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Username */}
      <div>
        <label style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}>Username</label>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
          placeholder="Enter your username"
          style={{
            width: '100%',
            padding: '12px 14px',
            border: '2px solid #e5e7eb',
            borderRadius: '10px',
            fontSize: '1rem',
            background: '#f9fafb',
            outline: 'none'
          }}
        />
      </div>

      {/* Password */}
      <div>
        <label style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}>Password</label>
        <div style={{ position: 'relative' }}>
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="Enter your password"
            style={{
              width: '100%',
              padding: '12px 40px 12px 14px',
              border: '2px solid #e5e7eb',
              borderRadius: '10px',
              fontSize: '1rem',
              background: '#f9fafb',
              outline: 'none'
            }}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: 'absolute',
              right: 10,
              top: '50%',
              transform: 'translateY(-50%)',
              border: 'none',
              background: 'transparent',
              color: '#9ca3af',
              cursor: 'pointer'
            }}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>

      {/* Signup Fields */}
      {!isLogin && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}>First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                placeholder="First name"
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  background: '#f9fafb',
                  outline: 'none'
                }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                placeholder="Last name"
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  background: '#f9fafb',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              style={{
                width: '100%',
                padding: '12px 14px',
                border: '2px solid #e5e7eb',
                borderRadius: '10px',
                fontSize: '1rem',
                background: '#f9fafb',
                outline: 'none'
              }}
            />
          </div>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        style={{
          width: '100%',
          padding: '12px',
          background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
          border: 'none',
          borderRadius: '10px',
          color: 'white',
          fontSize: '1rem',
          fontWeight: 500,
          cursor: 'pointer',
          boxShadow: '0 5px 15px rgba(59,130,246,0.3)',
          opacity: loading ? 0.7 : 1
        }}
      >
        {loading ? (isLogin ? 'Signing in...' : 'Creating account...') : (isLogin ? 'Sign In' : 'Create Account')}
      </button>

      {/* Toggle Mode */}
      <div style={{ textAlign: 'center' }}>
        <button
          type="button"
          onClick={onToggleMode}
          style={{
            background: 'none',
            border: 'none',
            color: '#2563eb',
            cursor: 'pointer',
            fontWeight: 500,
            marginTop: '10px'
          }}
        >
          {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
        </button>
      </div>
    </form>
  );
};

export default LoginForm;
