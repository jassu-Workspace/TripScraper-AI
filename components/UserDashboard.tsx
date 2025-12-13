import React from 'react';
import { UserProfile } from '../types';
import { User, MapPin, Phone, Calendar, LogOut, Settings, Heart, Clock } from 'lucide-react';

interface UserDashboardProps {
  user: UserProfile;
  onLogout: () => void;
  onNewTrip: () => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user, onLogout, onNewTrip }) => {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
          <button 
            onClick={onLogout}
            className="text-gray-500 hover:text-red-600 flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg hover:bg-red-50 transition-colors"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Left: Profile Card */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              <div className="h-24 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
              <div className="px-6 pb-6 relative">
                <div className="w-20 h-20 bg-white rounded-full border-4 border-white absolute -top-10 flex items-center justify-center text-2xl font-bold text-indigo-600 shadow-md">
                   {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="mt-12">
                  <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                  <p className="text-sm text-gray-500">{user.location}</p>
                  
                  <div className="mt-6 space-y-3">
                     <div className="flex items-center gap-3 text-sm text-gray-600">
                        <Phone size={16} className="text-gray-400" />
                        {user.phone}
                     </div>
                     <div className="flex items-center gap-3 text-sm text-gray-600">
                        <User size={16} className="text-gray-400" />
                        {user.age} Years • {user.gender}
                     </div>
                     <div className="flex items-center gap-3 text-sm text-gray-600">
                        <Calendar size={16} className="text-gray-400" />
                        Member since 2024
                     </div>
                  </div>

                  <button className="mt-6 w-full py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2">
                    <Settings size={14} /> Edit Profile
                  </button>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl border shadow-sm text-center">
                 <div className="text-2xl font-bold text-indigo-600">0</div>
                 <div className="text-xs text-gray-500 mt-1">Trips Planned</div>
              </div>
              <div className="bg-white p-4 rounded-xl border shadow-sm text-center">
                 <div className="text-2xl font-bold text-purple-600">0</div>
                 <div className="text-xs text-gray-500 mt-1">Countries</div>
              </div>
            </div>
          </div>

          {/* Right: Actions & Trips */}
          <div className="md:col-span-2 space-y-6">
             
             {/* Quick Actions */}
             <div className="bg-indigo-600 rounded-2xl p-8 text-white relative overflow-hidden shadow-lg">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                <div className="relative z-10">
                   <h2 className="text-2xl font-bold mb-2">Ready for your next adventure?</h2>
                   <p className="text-indigo-100 mb-6 max-w-md">Start planning your next holiday or business trip with our AI-powered scraper engine.</p>
                   <button 
                     onClick={onNewTrip}
                     className="px-6 py-3 bg-white text-indigo-600 rounded-lg font-bold shadow hover:bg-indigo-50 transition-colors"
                   >
                     + Plan New Trip
                   </button>
                </div>
             </div>

             {/* Recent Activity Placeholder */}
             <div className="bg-white rounded-2xl shadow-sm border p-6 min-h-[300px]">
                <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                   <Clock size={18} className="text-gray-400" /> Recent Activity
                </h3>
                
                <div className="flex flex-col items-center justify-center h-48 text-gray-400">
                   <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-3">
                      <Heart size={24} className="text-gray-300" />
                   </div>
                   <p className="text-sm">No saved trips yet.</p>
                   <button onClick={onNewTrip} className="text-sm text-indigo-600 hover:underline mt-2">
                      Create your first plan
                   </button>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
