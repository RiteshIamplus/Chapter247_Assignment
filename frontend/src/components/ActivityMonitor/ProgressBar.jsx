'use client';

import React from 'react';

const ProgressBar = ({ countdown }) => {
  return (
    <div className="w-full px-4">
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div 
          className="bg-red-500 h-3 rounded-full transition-all duration-1000"
          style={{ width: `${(countdown / 60) * 100}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
