import React from 'react';
import { CheckCircle, Users, Award, Clock } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_#f0fdfa_0%,_transparent_40%)] pointer-events-none"></div>
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-1/2">
             <div className="relative">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-teal-100 rounded-full blur-3xl opacity-50"></div>
                <img 
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1000&auto=format&fit=crop" 
                  alt="Modern Hospital Interior" 
                  className="rounded-[3rem] shadow-2xl relative z-10 w-full object-cover aspect-[4/3]"
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl z-20 max-w-xs border border-teal-50 hidden md:block">
                   <div className="flex items-center gap-4 mb-3">
                      <div className="bg-teal-100 p-3 rounded-full text-teal-600">
                        <Users className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-3xl font-bold text-gray-900">99%</p>
                        <p className="text-xs text-gray-500 uppercase font-semibold">Patient Satisfaction</p>
                      </div>
                   </div>
                   <p className="text-sm text-gray-600">Based on verified reviews from our mobile and web platform users.</p>
                </div>
             </div>
          </div>

          <div className="w-full lg:w-1/2 space-y-8">
             <div>
                <span className="text-teal-600 font-bold uppercase tracking-wider text-sm">Who We Are</span>
                <h2 className="text-4xl font-bold text-gray-900 mt-2 leading-tight">
                   Redefining Healthcare <br/> with <span className="text-teal-600">Compassion & Tech</span>
                </h2>
             </div>
             
             <p className="text-gray-600 text-lg leading-relaxed">
                DocCare is more than just an appointment app. We are a comprehensive healthcare ecosystem designed to bridge the gap between patients and world-class medical specialists. Our mission is to make quality healthcare accessible, efficient, and stress-free.
             </p>

             <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { title: "Expert Specialists", icon: Award },
                  { title: "24/7 Support", icon: Clock },
                  { title: "Easy Booking", icon: CheckCircle },
                  { title: "Family Care", icon: Users }
                ].map((item, idx) => (
                   <div key={idx} className="flex items-center gap-3">
                      <div className="bg-teal-50 p-2 rounded-lg text-teal-600">
                         <item.icon className="w-5 h-5" />
                      </div>
                      <span className="font-semibold text-gray-800">{item.title}</span>
                   </div>
                ))}
             </div>

             <div className="pt-4">
               <button className="px-8 py-4 bg-gray-900 text-white font-bold rounded-full hover:bg-gray-800 transition shadow-lg flex items-center gap-2">
                 Learn More About Us
               </button>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};