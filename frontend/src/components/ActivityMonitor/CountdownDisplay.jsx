'use client';

import React from 'react';

const CountdownDisplay = ({ countdown }) => {
  return (
    <div className="text-center">
      <div className="text-6xl font-bold text-red-500 mb-2">
        {countdown}
      </div>
      <p className="text-lg text-gray-500 font-medium">
        seconds remaining
      </p>
    </div>
  );
};

export default CountdownDisplay;
