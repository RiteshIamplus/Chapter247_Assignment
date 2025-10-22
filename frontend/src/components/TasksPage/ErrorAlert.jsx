'use client';

import React from 'react';

const ErrorAlert = ({ showError, error, onClose }) => {
  if (!showError) return null;

  return (
    <div className="w-full">
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg flex items-center justify-between">
        <div className="flex items-center">
          <div>
            <div className="font-bold">Error!</div>
            <div>{error}</div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-red-500 hover:text-red-700"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default ErrorAlert;
