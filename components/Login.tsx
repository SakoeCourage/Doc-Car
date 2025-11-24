import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, ShieldCheck, HeartPulse, ArrowLeft, Loader2, Lock } from 'lucide-react';

interface LoginProps {
  onNavigate: (view: 'home' | 'signup') => void;
  onLoginSuccess: () => void;
}

export const Login: React.FC<LoginProps> = ({ onNavigate, onLoginSuccess }) => {
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);

  // Focus next input logic for OTP
  const handleOtpChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    if (element.nextSibling && element.value !== "") {
      (element.nextSibling as HTMLInputElement).focus();
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    // Simulate API call to send OTP
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 1500);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess();
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 md:p-16 lg:p-24 relative animate-in slide-in-from-left duration-500">
        <button 
          onClick={() => onNavigate('home')}
          className="absolute top-8 left-8 text-gray-500 hover:text-teal-600 flex items-center gap-2 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <div className="max-w-md w-full mx-auto">
          <div className="flex items-center gap-2 mb-8">
            <div className="bg-teal-100 p-2 rounded-lg">
              <HeartPulse className="w-6 h-6 text-teal-600" />
            </div>
            <span className="text-xl font-bold text-gray-900">DocCare</span>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {step === 'email' ? 'Welcome Back' : 'Verify Identity'}
          </h1>
          <p className="text-gray-500 mb-8">
            {step === 'email' 
              ? 'Enter your email to access your patient portal.' 
              : `We've sent a 4-digit code to ${email}`}
          </p>

          {step === 'email' ? (
            <form onSubmit={handleEmailSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="name@example.com" 
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition" 
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-3 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 transition shadow-lg hover:shadow-teal-500/30 flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Send OTP Code <ArrowRight className="w-5 h-5" /></>}
              </button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="space-y-8">
               <div className="flex justify-center gap-3">
                {otp.map((data, index) => (
                  <input
                    className="w-14 h-14 text-center border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:ring-0 text-xl font-bold bg-gray-50"
                    type="text"
                    name="otp"
                    maxLength={1}
                    key={index}
                    value={data}
                    onChange={e => handleOtpChange(e.target, index)}
                    onFocus={e => e.target.select()}
                  />
                ))}
              </div>

              <div className="flex flex-col gap-4">
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 transition shadow-lg hover:shadow-teal-500/30 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Verify & Login <ShieldCheck className="w-5 h-5" /></>}
                </button>
                <button 
                  type="button" 
                  onClick={() => setStep('email')}
                  className="text-sm text-gray-500 hover:text-teal-600 font-medium"
                >
                  Change email address
                </button>
              </div>
            </form>
          )}

          <div className="mt-8 pt-8 border-t border-gray-100 text-center text-sm text-gray-500">
            Don't have an account? {' '}
            <button onClick={() => onNavigate('signup')} className="text-teal-600 font-bold hover:underline">
              Sign up for free
            </button>
          </div>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:block lg:w-1/2 bg-teal-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-800/90 to-teal-900/90 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1579684385136-157d254b9759?q=80&w=2000&auto=format&fit=crop" 
          alt="Doctor" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 h-full flex flex-col justify-end p-16 text-white">
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 mb-8">
            <h2 className="text-3xl font-bold mb-4">Patient Portal Access</h2>
            <p className="text-teal-100 leading-relaxed">
              Securely access your medical records, schedule appointments, and communicate with your healthcare providers through our encrypted system.
            </p>
          </div>
          <div className="flex items-center gap-2 text-teal-200 text-sm">
            <ShieldCheck className="w-4 h-4" />
            <span>256-bit End-to-end Encryption</span>
          </div>
        </div>
      </div>
    </div>
  );
};