import React, { useEffect, useState } from 'react';
import { MOCK_LOADING_STEPS } from '../constants';
import { Loader2 } from 'lucide-react';

const LoadingScreen: React.FC = () => {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev < MOCK_LOADING_STEPS.length - 1 ? prev + 1 : prev));
    }, 1200); // Rotate text every 1.2s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-50">
      <div className="w-full max-w-md p-8 text-center space-y-6">
        
        <div className="relative w-20 h-20 mx-auto">
          <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-pulse" />
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Building Your Perfect Trip</h2>
          <div className="h-6 overflow-hidden relative">
             <p className="text-indigo-600 font-medium animate-pulse transition-all duration-500">
               {MOCK_LOADING_STEPS[stepIndex]}
             </p>
          </div>
        </div>

        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-indigo-600 h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((stepIndex + 1) / MOCK_LOADING_STEPS.length) * 100}%` }}
          ></div>
        </div>
        
        <p className="text-xs text-gray-400">Powered by TripScraper.ai Engine</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
