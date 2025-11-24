import React from 'react';
import { Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Eleanor Pena",
      role: "Patient",
      image: "https://picsum.photos/100/100?random=10",
      text: "The service was absolutely wonderful. The doctors were attentive and the booking process was seamless via the app."
    },
    {
      name: "Cameron Williamson",
      role: "Patient",
      image: "https://picsum.photos/100/100?random=11",
      text: "I used the AI assistant to find the right specialist for my back pain. It was incredibly accurate and helpful!"
    },
    {
      name: "Jenny Wilson",
      role: "Patient",
      image: "https://picsum.photos/100/100?random=12",
      text: "Clean facilities, professional staff, and very little waiting time. Highly recommended for busy professionals."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Patient Stories</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">See what our community has to say about their experience with DocCare.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-gray-50 rounded-2xl p-8 hover:bg-white hover:shadow-xl transition duration-300 border border-transparent hover:border-teal-50">
               <div className="flex gap-1 text-yellow-400 mb-6">
                 {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
               </div>
               <p className="text-gray-600 mb-8 leading-relaxed italic">"{review.text}"</p>
               
               <div className="flex items-center gap-4">
                 <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-teal-100" />
                 <div>
                   <h4 className="font-bold text-gray-900">{review.name}</h4>
                   <p className="text-xs text-teal-600 font-medium uppercase tracking-wider">{review.role}</p>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};