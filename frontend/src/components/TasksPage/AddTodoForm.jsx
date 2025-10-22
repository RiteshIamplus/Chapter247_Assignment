'use client';

import React from 'react';

const AddTodoForm = ({ newTodo, setNewTodo, handleAddTodo, loading }) => {
  return (
    <div>
      <div style={{
        background: 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(15px)',
        borderRadius: '16px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        border: '1px solid rgba(255,255,255,0.3)',
        padding: '2rem',
        transition: 'all 0.3s ease'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#3b82f6', margin: 0 }}>Add New Task</h2>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <input
            type="text"
            placeholder="What needs to be done today?"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()}
            style={{
              flex: 1,
              padding: '0.75rem 1rem',
              border: '2px solid #e5e7eb',
              borderRadius: '12px',
              outline: 'none',
              backgroundColor: '#f9fafb',
              transition: 'all 0.2s ease',
              fontSize: '1rem'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#3b82f6';
              e.target.style.boxShadow = '0 0 0 4px rgba(59, 130, 246, 0.2)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e5e7eb';
              e.target.style.boxShadow = 'none';
            }}
          />
          <button
            onClick={handleAddTodo}
            disabled={loading}
            style={{
              background: loading ? '#9ca3af' : '#3b82f6',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '12px',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: '0 4px 14px rgba(0,0,0,0.1)',
              transition: 'all 0.2s ease',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.5 : 1
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.target.style.background = '#2563eb';
                e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.15)';
                e.target.style.transform = 'translateY(-2px)';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.target.style.background = '#3b82f6';
                e.target.style.boxShadow = '0 4px 14px rgba(0,0,0,0.1)';
                e.target.style.transform = 'translateY(0)';
              }
            }}
          >
            {loading ? 'Adding...' : 'Add Task'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddTodoForm;
