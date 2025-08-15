import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone } from 'lucide-react';

const WhatsAppButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    window.open('https://wa.me/', '_blank');
  };

  return (
    <>
      <div
        className={`fixed bottom-8 right-8 z-40 transition-all duration-700 ${
          isVisible ? 'transform translate-y-0 opacity-100' : 'transform translate-y-16 opacity-0'
        }`}
      >
        {/* Tooltip */}
        {showTooltip && (
          <div className="absolute bottom-20 right-0 bg-gray-900 text-white text-sm px-4 py-3 rounded-xl whitespace-nowrap animate-fade-in shadow-xl">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-medical-green" />
              <span className="font-medium">Emergency WhatsApp</span>
            </div>
            <p className="text-xs text-gray-300 mt-1">Available 24/7</p>
            <div className="absolute top-full right-6 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
          </div>
        )}

        <button
          onClick={handleClick}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          className="relative group bg-medical-green hover:bg-medical-green/90 text-white p-5 rounded-full shadow-2xl hover:shadow-medical-green/25 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
        >
          <MessageCircle className="w-7 h-7" />
          
          {/* Pulse animation */}
          <div className="absolute inset-0 bg-medical-green rounded-full animate-ping opacity-40"></div>
          
          {/* Notification dot */}
          <div className="absolute -top-2 -right-2 bg-red-500 w-4 h-4 rounded-full animate-bounce shadow-lg">
            <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-75"></div>
          </div>
        </button>
      </div>
    </>
  );
};

export default WhatsAppButton;