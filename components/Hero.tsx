import React from 'react';
import { ArrowRight, Calendar, Phone, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onBookNow?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookNow }) => {
  return (
    <div id="home" className="relative bg-gradient-to-br from-teal-700 to-teal-900 min-h-[90vh] overflow-hidden flex items-center">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full border-[80px] border-white/20"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-teal-900 to-transparent"></div>
        <div className="absolute top-20 left-10 w-24 h-24 bg-teal-500 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 pt-20 pb-12">
        {/* Left Content */}
        <div className="w-full md:w-1/2 text-white space-y-8 animate-in slide-in-from-left duration-700">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20 backdrop-blur-sm">
            <ShieldCheck className="w-4 h-4 text-teal-300" />
            <span className="text-teal-50 text-xs font-bold uppercase tracking-wider">Trusted Healthcare</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1]">
            Time to check up <br/>
            <span className="text-teal-300">view your life</span> <br/>
            stress free!
          </h1>
          
          <p className="text-teal-100 text-lg md:text-xl max-w-lg leading-relaxed opacity-90">
            Experience world-class healthcare with our advanced appointment system. 
            Connect with top specialists instantly and manage your health journey.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={onBookNow}
              className="px-8 py-4 bg-teal-400 text-teal-950 font-bold rounded-full hover:bg-teal-300 transition shadow-lg hover:shadow-teal-400/20 transform hover:-translate-y-1 flex items-center gap-2"
            >
              Book Appointment
              <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}
              className="px-8 py-4 bg-transparent border border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Contact Support
            </button>
          </div>
          
          <div className="pt-8 flex items-center gap-8 text-sm text-teal-200/80">
            <div>
              <p className="text-3xl font-bold text-white">15k+</p>
              <p>Happy Patients</p>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div>
              <p className="text-3xl font-bold text-white">350+</p>
              <p>Expert Doctors</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 relative flex justify-center md:justify-end animate-in slide-in-from-right duration-700 delay-200">
           <div className="relative z-10 w-[85%] md:w-[80%] aspect-[3/4] md:aspect-auto">
             <div className="absolute inset-0 bg-teal-500 rounded-[3rem] rotate-6 opacity-20"></div>
             <img 
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop"
                alt="Professional Doctor" 
                className="relative z-10 w-full h-full object-cover rounded-[3rem] shadow-2xl border-4 border-white/10"
             />
             
             {/* Floating Badge */}
             <div className="absolute bottom-12 -left-8 md:-left-12 bg-white p-5 rounded-3xl shadow-xl flex items-center gap-4 animate-bounce duration-[4000ms] max-w-[200px] z-20">
               <div className="bg-teal-100 p-3 rounded-2xl text-teal-600">
                 <Calendar className="w-6 h-6" />
               </div>
               <div>
                 <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Next Slot</p>
                 <p className="text-teal-900 font-bold text-sm">Today, 2:00 PM</p>
               </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};
