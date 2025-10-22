'use client';

import React from 'react';

const TodoItem = ({ todo, onToggle, onEdit, onDelete }) => {
  return (
    <div>
      <div style={{
        background: 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(15px)',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        border: '1px solid rgba(255,255,255,0.3)',
        padding: '1rem',
        minHeight: '140px',
        transition: 'all 0.3s ease'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Task content */}
          <div>
            <p style={{
              fontSize: '0.875rem',
              fontWeight: '600',
              color: todo.completed ? '#6b7280' : '#111827',
              textDecoration: todo.completed ? 'line-through' : 'none',
              transition: 'all 0.2s ease',
              margin: 0
            }}>
              {todo.todo}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '0.25rem 0.5rem',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontWeight: '500',
                backgroundColor: '#f3f4f6',
                color: '#4b5563'
              }}>
                ID: {todo.id}
              </span>
              {todo.completed && (
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '9999px',
                  fontSize: '0.75rem',
                  fontWeight: '500',
                  backgroundColor: '#dcfce7',
                  color: '#166534'
                }}>
                  Completed
                </span>
              )}
            </div>
          </div>
          
          {/* Action buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <button
              onClick={() => onToggle(todo.id, todo.completed)}
              className={`flex items-center space-x-1 px-2 py-1 text-xs font-medium rounded-lg border transition-all duration-200 ${
                todo.completed
                  ? 'text-green-600 hover:text-green-700 bg-green-50 hover:bg-green-100 border-green-200 hover:border-green-300'
                  : 'text-gray-600 hover:text-green-600 hover:bg-green-50 border-gray-200 hover:border-green-300'
              }`}
            >
              <span>{todo.completed ? 'Undo' : 'Complete'}</span>
            </button>

            <button
              onClick={() => onEdit(todo.id, todo.todo)}
              className="flex items-center space-x-1 px-2 py-1 text-xs font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-all duration-200"
            >
              <span>Edit</span>
            </button>

            <button
              onClick={() => onDelete(todo.id)}
              className="flex items-center space-x-1 px-2 py-1 text-xs font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg border border-gray-200 hover:border-red-300 transition-all duration-200"
            >
              <span>Delete</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
