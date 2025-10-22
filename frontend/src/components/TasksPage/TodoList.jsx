'use client';

import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, loading, onToggleTodo, onEditTodo, onDeleteTodo }) => {
  if (loading) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-600 text-lg">Loading your tasks...</p>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div>
        <div style={{
          background: 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(15px)',
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          border: '1px solid rgba(255,255,255,0.3)',
          padding: '5rem',
          textAlign: 'center'
        }}>
          <h3 className="text-2xl font-bold text-gray-700 mb-4">No tasks yet!</h3>
          <p className="text-gray-500 text-lg mb-8">Create your first task above to get started on your productivity journey!</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggleTodo}
          onEdit={onEditTodo}
          onDelete={onDeleteTodo}
        />
      ))}
    </div>
  );
};

export default TodoList;
