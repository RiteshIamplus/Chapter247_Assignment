'use client';

import React from 'react';
import CountdownDisplay from './CountdownDisplay';
import ProgressBar from './ProgressBar';
import AlertMessage from './AlertMessage';
import ModalButtons from './ModalButtons';

const TimeoutModal = ({ 
  showModal, 
  countdown, 
  timeoutMinutes, 
  onStayLoggedIn, 
  onLogout 
}) => {
  if (!showModal) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="text-center p-6 pb-2">
            <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-orange-500 mb-2">
                ⏰ Session Timeout Warning
              </h2>
              <p className="text-gray-600">
                You have been inactive for {timeoutMinutes} minutes. You will be logged out in:
              </p>
            </div>
          </div>

          {/* Body */}
          <div className="text-center py-6 px-6">
            <div className="space-y-6">
              {/* Countdown Display */}
              <CountdownDisplay countdown={countdown} />

              {/* Progress Bar */}
              <ProgressBar countdown={countdown} />

              {/* Alert */}
              <AlertMessage />
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 pt-4">
            <ModalButtons 
              onStayLoggedIn={onStayLoggedIn}
              onLogout={onLogout}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeoutModal;
