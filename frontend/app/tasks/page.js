'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../src/context/AuthContext';
import { todoAPI } from '../../src/lib/api';
import SettingsModal from '../../src/components/SettingsModal';
import Header from '../../src/components/TasksPage/Header';
import AddTodoForm from '../../src/components/TasksPage/AddTodoForm';
import ErrorAlert from '../../src/components/TasksPage/ErrorAlert';
import TodoList from '../../src/components/TasksPage/TodoList';

export default function TasksPage() {
  const { user, logout, isAuthenticated } = useAuth();
  const router = useRouter();
  
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTodo, setNewTodo] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [error, setError] = useState('');
  const [showError, setShowError] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(null);
  const [timeoutMinutes, setTimeoutMinutes] = useState(10);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    fetchTodos();
    
    // Load timeout settings
    const savedTimeout = localStorage.getItem('timeoutDuration');
    if (savedTimeout) {
      setTimeoutMinutes(parseInt(savedTimeout));
    }
  }, [isAuthenticated, router]);

  // Activity monitoring and countdown timer
  useEffect(() => {
    if (!isAuthenticated()) return;

    let timeoutId;
    let activityTimeoutId;
    const INACTIVITY_TIMEOUT = timeoutMinutes * 60 * 1000;

    const handleActivity = () => {
      console.log('Activity detected, resetting timer');
      // Clear existing timeouts
      if (timeoutId) clearTimeout(timeoutId);
      if (activityTimeoutId) clearTimeout(activityTimeoutId);
      
      // Hide countdown
      setTimeRemaining(null);

      // Set new timeout
      timeoutId = setTimeout(() => {
        console.log('Starting countdown timer');
        // Start countdown timer
        const startTime = Date.now();
        const updateTimer = () => {
          const elapsed = Date.now() - startTime;
          const remaining = Math.max(0, INACTIVITY_TIMEOUT - elapsed);
          
          console.log('Time remaining:', remaining);
          
          if (remaining > 0) {
            setTimeRemaining(remaining);
            activityTimeoutId = setTimeout(updateTimer, 1000);
          } else {
            setTimeRemaining(null);
            console.log('Time expired, logging out');
            logout(); // Auto logout
          }
        };
        
        updateTimer();
      }, INACTIVITY_TIMEOUT);
    };

    // Activity events
    const activityEvents = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    // Add event listeners
    activityEvents.forEach(event => {
      document.addEventListener(event, handleActivity, true);
    });

    // Initial setup
    handleActivity();

    // Cleanup
    return () => {
      activityEvents.forEach(event => {
        document.removeEventListener(event, handleActivity, true);
      });
      if (timeoutId) clearTimeout(timeoutId);
      if (activityTimeoutId) clearTimeout(activityTimeoutId);
    };
  }, [isAuthenticated, timeoutMinutes, logout]);

  // Handle countdown timer updates
  useEffect(() => {
    if (!timeRemaining || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1000) {
          console.log('Countdown finished');
          return null;
        }
        return prev - 1000;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining]);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      console.log('Fetching todos...');
      const response = await todoAPI.getTodos();
      console.log('Todos response:', response);
      setTodos(response.todos || []);
      console.log('Todos set:', response.todos || []);
    } catch (error) {
      setError('Failed to fetch todos');
      setShowError(true);
      console.error('Fetch todos error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async () => {
    if (!newTodo.trim()) {
      console.log("Please enter a task");
      return;
    }

    try {
      const response = await todoAPI.addTodo({ todo: newTodo.trim() });
      setTodos([...todos, response]);
      setNewTodo('');
      console.log("Task added successfully!");
    } catch (error) {
      setError('Failed to add todo');
      setShowError(true);
      console.error('Add todo error:', error);
    }
  };

  const handleToggleTodo = async (id, completed) => {
    try {
      const response = await todoAPI.updateTodo(id, { completed: !completed });
      setTodos(todos.map(todo => 
        todo.id === id ? { ...todo, completed: !completed } : todo
      ));
      console.log(completed ? "Task marked as incomplete" : "Task completed!");
    } catch (error) {
      setError('Failed to update todo');
      setShowError(true);
      console.error('Toggle todo error:', error);
    }
  };

  const handleEditTodo = (id, currentText) => {
    const newText = prompt('Edit task:', currentText);
    if (newText && newText.trim() && newText.trim() !== currentText) {
      handleUpdateTodo(id, newText.trim());
    }
  };

  const handleUpdateTodo = async (id, newText) => {
    try {
      const response = await todoAPI.updateTodo(id, { todo: newText });
      setTodos(todos.map(todo => 
        todo.id === id ? { ...todo, todo: response.todo } : todo
      ));
      console.log("Task updated successfully!");
    } catch (error) {
      setError('Failed to update todo');
      setShowError(true);
      console.error('Update todo error:', error);
    }
  };

  const handleDeleteTodo = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await todoAPI.deleteTodo(id);
      setTodos(todos.filter(todo => todo.id !== id));
      console.log("Task deleted successfully!");
    } catch (error) {
      setError('Failed to delete todo');
      setShowError(true);
      console.error('Delete todo error:', error);
    }
  };

  if (!isAuthenticated()) {
    return null;
  }

  const completedCount = todos.filter(t => t.completed).length;
  const pendingCount = todos.filter(t => !t.completed).length;

  return (
    <>
      <div style={{
        minHeight: '100vh',
        background: '#f8fafc',
        padding: '1rem'
      }}>
      <Header 
        user={user}
        timeRemaining={timeRemaining}
        onSettingsClick={() => setShowSettings(true)}
        onLogout={logout}
        todos={todos}
        completedCount={completedCount}
        pendingCount={pendingCount}
      />

        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '2rem 1rem'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <AddTodoForm 
          newTodo={newTodo}
          setNewTodo={setNewTodo}
          handleAddTodo={handleAddTodo}
          loading={loading}
        />

            <ErrorAlert 
              showError={showError}
              error={error}
              onClose={() => setShowError(false)}
            />
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#3b82f6', margin: 0 }}>Tasks</h2>
            <TodoList 
              todos={todos}
              loading={loading}
              onToggleTodo={handleToggleTodo}
              onEditTodo={handleEditTodo}
              onDeleteTodo={handleDeleteTodo}
            />
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      <SettingsModal 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)} 
      />
    </>
  );
}
