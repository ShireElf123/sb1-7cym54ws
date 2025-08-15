import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Facebook, Phone, MapPin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Logo & Mission */}
          <div className="col-span-2">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-12 h-12 bg-medical-green rounded-full flex items-center justify-center">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-medical-gold">CCER</h3>
                <p className="text-sm text-medical-gold font-medium">For Our People</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              Community Care Emergency Response - Dedicated to serving our community 
              in Brakpan, Gauteng, South Africa with reliable emergency medical services.
            </p>
            <div className="flex items-center space-x-4">
              <a 
                href="https://www.facebook.com/groups/5235231376591491/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-medical-gold transition-all duration-300 transform hover:scale-110"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a 
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-medical-green transition-all duration-300 transform hover:scale-110"
              >
                <Phone className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-medical-gold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/emergency', label: 'Emergency' },
                { to: '/get-involved', label: 'Get Involved' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-300 hover:text-medical-gold transition-colors duration-300 hover:translate-x-1 transform inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-medical-gold mb-6 text-lg">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-medical-green mt-1 flex-shrink-0" />
                <span className="text-gray-300">Brakpan, Gauteng<br />South Africa</span>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-medical-green mt-1 flex-shrink-0" />
                <span className="text-gray-300">Emergency WhatsApp<br />Available 24/7</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Community Care Emergency Response. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Serving our community with pride and care
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;