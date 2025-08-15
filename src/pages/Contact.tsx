import React, { useState } from 'react';
import { Phone, Facebook, MapPin, Mail, Send, CheckCircle } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Contact form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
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
      <section className="py-20 bg-gradient-to-br from-gold via-black to-gray-900">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-16">
              <Phone className="w-20 h-20 text-gold mx-auto mb-6 animate-pulse" />
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Contact <span className="text-gold">Us</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Reach out to us for emergencies, questions, or to learn more about our services. 
                We're always here to help our community.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-white text-black">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-center mb-16">
              Get in <span className="text-gold">Touch</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <AnimatedSection animation="fade-up" delay={100}>
              <div className="text-center group">
                <div className="bg-green/10 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 group-hover:bg-green/20 transition-all duration-300">
                  <Phone className="w-12 h-12 text-green group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-green mb-4">WhatsApp</h3>
                <p className="text-gray-600 mb-6">
                  Our primary communication method for emergencies and general inquiries.
                </p>
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-green text-white px-6 py-3 rounded-full font-medium hover:bg-green/90 transition-colors duration-300"
                >
                  <Phone className="w-4 h-4" />
                  <span>Message Us</span>
                </a>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <div className="text-center group">
                <div className="bg-blue-50 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-100 transition-all duration-300">
                  <Facebook className="w-12 h-12 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-blue-600 mb-4">Facebook</h3>
                <p className="text-gray-600 mb-6">
                  Join our Facebook community for updates and community discussions.
                </p>
                <a
                  href="https://www.facebook.com/groups/5235231376591491/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-full font-medium hover:bg-blue-700 transition-colors duration-300"
                >
                  <Facebook className="w-4 h-4" />
                  <span>Visit Page</span>
                </a>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={300}>
              <div className="text-center group">
                <div className="bg-gold/10 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 group-hover:bg-gold/20 transition-all duration-300">
                  <MapPin className="w-12 h-12 text-gold group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-gold mb-4">Location</h3>
                <p className="text-gray-600 mb-6">
                  Proudly serving the Brakpan community in Gauteng, South Africa.
                </p>
                <div className="bg-gold/10 rounded-lg px-4 py-3">
                  <p className="font-medium text-gray-700">Brakpan, Gauteng</p>
                  <p className="text-sm text-gray-600">South Africa</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-6">
                  Send Us a <span className="text-gold">Message</span>
                </h2>
                <p className="text-xl text-gray-600">
                  Have a question or need more information? Fill out the form below and we'll get back to you.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <AnimatedSection animation="fade-right">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>
                    <div className="space-y-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-green/10 rounded-lg p-3">
                          <Phone className="w-6 h-6 text-green" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800">Emergency WhatsApp</h4>
                          <p className="text-gray-600">Available 24/7 for emergency response</p>
                          <a
                            href="https://wa.me/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green hover:text-green/80 transition-colors duration-200"
                          >
                            Click to message us
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4">
                        <div className="bg-blue-50 rounded-lg p-3">
                          <Facebook className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800">Facebook Group</h4>
                          <p className="text-gray-600">Community updates and discussions</p>
                          <a
                            href="https://www.facebook.com/groups/5235231376591491/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-500 transition-colors duration-200"
                          >
                            Join our community
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4">
                        <div className="bg-gold/10 rounded-lg p-3">
                          <MapPin className="w-6 h-6 text-gold" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800">Service Area</h4>
                          <p className="text-gray-600">Brakpan, Gauteng, South Africa</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                    <h4 className="font-bold text-red-700 mb-2">Emergency?</h4>
                    <p className="text-red-600">
                      For medical emergencies, contact us immediately via WhatsApp. 
                      Do not use the contact form for urgent situations.
                    </p>
                  </div>
                </div>
              </AnimatedSection>

              {/* Contact Form */}
              <AnimatedSection animation="fade-left">
                <div className="bg-white rounded-xl shadow-lg p-8">
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <CheckCircle className="w-16 h-16 text-green mx-auto mb-6" />
                      <h3 className="text-2xl font-bold text-green mb-4">Message Sent!</h3>
                      <p className="text-gray-600">
                        Thank you for contacting us. We'll get back to you soon!
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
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

                      <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                          Subject *
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-200"
                        >
                          <option value="">Select a subject</option>
                          <option value="general">General Inquiry</option>
                          <option value="volunteer">Volunteer Interest</option>
                          <option value="services">Services Information</option>
                          <option value="donation">Donation Information</option>
                          <option value="partnership">Partnership Opportunity</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-200"
                          placeholder="Tell us how we can help you..."
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-gold hover:bg-gold/90 text-white px-6 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3"
                      >
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                      </button>
                    </form>
                  )}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;