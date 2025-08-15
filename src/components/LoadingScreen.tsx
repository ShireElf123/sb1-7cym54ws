import React from 'react';
import { Heart } from 'lucide-react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-medical-green via-white to-medical-gold flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative mb-8">
          <div className="w-32 h-32 bg-white rounded-full shadow-2xl flex items-center justify-center mx-auto mb-6 animate-pulse-scale">
            <Heart className="w-16 h-16 text-medical-green animate-heartbeat" />
          </div>
          <div className="absolute inset-0 w-32 h-32 border-4 border-medical-gold rounded-full mx-auto animate-spin-slow opacity-30"></div>
        </div>
        <h1 className="text-medical-green text-4xl font-bold mb-2 animate-fade-in-up">CCER</h1>
        <p className="text-medical-gold text-lg font-medium animate-fade-in-up-delay">Community Care Emergency Response</p>
        <div className="mt-6 flex justify-center">
          <div className="flex space-x-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 bg-medical-green rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;