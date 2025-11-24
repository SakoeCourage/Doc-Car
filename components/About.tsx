import React from 'react';
import { Star, Clock, MoreHorizontal } from 'lucide-react';

interface AboutProps {
  onBookNow?: () => void;
  onViewAll?: () => void;
}

export const About: React.FC<AboutProps> = ({ onBookNow, onViewAll }) => {
  const doctors = [
    {
      name: "Dr. James Wilson",
      specialty: "Cardiologist",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=400",
      rating: 4.9,
      reviews: 124,
      bg: "bg-blue-50"
    },
    {
      name: "Dr. Sarah Chen",
      specialty: "Neurologist",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400&h=400",
      rating: 4.9,
      reviews: 98,
      bg: "bg-teal-50"
    },
    {
      name: "Dr. Michael Ross",
      specialty: "Orthopedic",
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400&h=400",
      rating: 4.8,
      reviews: 156,
      bg: "bg-indigo-50"
    }
  ];

  return (
    <section className="py-24 bg-white" id="doctors">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
                <span className="text-teal-600 font-bold uppercase tracking-wider text-sm">Our Specialists</span>
                <h2 className="text-4xl font-bold text-gray-900 mt-2">Doctor Appointments</h2>
                <p className="text-gray-500 mt-4 text-lg">
                    Choose from our team of highly qualified medical professionals. Book your slot easily and get the care you deserve.
                </p>
            </div>
            <button 
              onClick={onViewAll}
              className="px-6 py-3 border border-gray-200 rounded-full font-semibold hover:bg-gray-50 transition text-gray-600 whitespace-nowrap"
            >
                View All Doctors
            </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doc, idx) => (
                <div key={idx} className="group relative bg-white rounded-[2rem] p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300">
                    <div className="absolute top-6 right-6">
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition">
                            <MoreHorizontal className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="flex flex-col items-center text-center pt-4">
                        <div className={`p-1 rounded-full ${doc.bg} mb-4`}>
                             <img 
                                src={doc.image} 
                                alt={doc.name} 
                                className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-md group-hover:scale-105 transition duration-500" 
                             />
                        </div>
                        
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">{doc.name}</h3>
                        <p className="text-teal-600 font-medium mb-4">{doc.specialty}</p>
                        
                        <div className="flex items-center gap-6 w-full justify-center mb-6 text-sm text-gray-500 border-y border-gray-50 py-4">
                            <div className="flex flex-col items-center">
                                <div className="flex items-center gap-1 text-gray-900 font-bold text-base">
                                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                    {doc.rating}
                                </div>
                                <span>Rating</span>
                            </div>
                            <div className="w-px h-8 bg-gray-200"></div>
                            <div className="flex flex-col items-center">
                                <span className="text-gray-900 font-bold text-base">{doc.reviews}</span>
                                <span>Reviews</span>
                            </div>
                        </div>

                        <button 
                            onClick={onBookNow}
                            className="w-full py-4 bg-gray-50 text-gray-900 font-bold rounded-xl group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300 flex items-center justify-center gap-2"
                        >
                            Book Appointment
                        </button>
                    </div>
                </div>
            ))}
        </div>
    
        <div className="mt-20 bg-teal-50 rounded-[3rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex items-center gap-6">
                 <div className="bg-white p-4 rounded-full shadow-md text-teal-600">
                    <Clock className="w-8 h-8" />
                 </div>
                 <div>
                    <h4 className="text-xl font-bold text-gray-900">Opening Hours</h4>
                    <p className="text-gray-600">Mon - Sat: 8:00 AM - 9:00 PM</p>
                 </div>
            </div>
             <div className="h-px w-full md:w-px md:h-16 bg-teal-200"></div>
            <div className="md:text-center">
                 <h4 className="text-xl font-bold text-gray-900">Emergency Call</h4>
                 <p className="text-teal-600 font-bold text-2xl">+1 (555) 000-1234</p>
            </div>
        </div>
      </div>
    </section>
  );
};