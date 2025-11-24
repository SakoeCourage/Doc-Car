import React, { useState } from 'react';
import { MapPin, Calendar, Clock, ChevronRight, ChevronLeft, CheckCircle, User, Star, ArrowLeft } from 'lucide-react';
import { Doctor } from '../types';

interface AppointmentBookingProps {
  onNavigate: (view: 'home') => void;
}

// Mock Data
const LOCATIONS = [
  { id: 'ny', name: 'New York Clinic', address: '123 Broadway, NY' },
  { id: 'la', name: 'Los Angeles Center', address: '456 Sunset Blvd, LA' },
  { id: 'chi', name: 'Chicago Health', address: '789 Michigan Ave, IL' },
  { id: 'hou', name: 'Houston Medical', address: '321 Main St, TX' }
];

const DOCTORS_DATA = [
  { id: 1, name: "Dr. James Wilson", specialty: "Cardiologist", location: 'ny', image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200", rating: 4.9 },
  { id: 2, name: "Dr. Sarah Chen", specialty: "Neurologist", location: 'ny', image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200", rating: 4.9 },
  { id: 3, name: "Dr. Michael Ross", specialty: "Orthopedic", location: 'la', image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200", rating: 4.8 },
  { id: 4, name: "Dr. Emily Parker", specialty: "Pediatrician", location: 'la', image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200", rating: 4.9 },
  { id: 5, name: "Dr. Robert Fox", specialty: "Dermatologist", location: 'chi', image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200", rating: 4.7 },
  { id: 6, name: "Dr. Linda Lee", specialty: "General Surgeon", location: 'hou', image: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=200&h=200", rating: 4.8 },
];

const TIME_SLOTS = [
  "09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:30 PM", "04:30 PM"
];

// Generate next 5 days
const getNextDays = () => {
  const days = [];
  const today = new Date();
  for (let i = 0; i < 5; i++) {
    const nextDay = new Date(today);
    nextDay.setDate(today.getDate() + i);
    days.push(nextDay);
  }
  return days;
};

export const AppointmentBooking: React.FC<AppointmentBookingProps> = ({ onNavigate }) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const availableDoctors = DOCTORS_DATA.filter(doc => doc.location === selectedLocation);
  const dates = getNextDays();

  const handleBook = () => {
    setIsLoading(true);
    // Simulate API booking
    setTimeout(() => {
      setIsLoading(false);
      setStep(4);
    }, 1500);
  };

  const resetBooking = () => {
    setStep(1);
    setSelectedLocation('');
    setSelectedDoctor(null);
    setSelectedDate('');
    setSelectedTime('');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-gray-500 hover:text-teal-600 transition">
            <ArrowLeft className="w-5 h-5" /> Back to Home
          </button>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-500">Step {step} of 4</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-gray-200 rounded-full mb-8">
          <div 
            className="h-full bg-teal-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${(step / 4) * 100}%` }}
          ></div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden min-h-[500px] flex flex-col">
          
          {/* STEP 1: SELECT LOCATION */}
          {step === 1 && (
            <div className="p-8 md:p-12 animate-in slide-in-from-right duration-300">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Select a Location</h2>
              <p className="text-gray-500 mb-8">Choose a clinic near you to find available specialists.</p>

              <div className="grid md:grid-cols-2 gap-6">
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc.id}
                    onClick={() => setSelectedLocation(loc.id)}
                    className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 flex items-start gap-4 ${
                      selectedLocation === loc.id 
                        ? 'border-teal-500 bg-teal-50 shadow-md' 
                        : 'border-gray-100 hover:border-teal-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className={`p-3 rounded-full ${selectedLocation === loc.id ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{loc.name}</h3>
                      <p className="text-gray-500 text-sm">{loc.address}</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-12 flex justify-end">
                <button 
                  onClick={() => setStep(2)}
                  disabled={!selectedLocation}
                  className="px-8 py-3 bg-teal-600 text-white rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-teal-700 transition flex items-center gap-2"
                >
                  Find Doctors <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: SELECT DOCTOR */}
          {step === 2 && (
            <div className="p-8 md:p-12 animate-in slide-in-from-right duration-300">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Choose a Specialist</h2>
              <p className="text-gray-500 mb-8">Available doctors at {LOCATIONS.find(l => l.id === selectedLocation)?.name}</p>

              {availableDoctors.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {availableDoctors.map((doc) => (
                    <div 
                      key={doc.id}
                      onClick={() => setSelectedDoctor(doc)}
                      className={`cursor-pointer p-4 rounded-2xl border-2 transition-all duration-300 flex items-center gap-4 ${
                        selectedDoctor?.id === doc.id 
                          ? 'border-teal-500 bg-teal-50 shadow-md transform scale-[1.02]' 
                          : 'border-gray-100 hover:border-teal-200 hover:bg-gray-50'
                      }`}
                    >
                      <img src={doc.image} alt={doc.name} className="w-16 h-16 rounded-full object-cover" />
                      <div>
                        <h3 className="font-bold text-gray-900">{doc.name}</h3>
                        <p className="text-teal-600 text-sm font-medium">{doc.specialty}</p>
                        <div className="flex items-center gap-1 text-xs text-yellow-500 mt-1">
                          <Star className="w-3 h-3 fill-current" /> {doc.rating} Rating
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <p>No doctors found for this location currently.</p>
                </div>
              )}

              <div className="mt-12 flex justify-between">
                <button 
                  onClick={() => setStep(1)}
                  className="px-6 py-3 text-gray-600 font-semibold hover:bg-gray-100 rounded-xl transition"
                >
                  Back
                </button>
                <button 
                  onClick={() => setStep(3)}
                  disabled={!selectedDoctor}
                  className="px-8 py-3 bg-teal-600 text-white rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-teal-700 transition flex items-center gap-2"
                >
                  Schedule Date <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: DATE & TIME */}
          {step === 3 && (
            <div className="p-8 md:p-12 animate-in slide-in-from-right duration-300">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Select Date & Time</h2>
              <p className="text-gray-500 mb-8">Booking with {selectedDoctor?.name}</p>

              <div className="space-y-8">
                {/* Date Selection */}
                <div>
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-teal-600" /> Available Dates
                  </h3>
                  <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    {dates.map((date, idx) => {
                       const isSelected = selectedDate === date.toISOString();
                       return (
                        <button
                          key={idx}
                          onClick={() => setSelectedDate(date.toISOString())}
                          className={`min-w-[100px] p-4 rounded-xl border transition-all text-center flex flex-col items-center justify-center gap-1 ${
                            isSelected 
                              ? 'bg-teal-600 text-white border-teal-600 shadow-md' 
                              : 'bg-white text-gray-700 border-gray-200 hover:border-teal-400'
                          }`}
                        >
                          <span className="text-xs font-medium uppercase opacity-80">
                            {date.toLocaleDateString('en-US', { weekday: 'short' })}
                          </span>
                          <span className="text-xl font-bold">
                            {date.getDate()}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Selection */}
                <div>
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-teal-600" /> Available Time Slots
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {TIME_SLOTS.map((time, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 px-4 rounded-lg text-sm font-semibold border transition-all ${
                          selectedTime === time
                            ? 'bg-teal-100 text-teal-700 border-teal-200'
                            : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-12 flex justify-between">
                <button 
                  onClick={() => setStep(2)}
                  className="px-6 py-3 text-gray-600 font-semibold hover:bg-gray-100 rounded-xl transition"
                >
                  Back
                </button>
                <button 
                  onClick={handleBook}
                  disabled={!selectedDate || !selectedTime || isLoading}
                  className="px-8 py-3 bg-teal-600 text-white rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-teal-700 transition flex items-center gap-2"
                >
                  {isLoading ? 'Processing...' : 'Confirm Appointment'}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: SUCCESS */}
          {step === 4 && (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-in zoom-in duration-300">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-6">
                <CheckCircle className="w-12 h-12" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Appointment Confirmed!</h2>
              <p className="text-gray-500 mb-8 max-w-md">
                You are scheduled with <span className="font-bold text-gray-800">{selectedDoctor?.name}</span> on{' '}
                <span className="font-bold text-gray-800">{new Date(selectedDate).toLocaleDateString()}</span> at{' '}
                <span className="font-bold text-gray-800">{selectedTime}</span>.
              </p>
              
              <div className="bg-gray-50 p-6 rounded-2xl w-full max-w-sm mb-8 border border-gray-100">
                <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-200">
                   <img src={selectedDoctor?.image} alt="doc" className="w-12 h-12 rounded-full object-cover" />
                   <div className="text-left">
                     <p className="font-bold text-gray-900">{selectedDoctor?.name}</p>
                     <p className="text-xs text-gray-500">{selectedDoctor?.specialty}</p>
                   </div>
                </div>
                <div className="space-y-2 text-sm text-left">
                   <div className="flex justify-between">
                      <span className="text-gray-500">Location:</span>
                      <span className="font-semibold text-gray-900">{LOCATIONS.find(l => l.id === selectedLocation)?.name}</span>
                   </div>
                   <div className="flex justify-between">
                      <span className="text-gray-500">Date:</span>
                      <span className="font-semibold text-gray-900">{new Date(selectedDate).toLocaleDateString()}</span>
                   </div>
                   <div className="flex justify-between">
                      <span className="text-gray-500">Time:</span>
                      <span className="font-semibold text-gray-900">{selectedTime}</span>
                   </div>
                </div>
              </div>

              <div className="flex gap-4">
                 <button 
                  onClick={() => onNavigate('home')}
                  className="px-8 py-3 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 transition"
                 >
                  Back to Home
                 </button>
                 <button 
                  onClick={resetBooking}
                  className="px-8 py-3 bg-white border border-gray-200 text-gray-600 rounded-xl font-bold hover:bg-gray-50 transition"
                 >
                  Book Another
                 </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
