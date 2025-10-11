"use client";
import { useState } from 'react';

export default function InteractiveButton() {
  const [count, setCount] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="space-y-4">
      <div className="text-center">
        <button
          onClick={() => setCount(count + 1)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 transform ${
            isHovered 
              ? 'bg-blue-600 text-white scale-105 shadow-lg' 
              : 'bg-blue-500 text-white hover:bg-blue-600'
          }`}
        >
          Click me! ({count})
        </button>
      </div>
    </div>
  );
}
