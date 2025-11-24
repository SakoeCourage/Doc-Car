import React from 'react';
import { Microscope, Activity, Heart, Brain, Baby, Stethoscope, ArrowRight } from 'lucide-react';

export const Services: React.FC = () => {
  const services = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Neurology",
      desc: "Comprehensive care for neurological disorders and brain health."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Cardiology",
      desc: "Advanced heart care, diagnostics and surgical interventions."
    },
    {
      icon: <Baby className="w-8 h-8" />,
      title: "Pediatrics",
      desc: "Specialized medical care for infants, children, and adolescents."
    },
    {
      icon: <Microscope className="w-8 h-8" />,
      title: "Diagnostics",
      desc: "State-of-the-art laboratory testing and imaging services."
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Therapy",
      desc: "Physical rehabilitation and occupational therapy sessions."
    },
    {
      icon: <Stethoscope className="w-8 h-8" />,
      title: "General Care",
      desc: "Routine checkups and preventive medicine for all ages."
    }
  ];

  return (
    <section className="py-24 bg-gray-50" id="services">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
           <span className="text-teal-600 font-bold uppercase tracking-wider text-sm">Our Departments</span>
           <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Stated Services</h2>
           <p className="text-gray-600">
             We offer a wide range of specialized medical services designed to meet your needs with the highest standards of care.
           </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl hover:shadow-xl transition-all duration-300 group border border-gray-100 hover:border-teal-100">
              <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 mb-6 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-500 mb-6 leading-relaxed">
                {service.desc}
              </p>
              
              <a href="#" className="inline-flex items-center gap-2 text-teal-600 font-semibold group-hover:gap-3 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
        
        {/* Bottom Banner */}
        <div className="mt-16 bg-teal-900 rounded-3xl p-10 text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_white_0%,_transparent_70%)]"></div>
             <div className="relative z-10">
                 <h3 className="text-3xl font-bold text-white mb-4">Affatural Protoices</h3>
                 <p className="text-teal-200 mb-8 max-w-2xl mx-auto">
                    We follow strict medical protocols to ensure patient safety and the effectiveness of our treatments.
                 </p>
                 <button className="px-8 py-3 bg-white text-teal-900 font-bold rounded-full hover:bg-teal-50 transition">
                    View Protocols
                 </button>
             </div>
        </div>
      </div>
    </section>
  );
};