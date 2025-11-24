import React, { useState } from 'react';
import { Mail, ArrowRight, User, Lock, HeartPulse, ArrowLeft, Loader2 } from 'lucide-react';

interface SignupProps {
  onNavigate: (view: 'home' | 'login') => void;
  onSignupSuccess: () => void;
}

export const Signup: React.FC<SignupProps> = ({ onNavigate, onSignupSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate Signup API
    setTimeout(() => {
      setIsLoading(false);
      onSignupSuccess();
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Side - Image */}
      <div className="hidden lg:block lg:w-1/2 bg-teal-900 relative overflow-hidden order-last">
        <div className="absolute inset-0 bg-gradient-to-bl from-teal-800/90 to-teal-900/90 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1550831147-727e05ac2095?q=80&w=2000&auto=format&fit=crop" 
          alt="Hospital" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 h-full flex flex-col justify-between p-16 text-white">
          <div className="flex justify-end">
             <div className="flex items-center gap-2 text-white font-bold text-xl">
               <HeartPulse className="w-6 h-6" /> DocCare
             </div>
          </div>
          <div>
            <h2 className="text-4xl font-bold mb-6">Join Our Health Community</h2>
            <p className="text-teal-100 text-lg leading-relaxed max-w-lg">
              Experience the future of healthcare. Instant appointments, AI health assistance, and top-tier specialists at your fingertips.
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 md:p-16 lg:p-24 relative animate-in slide-in-from-right duration-500">
        <button 
          onClick={() => onNavigate('home')}
          className="absolute top-8 left-8 text-gray-500 hover:text-teal-600 flex items-center gap-2 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <div className="max-w-md w-full mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
          <p className="text-gray-500 mb-8">Start your healthy journey with us today.</p>

          <form onSubmit={handleSignup} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="text" 
                  required
                  placeholder="John Doe" 
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="email" 
                  required
                  placeholder="name@example.com" 
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••" 
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition" 
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500 my-2">
              <input type="checkbox" id="terms" required className="w-4 h-4 text-teal-600 rounded border-gray-300 focus:ring-teal-500" />
              <label htmlFor="terms">I agree to the <a href="#" className="text-teal-600 hover:underline">Terms</a> and <a href="#" className="text-teal-600 hover:underline">Privacy Policy</a></label>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-3 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 transition shadow-lg hover:shadow-teal-500/30 flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Create Account <ArrowRight className="w-5 h-5" /></>}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-100 text-center text-sm text-gray-500">
            Already have an account? {' '}
            <button onClick={() => onNavigate('login')} className="text-teal-600 font-bold hover:underline">
              Log in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};