import React from 'react';
import { Ambulance, Phone, Clock, MapPin, AlertTriangle, Heart, Shield, Zap } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Emergency: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-red-600 via-red-700 to-red-800 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/20"></div>
          {/* Animated Emergency Icons */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute opacity-10 animate-float-slow"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 10}s`,
                  animationDuration: `${10 + Math.random() * 5}s`,
                }}
              >
                {i % 4 === 0 && <Ambulance className="w-8 h-8 text-white" />}
                {i % 4 === 1 && <Heart className="w-8 h-8 text-white" />}
                {i % 4 === 2 && <Shield className="w-8 h-8 text-white" />}
                {i % 4 === 3 && <Zap className="w-8 h-8 text-white" />}
              </div>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <AnimatedSection>
            <div className="text-center mb-16">
              <div className="relative inline-block mb-8">
                <AlertTriangle className="w-24 h-24 text-white mx-auto animate-pulse" />
                <div className="absolute inset-0 bg-white/20 rounded-full animate-ping"></div>
              </div>
              <h1 className="text-6xl md:text-7xl font-bold mb-8">
                Emergency <span className="text-medical-gold">Response</span>
              </h1>
              <p className="text-2xl text-red-100 max-w-4xl mx-auto leading-relaxed">
                Fast, reliable emergency medical services for the Brakpan community. 
                Every second counts - we're here when you need us most.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="scale-up" delay={300}>
            <div className="text-center">
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-4 bg-medical-green hover:bg-medical-green/90 text-white px-16 py-8 rounded-full font-bold text-3xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-medical-green/25 animate-pulse-slow"
              >
                <Phone className="w-10 h-10" />
                <span>EMERGENCY WHATSAPP</span>
              </a>
              <p className="text-red-100 mt-6 text-lg">Available 24/7 for immediate response</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <h2 className="text-5xl font-bold text-center mb-20 text-gray-900">
              How to Request <span className="text-medical-gold">Emergency Help</span>
            </h2>
          </AnimatedSection>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12 mb-20">
              <AnimatedSection animation="fade-up" delay={100}>
                <div className="text-center group hover:transform hover:scale-105 transition-all duration-500">
                  <div className="relative mb-8">
                    <div className="bg-medical-green/10 rounded-2xl w-32 h-32 flex items-center justify-center mx-auto group-hover:bg-medical-green/20 transition-all duration-300 shadow-lg">
                      <Phone className="w-16 h-16 text-medical-green" />
                    </div>
                    <div className="absolute -top-4 -right-4 bg-medical-gold text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
                      1
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-medical-green mb-6">Contact Us</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Send a WhatsApp message to our emergency line with your location and situation details
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="fade-up" delay={200}>
                <div className="text-center group hover:transform hover:scale-105 transition-all duration-500">
                  <div className="relative mb-8">
                    <div className="bg-medical-gold/10 rounded-2xl w-32 h-32 flex items-center justify-center mx-auto group-hover:bg-medical-gold/20 transition-all duration-300 shadow-lg">
                      <MapPin className="w-16 h-16 text-medical-gold" />
                    </div>
                    <div className="absolute -top-4 -right-4 bg-medical-green text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
                      2
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-medical-gold mb-6">Share Location</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Provide your exact address or share your location via WhatsApp for fastest response
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="fade-up" delay={300}>
                <div className="text-center group hover:transform hover:scale-105 transition-all duration-500">
                  <div className="relative mb-8">
                    <div className="bg-medical-green/10 rounded-2xl w-32 h-32 flex items-center justify-center mx-auto group-hover:bg-medical-green/20 transition-all duration-300 shadow-lg">
                      <Ambulance className="w-16 h-16 text-medical-green" />
                    </div>
                    <div className="absolute -top-4 -right-4 bg-medical-gold text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
                      3
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-medical-green mb-6">We Respond</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Our team dispatches immediately to provide emergency medical assistance
                  </p>
                </div>
              </AnimatedSection>
            </div>

            <AnimatedSection>
              <div className="bg-red-50 border-l-8 border-red-500 p-8 rounded-r-2xl shadow-lg">
                <div className="flex items-start space-x-4">
                  <AlertTriangle className="w-8 h-8 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-red-700 mb-4 text-xl">Critical Emergency Information to Include:</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <ul className="text-red-600 space-y-2 text-lg">
                        <li className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>Your exact location or address</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>Nature of the emergency</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>Number of people needing help</span>
                        </li>
                      </ul>
                      <ul className="text-red-600 space-y-2 text-lg">
                        <li className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>Any immediate dangers present</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>Your contact information</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>Patient's condition if known</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <h2 className="text-5xl font-bold text-center mb-20 text-gray-900">
              Our Emergency <span className="text-medical-gold">Services</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatedSection animation="fade-up" delay={100}>
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
                <div className="bg-red-50 rounded-2xl w-20 h-20 flex items-center justify-center mb-6 group-hover:bg-red-100 transition-colors duration-300">
                  <Heart className="w-10 h-10 text-red-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Medical Emergencies</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Immediate response to heart attacks, strokes, severe injuries, and other critical medical situations.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
                <div className="bg-medical-green/10 rounded-2xl w-20 h-20 flex items-center justify-center mb-6 group-hover:bg-medical-green/20 transition-colors duration-300">
                  <Ambulance className="w-10 h-10 text-medical-green" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Emergency Transport</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Emergency transport to medical facilities when traditional ambulance services are unavailable.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={300}>
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
                <div className="bg-medical-gold/10 rounded-2xl w-20 h-20 flex items-center justify-center mb-6 group-hover:bg-medical-gold/20 transition-colors duration-300">
                  <Clock className="w-10 h-10 text-medical-gold" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">24/7 Availability</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Round-the-clock emergency response service for our community members, every day of the year.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={400}>
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
                <div className="bg-blue-50 rounded-2xl w-20 h-20 flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors duration-300">
                  <MapPin className="w-10 h-10 text-blue-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Local Coverage</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Focused service area in Brakpan and surrounding areas for faster response times and local knowledge.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={500}>
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
                <div className="bg-medical-green/10 rounded-2xl w-20 h-20 flex items-center justify-center mb-6 group-hover:bg-medical-green/20 transition-colors duration-300">
                  <Phone className="w-10 h-10 text-medical-green" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">WhatsApp Coordination</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Easy-to-use WhatsApp communication for emergency requests, updates, and real-time coordination.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={600}>
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
                <div className="bg-orange-50 rounded-2xl w-20 h-20 flex items-center justify-center mb-6 group-hover:bg-orange-100 transition-colors duration-300">
                  <Shield className="w-10 h-10 text-orange-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Crisis Support</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Emergency support and coordination during community-wide emergencies and natural disasters.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-r from-red-600 to-red-700">
        <div className="container mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="text-5xl font-bold text-white mb-8">
              Don't Wait in an Emergency
            </h2>
            <p className="text-2xl text-red-100 mb-12 max-w-3xl mx-auto leading-relaxed">
              Time is critical during medical emergencies. Contact us immediately through WhatsApp 
              for fast, professional emergency response.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-medical-green hover:bg-medical-green/90 text-white px-12 py-6 rounded-full font-bold text-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-medical-green/25 flex items-center space-x-4"
              >
                <Phone className="w-8 h-8" />
                <span>Emergency WhatsApp</span>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Emergency;