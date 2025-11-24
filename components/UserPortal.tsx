import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  User, 
  CreditCard, 
  LogOut, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Download, 
  ChevronRight,
  MapPin,
  Edit2
} from 'lucide-react';

interface UserPortalProps {
  onLogout: () => void;
}

type Tab = 'dashboard' | 'appointments' | 'profile' | 'financials';

export const UserPortal: React.FC<UserPortalProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  // Mock Data
  const userProfile = {
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    phone: "+1 (555) 123-4567",
    bloodType: "O+",
    height: "180 cm",
    weight: "75 kg",
    address: "123 Health Avenue, New York, NY 10001",
    avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200&h=200&auto=format&fit=crop"
  };

  const appointments = [
    {
      id: "APT-2024-001",
      doctor: "Dr. James Wilson",
      specialty: "Cardiologist",
      date: "2024-03-15",
      time: "10:00 AM",
      status: "upcoming",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100&h=100"
    },
    {
      id: "APT-2024-002",
      doctor: "Dr. Sarah Chen",
      specialty: "Neurologist",
      date: "2024-02-28",
      time: "02:30 PM",
      status: "completed",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=100&h=100"
    },
    {
      id: "APT-2024-003",
      doctor: "Dr. Michael Ross",
      specialty: "Orthopedic",
      date: "2024-01-10",
      time: "11:15 AM",
      status: "cancelled",
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=100&h=100"
    }
  ];

  const transactions = [
    { id: "TRX-8859", date: "Mar 15, 2024", service: "Cardiology Consultation", amount: 150.00, status: "Pending" },
    { id: "TRX-7742", date: "Feb 28, 2024", service: "Neurology Follow-up", amount: 120.00, status: "Paid" },
    { id: "TRX-6631", date: "Jan 10, 2024", service: "MRI Scan (Knee)", amount: 450.00, status: "Refunded" },
    { id: "TRX-5520", date: "Dec 15, 2023", service: "General Checkup", amount: 80.00, status: "Paid" },
  ];

  const renderStatusBadge = (status: string) => {
    switch(status.toLowerCase()) {
      case 'upcoming': return <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 flex items-center gap-1"><Clock className="w-3 h-3" /> Upcoming</span>;
      case 'completed': return <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Completed</span>;
      case 'cancelled': case 'refunded': return <span className="px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 flex items-center gap-1"><XCircle className="w-3 h-3" /> {status}</span>;
      case 'paid': return <span className="px-3 py-1 rounded-full text-xs font-medium bg-teal-100 text-teal-700 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Paid</span>;
      case 'pending': return <span className="px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700 flex items-center gap-1"><Clock className="w-3 h-3" /> Pending</span>;
      default: return <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">{status}</span>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 bg-teal-900 text-white flex flex-col fixed h-full z-20 transition-all duration-300">
        <div className="p-6 flex items-center gap-3 border-b border-teal-800">
          <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center font-bold">D</div>
          <span className="font-bold text-xl hidden lg:block">Portal</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 p-3 rounded-xl transition ${activeTab === 'dashboard' ? 'bg-teal-700' : 'hover:bg-teal-800'}`}>
            <LayoutDashboard className="w-5 h-5" />
            <span className="hidden lg:block">Dashboard</span>
          </button>
          <button onClick={() => setActiveTab('appointments')} className={`w-full flex items-center gap-3 p-3 rounded-xl transition ${activeTab === 'appointments' ? 'bg-teal-700' : 'hover:bg-teal-800'}`}>
            <Calendar className="w-5 h-5" />
            <span className="hidden lg:block">Appointments</span>
          </button>
          <button onClick={() => setActiveTab('profile')} className={`w-full flex items-center gap-3 p-3 rounded-xl transition ${activeTab === 'profile' ? 'bg-teal-700' : 'hover:bg-teal-800'}`}>
            <User className="w-5 h-5" />
            <span className="hidden lg:block">My Profile</span>
          </button>
          <button onClick={() => setActiveTab('financials')} className={`w-full flex items-center gap-3 p-3 rounded-xl transition ${activeTab === 'financials' ? 'bg-teal-700' : 'hover:bg-teal-800'}`}>
            <CreditCard className="w-5 h-5" />
            <span className="hidden lg:block">Financials</span>
          </button>
        </nav>

        <div className="p-4 border-t border-teal-800">
          <button onClick={onLogout} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-500/20 text-red-200 hover:text-red-100 transition">
            <LogOut className="w-5 h-5" />
            <span className="hidden lg:block">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-20 lg:ml-64 p-8 animate-in fade-in duration-500">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 capitalize">{activeTab}</h1>
            <p className="text-gray-500">Welcome back, {userProfile.name}</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="text-right hidden sm:block">
                <p className="font-bold text-gray-900">{userProfile.name}</p>
                <p className="text-xs text-gray-500">Patient ID: #88392</p>
             </div>
             <img src={userProfile.avatar} alt="Profile" className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
          </div>
        </header>

        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                 <div className="flex justify-between items-start mb-4">
                    <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                       <Calendar className="w-6 h-6" />
                    </div>
                    <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-bold">Upcoming</span>
                 </div>
                 <p className="text-gray-500 text-sm">Next Appointment</p>
                 <h3 className="text-xl font-bold text-gray-900 mt-1">Mar 15, 10:00 AM</h3>
                 <p className="text-sm text-gray-600 mt-1">Dr. James Wilson</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                 <div className="flex justify-between items-start mb-4">
                    <div className="bg-teal-50 p-3 rounded-xl text-teal-600">
                       <CreditCard className="w-6 h-6" />
                    </div>
                 </div>
                 <p className="text-gray-500 text-sm">Total Spent</p>
                 <h3 className="text-2xl font-bold text-gray-900 mt-1">$1,240.00</h3>
                 <p className="text-sm text-teal-600 mt-1 flex items-center gap-1">+12% from last year</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                 <div className="flex justify-between items-start mb-4">
                    <div className="bg-purple-50 p-3 rounded-xl text-purple-600">
                       <User className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-gray-400">85% Complete</span>
                 </div>
                 <p className="text-gray-500 text-sm">Profile Status</p>
                 <div className="w-full h-2 bg-gray-100 rounded-full mt-3">
                    <div className="h-full bg-purple-500 rounded-full" style={{width: '85%'}}></div>
                 </div>
                 <p className="text-xs text-purple-600 mt-2 cursor-pointer hover:underline" onClick={() => setActiveTab('profile')}>Complete your profile</p>
              </div>
            </div>

            {/* Recent Appointments */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="text-lg font-bold text-gray-900">Recent Appointments</h3>
                 <button onClick={() => setActiveTab('appointments')} className="text-teal-600 text-sm font-semibold hover:underline">View All</button>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead>
                       <tr className="border-b border-gray-100 text-gray-500 text-sm">
                          <th className="pb-4 font-medium">Doctor</th>
                          <th className="pb-4 font-medium">Date & Time</th>
                          <th className="pb-4 font-medium">Status</th>
                          <th className="pb-4 font-medium text-right">Action</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                       {appointments.slice(0, 2).map((apt) => (
                          <tr key={apt.id} className="group hover:bg-gray-50 transition">
                             <td className="py-4">
                                <div className="flex items-center gap-3">
                                   <img src={apt.image} alt="" className="w-10 h-10 rounded-full object-cover" />
                                   <div>
                                      <p className="font-bold text-gray-900">{apt.doctor}</p>
                                      <p className="text-xs text-gray-500">{apt.specialty}</p>
                                   </div>
                                </div>
                             </td>
                             <td className="py-4 text-gray-600 text-sm">
                                <div>{apt.date}</div>
                                <div className="text-xs text-gray-400">{apt.time}</div>
                             </td>
                             <td className="py-4">{renderStatusBadge(apt.status)}</td>
                             <td className="py-4 text-right">
                                <button className="p-2 hover:bg-white hover:shadow-md rounded-lg transition text-gray-400 hover:text-teal-600">
                                   <ChevronRight className="w-4 h-4" />
                                </button>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
               </div>
            </div>
          </div>
        )}

        {/* APPOINTMENTS TAB */}
        {activeTab === 'appointments' && (
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
             <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-8 gap-4">
               <h3 className="text-lg font-bold text-gray-900">All Appointments</h3>
               <div className="flex gap-2">
                  <select className="bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg p-2.5 focus:ring-teal-500 focus:border-teal-500">
                     <option>All Status</option>
                     <option>Upcoming</option>
                     <option>Completed</option>
                     <option>Cancelled</option>
                  </select>
                  <button className="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-teal-700 transition">
                     Book New
                  </button>
               </div>
             </div>
             
             <div className="space-y-4">
                {appointments.map((apt) => (
                   <div key={apt.id} className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-2xl border border-gray-100 hover:shadow-md hover:border-teal-100 transition duration-200 bg-white">
                      <div className="flex items-center gap-4 mb-4 md:mb-0">
                         <img src={apt.image} alt="" className="w-16 h-16 rounded-xl object-cover" />
                         <div>
                            <h4 className="font-bold text-gray-900 text-lg">{apt.doctor}</h4>
                            <p className="text-teal-600 font-medium text-sm">{apt.specialty}</p>
                            <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                               <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {apt.date}</span>
                               <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {apt.time}</span>
                            </div>
                         </div>
                      </div>
                      <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                         {renderStatusBadge(apt.status)}
                         <button className="text-gray-400 hover:text-teal-600 text-sm font-semibold border-l border-gray-100 pl-4">Details</button>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             <div className="lg:col-span-1">
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 text-center">
                   <div className="relative inline-block">
                      <img src={userProfile.avatar} alt="Profile" className="w-32 h-32 rounded-full object-cover border-4 border-gray-50 mx-auto mb-4" />
                      <button className="absolute bottom-4 right-0 bg-teal-600 text-white p-2 rounded-full hover:bg-teal-700 transition">
                         <Edit2 className="w-4 h-4" />
                      </button>
                   </div>
                   <h3 className="text-xl font-bold text-gray-900">{userProfile.name}</h3>
                   <p className="text-gray-500 text-sm mb-6">Patient</p>
                   
                   <div className="grid grid-cols-3 gap-2 text-center mb-6">
                      <div className="bg-gray-50 p-2 rounded-xl">
                         <p className="text-xs text-gray-500">Blood</p>
                         <p className="font-bold text-gray-900">{userProfile.bloodType}</p>
                      </div>
                      <div className="bg-gray-50 p-2 rounded-xl">
                         <p className="text-xs text-gray-500">Height</p>
                         <p className="font-bold text-gray-900">{userProfile.height}</p>
                      </div>
                      <div className="bg-gray-50 p-2 rounded-xl">
                         <p className="text-xs text-gray-500">Weight</p>
                         <p className="font-bold text-gray-900">{userProfile.weight}</p>
                      </div>
                   </div>
                </div>
             </div>

             <div className="lg:col-span-2">
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                   <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <User className="w-5 h-5 text-teal-600" /> Personal Information
                   </h3>
                   <form className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                         <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">Full Name</label>
                            <input type="text" defaultValue={userProfile.name} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/50" />
                         </div>
                         <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                            <input type="text" defaultValue={userProfile.phone} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/50" />
                         </div>
                         <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-semibold text-gray-700">Email Address</label>
                            <input type="email" defaultValue={userProfile.email} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/50" />
                         </div>
                         <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-semibold text-gray-700">Address</label>
                            <div className="relative">
                               <MapPin className="absolute top-1/2 -translate-y-1/2 left-3 w-5 h-5 text-gray-400" />
                               <input type="text" defaultValue={userProfile.address} className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/50" />
                            </div>
                         </div>
                      </div>
                      <div className="flex justify-end pt-4">
                         <button className="px-6 py-2 bg-teal-600 text-white font-bold rounded-lg hover:bg-teal-700 transition">Save Changes</button>
                      </div>
                   </form>
                </div>
             </div>
          </div>
        )}

        {/* FINANCIALS TAB */}
        {activeTab === 'financials' && (
          <div className="space-y-6">
             {/* Summary Cards */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-teal-600 to-teal-800 rounded-2xl p-6 text-white shadow-lg">
                   <p className="text-teal-100 text-sm mb-1">Total Spent (YTD)</p>
                   <h3 className="text-3xl font-bold">$1,240.00</h3>
                   <div className="mt-4 flex items-center text-xs text-teal-200 bg-teal-900/30 w-max px-2 py-1 rounded">
                      <CheckCircle className="w-3 h-3 mr-1" /> All invoices clear
                   </div>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                   <p className="text-gray-500 text-sm mb-1">Last Transaction</p>
                   <h3 className="text-2xl font-bold text-gray-900">$150.00</h3>
                   <p className="text-xs text-gray-500 mt-2">Mar 15, 2024 • Cardiology</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                   <p className="text-gray-500 text-sm mb-1">Pending Payment</p>
                   <h3 className="text-2xl font-bold text-gray-900">$150.00</h3>
                   <button className="mt-3 text-xs bg-teal-100 text-teal-700 px-3 py-1 rounded-full font-bold hover:bg-teal-200 transition">Pay Now</button>
                </div>
             </div>

             {/* Transactions Table */}
             <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
               <h3 className="text-lg font-bold text-gray-900 mb-6">Transaction History</h3>
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead>
                       <tr className="border-b border-gray-100 text-gray-500 text-sm">
                          <th className="pb-4 font-medium pl-4">Transaction ID</th>
                          <th className="pb-4 font-medium">Date</th>
                          <th className="pb-4 font-medium">Service</th>
                          <th className="pb-4 font-medium">Amount</th>
                          <th className="pb-4 font-medium">Status</th>
                          <th className="pb-4 font-medium text-right pr-4">Invoice</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                       {transactions.map((trx) => (
                          <tr key={trx.id} className="hover:bg-gray-50 transition">
                             <td className="py-4 pl-4 font-medium text-gray-900">{trx.id}</td>
                             <td className="py-4 text-gray-600 text-sm">{trx.date}</td>
                             <td className="py-4 text-gray-600 text-sm">{trx.service}</td>
                             <td className="py-4 font-bold text-gray-900">${trx.amount.toFixed(2)}</td>
                             <td className="py-4">{renderStatusBadge(trx.status)}</td>
                             <td className="py-4 text-right pr-4">
                                <button className="text-gray-400 hover:text-teal-600 transition">
                                   <Download className="w-5 h-5" />
                                </button>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
               </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};