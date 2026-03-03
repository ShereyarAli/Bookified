'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingOverlayProps {
  message?: string;
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ message = 'Processing your book...' }) => {
  return (
    <div className="loading-wrapper">
      <div className="bg-white loading-shadow-wrapper">
        <div className="loading-shadow">
          <Loader2 className="loading-animation w-12 h-12 text-[#663820]" />
          <h2 className="loading-title">{message}</h2>
          <div className="loading-progress">
            <div className="loading-progress-item">
              <div className="loading-progress-status"></div>
              <span className="text-[#666]">Extracting content...</span>
            </div>
            <div className="loading-progress-item">
              <div className="loading-progress-status animation-delay-200"></div>
              <span className="text-[#666]">Generating cover...</span>
            </div>
            <div className="loading-progress-item">
              <div className="loading-progress-status animation-delay-400"></div>
              <span className="text-[#666]">Preparing synthesis...</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
