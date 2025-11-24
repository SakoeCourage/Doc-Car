import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyChooseUs } from './components/WhyChooseUs';
import { About } from './components/About';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AIChat } from './components/AIChat';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { AppointmentBooking } from './components/AppointmentBooking';

type ViewState = 'home' | 'login' | 'signup' | 'booking';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');

  const handleNavigate = (view: ViewState) => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setCurrentView(view);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {currentView === 'home' && (
        <>
          <Navbar onNavigate={handleNavigate} />
          <main className="flex-grow">
            <Hero onBookNow={() => handleNavigate('booking')} />
            <WhyChooseUs />
            <Services />
            <About onBookNow={() => handleNavigate('booking')} />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
          <AIChat />
        </>
      )}

      {currentView === 'login' && (
        <Login 
          onNavigate={handleNavigate} 
          onLoginSuccess={() => handleNavigate('home')} 
        />
      )}

      {currentView === 'signup' && (
        <Signup 
          onNavigate={handleNavigate} 
          onSignupSuccess={() => handleNavigate('login')} 
        />
      )}

      {currentView === 'booking' && (
        <AppointmentBooking onNavigate={handleNavigate} />
      )}
    </div>
  );
};

export default App;
