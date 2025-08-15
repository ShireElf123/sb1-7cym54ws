import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Heart, Users, Clock, Phone, Shield, Zap, MapPin } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-medical-green via-gray-900 to-black">
        {/* Background Elements */}
        <div className="absolute inset-0">
          {/* Animated Grid */}
          <div className="absolute inset-0 opacity-10">
            <div className="grid-pattern"></div>
          </div>
          
          {/* Heartbeat Line */}
          <div className="absolute top-1/2 left-0 right-0 transform -translate-y-1/2 opacity-20">
            <div className="heartbeat-line"></div>
          </div>
          
          {/* Floating Medical Icons */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute opacity-10 animate-float-slow"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 15}s`,
                  animationDuration: `${15 + Math.random() * 10}s`,
                }}
              >
                {i % 3 === 0 && <Heart className="w-6 h-6 text-medical-gold" />}
                {i % 3 === 1 && <Shield className="w-6 h-6 text-white" />}
                {i % 3 === 2 && <Zap className="w-6 h-6 text-medical-gold" />}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen py-20">
            {/* Left Side - Logo */}
            <AnimatedSection animation="fade-right">
              <div className="text-center lg:text-left">
                <div className="relative inline-block mb-8">
                  <div className="w-48 h-48 bg-white rounded-full shadow-2xl flex items-center justify-center mx-auto lg:mx-0 transform hover:scale-105 transition-all duration-500">
                    <Heart className="w-24 h-24 text-medical-green animate-heartbeat" />
                  </div>
                  <div className="absolute inset-0 w-48 h-48 border-4 border-medical-gold rounded-full mx-auto lg:mx-0 animate-spin-slow opacity-30"></div>
                  <div className="absolute -inset-4 bg-medical-gold/20 rounded-full animate-ping"></div>
                </div>
              </div>
            </AnimatedSection>

            {/* Right Side - Content */}
            <AnimatedSection animation="fade-left" delay={300}>
              <div className="text-center lg:text-left text-white">
                <h1 className="text-7xl lg:text-8xl font-bold mb-6 leading-tight">
                  <span className="text-medical-gold">CCER</span>
                </h1>
                <p className="text-3xl lg:text-4xl font-script text-medical-gold mb-8 animate-fade-in-delay">
                  For Our People
                </p>
                <div className="max-w-2xl mx-auto lg:mx-0">
                  <p className="text-xl lg:text-2xl text-gray-200 mb-8 leading-relaxed">
                    Community Care Emergency Response
                  </p>
                  <p className="text-lg text-gray-300 mb-12 leading-relaxed">
                    Serving Brakpan, Gauteng, South Africa with dedicated emergency medical services when you need us most.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Emergency CTA */}
          <AnimatedSection animation="fade-up" delay={600}>
            <div className="text-center pb-20">
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-red-600 hover:bg-red-700 text-white px-12 py-6 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-600/25 flex items-center space-x-4"
                >
                  <AlertTriangle className="w-8 h-8 animate-pulse" />
                  <span>Emergency? Click WhatsApp</span>
                </a>
                
                <Link
                  to="/emergency"
                  className="group border-2 border-white text-white hover:bg-white hover:text-medical-green px-12 py-6 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center space-x-4"
                >
                  <Phone className="w-8 h-8" />
                  <span>Learn More</span>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <h2 className="text-5xl font-bold text-center mb-20 text-gray-900">
              Serving Our <span className="text-medical-gold">Community</span>
            </h2>
          </AnimatedSection>
          
          <div className="grid md:grid-cols-3 gap-12">
            <AnimatedSection animation="fade-up" delay={100}>
              <div className="text-center group hover:transform hover:scale-105 transition-all duration-500">
                <div className="bg-medical-green/10 rounded-2xl w-24 h-24 flex items-center justify-center mx-auto mb-8 group-hover:bg-medical-green/20 transition-all duration-300 shadow-lg">
                  <Heart className="w-12 h-12 text-medical-green" />
                </div>
                <h3 className="text-3xl font-bold text-medical-green mb-6">24/7 Care</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Round-the-clock emergency response for our community members
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <div className="text-center group hover:transform hover:scale-105 transition-all duration-500">
                <div className="bg-medical-gold/10 rounded-2xl w-24 h-24 flex items-center justify-center mx-auto mb-8 group-hover:bg-medical-gold/20 transition-all duration-300 shadow-lg">
                  <Users className="w-12 h-12 text-medical-gold" />
                </div>
                <h3 className="text-3xl font-bold text-medical-gold mb-6">Community First</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Local volunteers dedicated to serving Brakpan residents
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={300}>
              <div className="text-center group hover:transform hover:scale-105 transition-all duration-500">
                <div className="bg-medical-green/10 rounded-2xl w-24 h-24 flex items-center justify-center mx-auto mb-8 group-hover:bg-medical-green/20 transition-all duration-300 shadow-lg">
                  <Clock className="w-12 h-12 text-medical-green" />
                </div>
                <h3 className="text-3xl font-bold text-medical-green mb-6">Fast Response</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Quick emergency response through WhatsApp communication
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-r from-medical-green to-medical-gold">
        <div className="container mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="text-5xl font-bold text-white mb-8">
              Need Emergency Help?
            </h2>
            <p className="text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
              Don't hesitate to reach out. We're here for our community 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-medical-green px-12 py-6 rounded-full font-bold text-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-xl flex items-center space-x-3"
              >
                <Phone className="w-6 h-6" />
                <span>Contact via WhatsApp</span>
              </a>
              <Link
                to="/emergency"
                className="border-2 border-white text-white px-12 py-6 rounded-full font-bold text-xl hover:bg-white hover:text-medical-green transition-all duration-300 transform hover:scale-105 shadow-2xl"
              >
                Learn More
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Home;