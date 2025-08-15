import React, { useState } from 'react';
import { Users, Heart, DollarSign, Clock, CheckCircle, User, Mail, Phone } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const GetInvolved: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    skills: '',
    availability: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        skills: '',
        availability: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-green via-black to-gray-900">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-16">
              <Users className="w-20 h-20 text-gold mx-auto mb-6" />
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Get <span className="text-gold">Involved</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Join our community of volunteers and help us make a difference. 
                Every contribution, big or small, helps save lives in our community.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Ways to Help */}
      <section className="py-20 bg-white text-black">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-center mb-16">
              Ways to <span className="text-gold">Help</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <AnimatedSection animation="fade-up" delay={100}>
              <div className="bg-green/5 rounded-xl p-8 border border-green/20 text-center hover:shadow-lg transition-all duration-300">
                <Users className="w-16 h-16 text-green mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-green mb-4">Volunteer</h3>
                <p className="text-gray-600 mb-6">
                  Join our team of dedicated volunteers and help provide emergency response services 
                  to our community members.
                </p>
                <ul className="text-left space-y-2 text-sm text-gray-600">
                  <li>• Emergency response team</li>
                  <li>• Administrative support</li>
                  <li>• Community outreach</li>
                  <li>• Training coordination</li>
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <div className="bg-gold/5 rounded-xl p-8 border border-gold/20 text-center hover:shadow-lg transition-all duration-300">
                <DollarSign className="w-16 h-16 text-gold mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gold mb-4">Donate</h3>
                <p className="text-gray-600 mb-6">
                  Help us maintain our equipment and services through financial contributions. 
                  Every donation helps us serve the community better.
                </p>
                <div className="bg-gold/10 rounded-lg p-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Contact us for donation details:</p>
                  <p className="text-sm text-gray-600">WhatsApp or Facebook for banking details</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={300}>
              <div className="bg-blue-50 rounded-xl p-8 border border-blue-200 text-center hover:shadow-lg transition-all duration-300">
                <Heart className="w-16 h-16 text-blue-600 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-blue-600 mb-4">Spread the Word</h3>
                <p className="text-gray-600 mb-6">
                  Help us reach more community members by sharing our mission and services 
                  with friends, family, and neighbors.
                </p>
                <ul className="text-left space-y-2 text-sm text-gray-600">
                  <li>• Share on social media</li>
                  <li>• Tell friends and family</li>
                  <li>• Community presentations</li>
                  <li>• Word-of-mouth advocacy</li>
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Volunteer Form */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-6">
                  Volunteer <span className="text-gold">Sign-Up</span>
                </h2>
                <p className="text-xl text-gray-600">
                  Ready to make a difference? Fill out the form below to join our volunteer team.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <div className="bg-white rounded-xl shadow-lg p-8">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-green mx-auto mb-6" />
                    <h3 className="text-2xl font-bold text-green mb-4">Thank You!</h3>
                    <p className="text-gray-600">
                      Your volunteer application has been submitted. We'll contact you soon!
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                          <User className="w-4 h-4 inline mr-2" />
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-200"
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          <Mail className="w-4 h-4 inline mr-2" />
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-200"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        <Phone className="w-4 h-4 inline mr-2" />
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-200"
                        placeholder="+27 XX XXX XXXX"
                      />
                    </div>

                    <div>
                      <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-2">
                        Skills & Experience
                      </label>
                      <input
                        type="text"
                        id="skills"
                        name="skills"
                        value={formData.skills}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-200"
                        placeholder="Medical training, first aid, driving, etc."
                      />
                    </div>

                    <div>
                      <label htmlFor="availability" className="block text-sm font-medium text-gray-700 mb-2">
                        <Clock className="w-4 h-4 inline mr-2" />
                        Availability
                      </label>
                      <select
                        id="availability"
                        name="availability"
                        value={formData.availability}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-200"
                      >
                        <option value="">Select your availability</option>
                        <option value="weekdays">Weekdays only</option>
                        <option value="weekends">Weekends only</option>
                        <option value="evenings">Evenings</option>
                        <option value="flexible">Flexible schedule</option>
                        <option value="emergency">Emergency on-call only</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Additional Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-200"
                        placeholder="Tell us why you want to volunteer and any other relevant information..."
                      ></textarea>
                    </div>

                    <div className="text-center pt-4">
                      <button
                        type="submit"
                        className="bg-green hover:bg-green/90 text-white px-12 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                      >
                        Submit Application
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-gold to-green">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-white mb-8">
              Together We Save Lives
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Your contribution makes a real difference in our community. 
              Join us in providing life-saving emergency services.
            </p>
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-white text-green px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Phone className="w-5 h-5" />
              <span>Contact Us on WhatsApp</span>
            </a>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default GetInvolved;