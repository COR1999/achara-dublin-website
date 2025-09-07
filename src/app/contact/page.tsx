'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setSubmitMessage('Thank you for your message! We will get back to you within 24 hours.');
    setIsSubmitting(false);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="bg-gray-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Contact <span className="text-yellow-400">Us</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            We&apos;d love to hear from you. Get in touch with us for reservations, 
            inquiries, or just to say hello.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>
            
            <div className="space-y-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  📍 Visit Us
                </h3>
                <div className="text-gray-600">
                  <p className="text-lg mb-2">123 Temple Bar</p>
                  <p className="text-lg mb-2">Dublin 2, D02 XY45</p>
                  <p className="text-lg">Ireland</p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  📞 Call Us
                </h3>
                <div className="text-gray-600">
                  <p className="text-lg mb-2">
                    Main: <a href="tel:+35312345678" className="text-yellow-600 hover:underline">+353 1 234 5678</a>
                  </p>
                  <p className="text-lg">
                    Reservations: <a href="tel:+35312345679" className="text-yellow-600 hover:underline">+353 1 234 5679</a>
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  📧 Email Us
                </h3>
                <div className="text-gray-600">
                  <p className="text-lg mb-2">
                    General: <a href="mailto:hello@achara.ie" className="text-yellow-600 hover:underline">hello@achara.ie</a>
                  </p>
                  <p className="text-lg mb-2">
                    Reservations: <a href="mailto:reservations@achara.ie" className="text-yellow-600 hover:underline">reservations@achara.ie</a>
                  </p>
                  <p className="text-lg">
                    Events: <a href="mailto:events@achara.ie" className="text-yellow-600 hover:underline">events@achara.ie</a>
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  🕒 Opening Hours
                </h3>
                <div className="space-y-2 text-gray-600">
                  <div className="flex justify-between">
                    <span>Monday - Wednesday</span>
                    <span>5:00 PM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Thursday - Saturday</span>
                    <span>5:00 PM - 11:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>5:00 PM - 9:00 PM</span>
                  </div>
                  <div className="text-sm text-gray-500 mt-3">
                    *Kitchen closes 30 minutes before closing time
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  🚇 Getting Here
                </h3>
                <div className="text-gray-600">
                  <p className="mb-2"><strong>DART:</strong> Tara Street Station (5 min walk)</p>
                  <p className="mb-2"><strong>Bus:</strong> Multiple routes to Temple Bar area</p>
                  <p className="mb-2"><strong>Luas:</strong> Abbey Street (10 min walk)</p>
                  <p><strong>Parking:</strong> Q-Park Temple Bar, Trinity Street Car Park</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-8">Send us a Message</h2>
            
            <form onSubmit={handleSubmit} className="bg-white rounded-lg p-6 shadow-lg">
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder="Your full name"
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
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                >
                  <option value="">Select a subject</option>
                  <option value="reservation">Reservation Inquiry</option>
                  <option value="general">General Question</option>
                  <option value="feedback">Feedback</option>
                  <option value="event">Private Event</option>
                  <option value="catering">Catering</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-yellow-600 text-white py-3 rounded-lg font-semibold hover:bg-yellow-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-300"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {submitMessage && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 text-sm">{submitMessage}</p>
                </div>
              )}
            </form>

            <div className="mt-8 bg-gray-300 rounded-lg h-64 flex items-center justify-center">
              <div className="text-center text-gray-600">
                <div className="text-4xl mb-4">🗺️</div>
                <p className="text-lg">Interactive Map</p>
                <p className="text-sm">Google Maps embed would be integrated here</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}