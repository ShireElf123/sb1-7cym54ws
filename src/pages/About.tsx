import React from 'react';
import { Heart, Users, Target, Award } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const About: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black to-gray-900">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                About <span className="text-gold">CCER</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Community Care Emergency Response - Dedicated to serving our neighbors 
                in Brakpan, Gauteng, South Africa with compassionate emergency care.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-white text-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <div className="text-center mb-16">
                <Target className="w-16 h-16 text-gold mx-auto mb-6" />
                <h2 className="text-4xl font-bold mb-8">Our Mission</h2>
                <div className="bg-gold/10 rounded-2xl p-8 border-l-4 border-gold">
                  <p className="text-xl leading-relaxed text-gray-700">
                    "Our goal is to assist the community in case of medical emergencies. 
                    We have identified a lack of ambulance services in our community and 
                    respond through WhatsApp requests."
                  </p>
                </div>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <AnimatedSection animation="fade-right">
                <div>
                  <h3 className="text-2xl font-bold text-gold mb-6">Why We Started</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Living in Brakpan, we witnessed firsthand the challenges our community 
                    faces during medical emergencies. The lack of readily available ambulance 
                    services meant that precious time was lost when lives hung in the balance.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    That's when we decided to take action. CCER was born from the simple 
                    belief that everyone deserves access to emergency medical care, 
                    regardless of their location or circumstances.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="fade-left">
                <div className="bg-green/5 rounded-2xl p-8 border border-green/20">
                  <Users className="w-12 h-12 text-green mb-4" />
                  <h3 className="text-2xl font-bold text-green mb-4">Community Driven</h3>
                  <p className="text-gray-600 leading-relaxed">
                    We are volunteers from the community, for the community. Our team 
                    consists of trained individuals who understand the unique needs 
                    and challenges of our neighborhoods.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-center mb-16">
              Our <span className="text-gold">Values</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedSection animation="fade-up" delay={100}>
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
                <div className="bg-gold/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-gold mb-4">Compassion</h3>
                <p className="text-gray-600">
                  Every person we serve is treated with dignity, respect, and genuine care.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
                <div className="bg-green/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-green" />
                </div>
                <h3 className="text-xl font-bold text-green mb-4">Unity</h3>
                <p className="text-gray-600">
                  We believe in the power of community and working together for the common good.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={300}>
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
                <div className="bg-gold/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Award className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-gold mb-4">Excellence</h3>
                <p className="text-gray-600">
                  We strive to provide the highest quality emergency response services.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-6">
                Meet Our <span className="text-gold">Team</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Dedicated volunteers who have committed their time and energy to serve our community.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="bg-gradient-to-r from-gold/10 to-green/10 rounded-2xl p-8 text-center">
              <Users className="w-16 h-16 text-gold mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Volunteer-Powered</h3>
              <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
                Our strength lies in our volunteers - ordinary people doing extraordinary things 
                for their neighbors. From medical professionals to community advocates, 
                our team brings diverse skills and unwavering dedication to emergency response.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default About;