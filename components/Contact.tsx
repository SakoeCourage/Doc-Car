import React from 'react';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-teal-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-teal-100/50 skew-x-12 transform origin-bottom translate-x-32 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
           <span className="text-teal-600 font-bold uppercase tracking-wider text-sm">Get In Touch</span>
           <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Contact Our Support</h2>
           <p className="text-gray-600">
             Have questions about our services or need help booking an appointment? Our team is ready to assist you.
           </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Contact Info Cards */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-teal-50 flex items-start gap-6 hover:shadow-xl transition-all duration-300">
              <div className="bg-teal-100 p-4 rounded-2xl text-teal-600">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Phone Number</h3>
                <p className="text-gray-500 mb-1">Emergency Cases</p>
                <p className="text-teal-600 font-bold text-lg">+1 (555) 000-1234</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg border border-teal-50 flex items-start gap-6 hover:shadow-xl transition-all duration-300">
              <div className="bg-teal-100 p-4 rounded-2xl text-teal-600">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Email Address</h3>
                <p className="text-gray-500 mb-1">For General Enquiries</p>
                <p className="text-teal-600 font-bold text-lg">support@doccare.ai</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg border border-teal-50 flex items-start gap-6 hover:shadow-xl transition-all duration-300">
              <div className="bg-teal-100 p-4 rounded-2xl text-teal-600">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Location</h3>
                <p className="text-gray-500 mb-1">Main Headquarters</p>
                <p className="text-teal-600 font-bold text-lg">123 Health Avenue, Medical District, NY</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-teal-50">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 ml-1">First Name</label>
                  <input type="text" placeholder="John" className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 ml-1">Last Name</label>
                  <input type="text" placeholder="Doe" className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 ml-1">Email Address</label>
                <input type="email" placeholder="john@example.com" className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition" />
              </div>

              <div className="space-y-2">
                 <label className="text-sm font-semibold text-gray-700 ml-1">Message</label>
                 <textarea rows={4} placeholder="How can we help you?" className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition resize-none"></textarea>
              </div>

              <button className="w-full py-4 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 transition shadow-lg hover:shadow-teal-500/30 flex items-center justify-center gap-2 transform active:scale-95 duration-200">
                Send Message
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};