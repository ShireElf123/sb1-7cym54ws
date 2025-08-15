import React from 'react';
import { Ambulance, Phone, Clock, MapPin, AlertTriangle, Heart } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Services: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-red-900 via-black to-gray-900">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-16">
              <AlertTriangle className="w-20 h-20 text-gold mx-auto mb-6 animate-pulse" />
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Emergency <span className="text-gold">Response</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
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
                className="inline-flex items-center space-x-3 bg-green hover:bg-green/90 text-white px-12 py-6 rounded-full font-bold text-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-green/25"
              >
                <Phone className="w-8 h-8" />
                <span>EMERGENCY WHATSAPP</span>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white text-black">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-center mb-16">
              How to Request <span className="text-gold">Emergency Help</span>
            </h2>
          </AnimatedSection>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <AnimatedSection animation="fade-up" delay={100}>
                <div className="text-center">
                  <div className="bg-green/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                    <Phone className="w-10 h-10 text-green" />
                  </div>
                  <h3 className="text-xl font-bold text-green mb-4">1. Contact Us</h3>
                  <p className="text-gray-600">
                    Send a WhatsApp message to our emergency line with your location and situation
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="fade-up" delay={200}>
                <div className="text-center">
                  <div className="bg-gold/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                    <MapPin className="w-10 h-10 text-gold" />
                  </div>
                  <h3 className="text-xl font-bold text-gold mb-4">2. Share Location</h3>
                  <p className="text-gray-600">
                    Provide your exact address or share your location via WhatsApp
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="fade-up" delay={300}>
                <div className="text-center">
                  <div className="bg-green/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                    <Ambulance className="w-10 h-10 text-green" />
                  </div>
                  <h3 className="text-xl font-bold text-green mb-4">3. We Respond</h3>
                  <p className="text-gray-600">
                    Our team dispatches immediately to provide emergency medical assistance
                  </p>
                </div>
              </AnimatedSection>
            </div>

            <AnimatedSection>
              <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-red-700 mb-2">Emergency Information to Include:</h4>
                    <ul className="text-red-600 space-y-1">
                      <li>• Your exact location or address</li>
                      <li>• Nature of the emergency</li>
                      <li>• Number of people needing help</li>
                      <li>• Any immediate dangers present</li>
                      <li>• Your contact information</li>
                    </ul>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-center mb-16">
              Our <span className="text-gold">Services</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatedSection animation="fade-up" delay={100}>
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <Heart className="w-12 h-12 text-red-500 mb-6" />
                <h3 className="text-xl font-bold text-gray-800 mb-4">Medical Emergencies</h3>
                <p className="text-gray-600">
                  Immediate response to heart attacks, strokes, severe injuries, and other medical crises.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <Ambulance className="w-12 h-12 text-green mb-6" />
                <h3 className="text-xl font-bold text-gray-800 mb-4">Ambulance Services</h3>
                <p className="text-gray-600">
                  Emergency transport to medical facilities when traditional ambulance services are unavailable.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={300}>
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <Clock className="w-12 h-12 text-gold mb-6" />
                <h3 className="text-xl font-bold text-gray-800 mb-4">24/7 Availability</h3>
                <p className="text-gray-600">
                  Round-the-clock emergency response service for our community members.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={400}>
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <MapPin className="w-12 h-12 text-blue-500 mb-6" />
                <h3 className="text-xl font-bold text-gray-800 mb-4">Local Coverage</h3>
                <p className="text-gray-600">
                  Focused service area in Brakpan and surrounding areas for faster response times.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={500}>
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <Phone className="w-12 h-12 text-green mb-6" />
                <h3 className="text-xl font-bold text-gray-800 mb-4">WhatsApp Coordination</h3>
                <p className="text-gray-600">
                  Easy-to-use WhatsApp communication for emergency requests and updates.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={600}>
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <AlertTriangle className="w-12 h-12 text-orange-500 mb-6" />
                <h3 className="text-xl font-bold text-gray-800 mb-4">Crisis Support</h3>
                <p className="text-gray-600">
                  Emergency support and coordination during community-wide emergencies and disasters.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-red-700">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-white mb-8">
              Don't Wait in an Emergency
            </h2>
            <p className="text-xl text-red-100 mb-12 max-w-2xl mx-auto">
              Time is critical during medical emergencies. Contact us immediately through WhatsApp 
              for fast, professional emergency response.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green hover:bg-green/90 text-white px-10 py-4 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-3"
              >
                <Phone className="w-6 h-6" />
                <span>Emergency WhatsApp</span>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Services;