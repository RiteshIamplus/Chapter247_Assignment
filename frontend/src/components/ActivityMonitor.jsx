'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import HeaderCountdown from './ActivityMonitor/HeaderCountdown';
import TimeoutModal from './ActivityMonitor/TimeoutModal';

const ActivityMonitor = () => {
  const { logout, isAuthenticated } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [isClient, setIsClient] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(null);
  const timeoutRef = useRef(null);
  const activityTimeoutRef = useRef(null);

  // Activity events to monitor
  const activityEvents = [
    'mousedown',
    'mousemove',
    'keypress',
    'scroll',
    'touchstart',
    'click',
    'app:api-activity', // Custom event for API calls
  ];

  // Get timeout settings from localStorage or use defaults
  const [timeoutMinutes, setTimeoutMinutes] = useState(10);
  const [staySignedIn, setStaySignedIn] = useState(false);
  
  // Use useMemo to prevent recalculation on every render
  const INACTIVITY_TIMEOUT = React.useMemo(() => timeoutMinutes * 60 * 1000, [timeoutMinutes]);
  const WARNING_COUNTDOWN = 60; // 60 seconds warning

  // Ensure component only renders on client side
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Load settings from localStorage
  useEffect(() => {
    if (isClient) {
      const savedTimeout = localStorage.getItem('timeoutDuration');
      const savedStaySignedIn = localStorage.getItem('staySignedIn');
      
      if (savedTimeout) {
        setTimeoutMinutes(parseInt(savedTimeout));
      }
      if (savedStaySignedIn) {
        setStaySignedIn(savedStaySignedIn === 'true');
      }
    }
  }, [isClient]);

  const handleActivity = useCallback(() => {
    if (!isAuthenticated()) return;
    
    // Clear existing timeouts
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    if (activityTimeoutRef.current) {
      clearTimeout(activityTimeoutRef.current);
    }

    // Hide modal if it's showing
    setShowModal(false);
    setCountdown(60); // Use constant value
    setTimeRemaining(null); // Hide header countdown

    // Set new timeout
    timeoutRef.current = setTimeout(() => {
      setShowModal(true);
      setCountdown(60); // Use constant value
    }, INACTIVITY_TIMEOUT);

    // Start countdown timer for header display
    const startTime = Date.now();
    const updateTimer = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, INACTIVITY_TIMEOUT - elapsed);
      
      if (remaining > 0) {
        setTimeRemaining(remaining);
        activityTimeoutRef.current = setTimeout(updateTimer, 1000);
      } else {
        setTimeRemaining(null);
      }
    };
    
    updateTimer();
  }, [isAuthenticated, INACTIVITY_TIMEOUT]);

  const handleStayLoggedIn = () => {
    setShowModal(false);
    setCountdown(60);
    setTimeRemaining(null);
    handleActivity();
    
    // Simple notification
    console.log("Session Extended!  Your session has been extended. Keep up the great work!");
  };

  const handleLogout = () => {
    setShowModal(false);
    setTimeRemaining(null);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    if (activityTimeoutRef.current) {
      clearTimeout(activityTimeoutRef.current);
    }
    
    // Simple notification
    console.log("Session Ended - You have been logged out due to inactivity.");
    
    logout();
  };

  // Countdown effect
  useEffect(() => {
    let countdownInterval;
    
    if (showModal && countdown > 0) {
      countdownInterval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            handleLogout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (countdownInterval) {
        clearInterval(countdownInterval);
      }
    };
  }, [showModal, countdown]);

  // Setup activity listeners
  useEffect(() => {
    if (!isClient || !isAuthenticated()) return;

    // Create a stable activity handler
    const stableHandleActivity = (event) => {
      if (!isAuthenticated()) return;

      // Check if the click is on the Settings button or modal
      if (event && event.type === 'click') {
        const target = event.target;
        const isSettingsButton = target.closest('button[title="Settings"]') ||
                                target.closest('[data-settings-button]') ||
                                target.closest('.settings-modal') ||
                                target.closest('[data-modal]');

        if (isSettingsButton) {
          console.log("Settings button clicked - not resetting timer");
          return; // Don't reset timer for Settings button clicks
        }
      }
      
      // Clear existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      // Hide modal if it's showing
      setShowModal(false);
      setCountdown(60);

      // Set new timeout
      timeoutRef.current = setTimeout(() => {
        setShowModal(true);
        setCountdown(60);
      }, INACTIVITY_TIMEOUT);
    };

    // Add event listeners
    activityEvents.forEach((event) => {
      document.addEventListener(event, stableHandleActivity, true);
    });

    // Initial timer setup
    stableHandleActivity();

    // Cleanup
    return () => {
      activityEvents.forEach((event) => {
        document.removeEventListener(event, stableHandleActivity, true);
      });
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (activityTimeoutRef.current) {
        clearTimeout(activityTimeoutRef.current);
      }
    };
  }, [isClient, isAuthenticated, INACTIVITY_TIMEOUT]);

  // Don't render anything if not on client or user is not authenticated
  if (!isClient || !isAuthenticated()) {
    return null;
  }

  // Format time remaining for display
  const formatTime = (milliseconds) => {
    const totalSeconds = Math.ceil(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <HeaderCountdown 
        timeRemaining={timeRemaining} 
        formatTime={formatTime} 
      />
      
      <TimeoutModal
        showModal={showModal}
        countdown={countdown}
        timeoutMinutes={timeoutMinutes}
        onStayLoggedIn={handleStayLoggedIn}
        onLogout={handleLogout}
      />
    </>
  );
};

export default ActivityMonitor;