import React, { useState, useMemo } from 'react';
import { Search, MapPin, Filter, Star, Calendar, Clock, ArrowLeft, ChevronDown } from 'lucide-react';

interface DoctorListingProps {
  onNavigate: (view: 'home' | 'booking') => void;
}

// Extended Mock Data
const ALL_DOCTORS = [
  { id: 1, name: "Dr. James Wilson", specialty: "Cardiologist", location: "New York", availability: "Available Today", image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=400", rating: 4.9, reviews: 120, price: 150 },
  { id: 2, name: "Dr. Sarah Chen", specialty: "Neurologist", location: "New York", availability: "Available Tomorrow", image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400&h=400", rating: 4.9, reviews: 98, price: 180 },
  { id: 3, name: "Dr. Michael Ross", specialty: "Orthopedic", location: "Los Angeles", availability: "Available Today", image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400&h=400", rating: 4.8, reviews: 156, price: 200 },
  { id: 4, name: "Dr. Emily Parker", specialty: "Pediatrician", location: "Los Angeles", availability: "Available Tomorrow", image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400&h=400", rating: 4.9, reviews: 88, price: 130 },
  { id: 5, name: "Dr. Robert Fox", specialty: "Dermatologist", location: "Chicago", availability: "Available Today", image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=400", rating: 4.7, reviews: 210, price: 160 },
  { id: 6, name: "Dr. Linda Lee", specialty: "General Surgeon", location: "Houston", availability: "Weekend Only", image: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=400&h=400", rating: 4.8, reviews: 134, price: 250 },
  { id: 7, name: "Dr. William Smith", specialty: "Cardiologist", location: "Chicago", availability: "Available Today", image: "https://images.unsplash.com/photo-1582750433449-d22b1c74caf6?auto=format&fit=crop&q=80&w=400&h=400", rating: 4.6, reviews: 75, price: 145 },
  { id: 8, name: "Dr. Anita Patel", specialty: "Neurologist", location: "Houston", availability: "Available Tomorrow", image: "https://images.unsplash.com/photo-1651008325506-71d34584f317?auto=format&fit=crop&q=80&w=400&h=400", rating: 5.0, reviews: 45, price: 190 },
];

export const DoctorListing: React.FC<DoctorListingProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [selectedAvailability, setSelectedAvailability] = useState('All');

  // Extract unique values for filters
  const locations = ['All', ...Array.from(new Set(ALL_DOCTORS.map(d => d.location)))];
  const specialties = ['All', ...Array.from(new Set(ALL_DOCTORS.map(d => d.specialty)))];
  const availabilities = ['All', ...Array.from(new Set(ALL_DOCTORS.map(d => d.availability)))];

  // Filter Logic
  const filteredDoctors = useMemo(() => {
    return ALL_DOCTORS.filter(doc => {
      const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            doc.specialty.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLocation = selectedLocation === 'All' || doc.location === selectedLocation;
      const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
      const matchesAvailability = selectedAvailability === 'All' || doc.availability === selectedAvailability;

      return matchesSearch && matchesLocation && matchesSpecialty && matchesAvailability;
    });
  }, [searchQuery, selectedLocation, selectedSpecialty, selectedAvailability]);

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-6">
      <div className="container mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <button 
              onClick={() => onNavigate('home')} 
              className="flex items-center gap-2 text-gray-500 hover:text-teal-600 mb-2 transition"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </button>
            <h1 className="text-3xl font-bold text-gray-900">Find Your Specialist</h1>
            <p className="text-gray-500 mt-1">Browse our list of qualified doctors and book an appointment.</p>
          </div>
          
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search doctor name or specialty..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500/50 shadow-sm transition"
            />
          </div>
        </div>

        {/* Filters Bar */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-10 flex flex-col lg:flex-row gap-6 items-center">
          <div className="flex items-center gap-2 text-teal-600 font-semibold min-w-[100px]">
            <Filter className="w-5 h-5" /> Filters:
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
            {/* Location Filter */}
            <div className="relative">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-1 block">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <select 
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500/30 cursor-pointer"
                >
                  {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
              </div>
            </div>

            {/* Specialty Filter */}
            <div className="relative">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-1 block">Specialty</label>
              <div className="relative">
                <Star className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <select 
                  value={selectedSpecialty}
                  onChange={(e) => setSelectedSpecialty(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500/30 cursor-pointer"
                >
                  {specialties.map(spec => <option key={spec} value={spec}>{spec}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
              </div>
            </div>

            {/* Availability Filter */}
            <div className="relative">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-1 block">Availability</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <select 
                  value={selectedAvailability}
                  onChange={(e) => setSelectedAvailability(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500/30 cursor-pointer"
                >
                  {availabilities.map(avail => <option key={avail} value={avail}>{avail}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
              </div>
            </div>
          </div>

          <button 
             onClick={() => {
                setSearchQuery('');
                setSelectedLocation('All');
                setSelectedSpecialty('All');
                setSelectedAvailability('All');
             }}
             className="text-sm text-gray-500 hover:text-red-500 whitespace-nowrap underline"
          >
             Reset Filters
          </button>
        </div>

        {/* Results Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDoctors.map((doc) => (
              <div key={doc.id} className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:border-teal-100 transition-all duration-300 group flex flex-col">
                <div className="relative mb-4 overflow-hidden rounded-2xl aspect-square">
                   <div className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-gray-800 shadow-sm">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" /> {doc.rating}
                   </div>
                   <img src={doc.image} alt={doc.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                     <div>
                        <h3 className="font-bold text-gray-900 text-lg leading-tight">{doc.name}</h3>
                        <p className="text-teal-600 font-medium text-sm">{doc.specialty}</p>
                     </div>
                     <div className="text-right">
                        <p className="font-bold text-gray-900">${doc.price}</p>
                        <p className="text-xs text-gray-400">/visit</p>
                     </div>
                  </div>
                  
                  <div className="space-y-2 mt-4 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      {doc.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className={`w-4 h-4 ${doc.availability.includes('Today') ? 'text-green-500' : 'text-gray-400'}`} />
                      <span className={doc.availability.includes('Today') ? 'text-green-600 font-medium' : ''}>
                        {doc.availability}
                      </span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => onNavigate('booking')}
                  className="w-full mt-6 py-3 bg-gray-50 text-gray-900 font-bold rounded-xl group-hover:bg-teal-600 group-hover:text-white transition-colors duration-200"
                >
                  Book Appointment
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
              <Search className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">No doctors found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your filters or search terms.</p>
            <button 
               onClick={() => {
                setSearchQuery('');
                setSelectedLocation('All');
                setSelectedSpecialty('All');
                setSelectedAvailability('All');
             }}
             className="mt-6 px-6 py-2 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};