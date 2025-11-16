'use client';

import React from 'react';


interface ProgressBarProps {
  current: number;  
  total: number;    
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
 
  const progress = (current / total) * 100;

  return (
    <div className="w-full bg-gray-200 rounded-full h-2">
     
      <div
        className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-2 rounded-full transition-all duration-300"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}