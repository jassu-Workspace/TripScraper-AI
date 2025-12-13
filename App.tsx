import React, { useState, useEffect } from 'react';
import StepWizard from './components/StepWizard';
import Dashboard from './components/Dashboard';
import UserDashboard from './components/UserDashboard';
import LoadingScreen from './components/LoadingScreen';
import Auth from './components/Auth';
import { UserPreferences, TripPlan, UserProfile } from './types';
import { INITIAL_PREFERENCES } from './constants';
import { generateTripPlan } from './services/geminiService';
import { supabase } from './utils/supabaseClient';
import { Globe, User as UserIcon, PlusCircle, LayoutDashboard } from 'lucide-react';

type ViewState = 'PLANNER' | 'TRIP_RESULT' | 'USER_DASHBOARD';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [view, setView] = useState<ViewState>('PLANNER');
  
  const [preferences, setPreferences] = useState<UserPreferences>(INITIAL_PREFERENCES);
  const [isLoading, setIsLoading] = useState(false);
  const [tripPlan, setTripPlan] = useState<TripPlan | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 1. Check for existing session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        const meta = session.user.user_metadata;
        setUser({
           name: meta.full_name || 'User',
           phone: meta.phone || '',
           location: meta.location || '',
           age: meta.age || 0,
           gender: meta.gender || 'Male'
        });
      }
    });

    // 2. Real-time listener for Auth changes (Login, Logout, Auto-refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const meta = session.user.user_metadata;
        setUser({
           name: meta.full_name || 'User',
           phone: meta.phone || '',
           location: meta.location || '',
           age: meta.age || 0,
           gender: meta.gender || 'Male'
        });
      } else {
        setUser(null);
        setView('PLANNER');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleCreateTrip = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const plan = await generateTripPlan(preferences);
      setTripPlan(plan);
      setView('TRIP_RESULT');
    } catch (err) {
      setError("Failed to generate itinerary. Please try again. Ensure API Key is set.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditPlan = () => {
    setView('PLANNER');
  };

  const handleResetPlanner = () => {
    setTripPlan(null);
    setPreferences(INITIAL_PREFERENCES);
    setView('PLANNER');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    // User state is cleared automatically by the onAuthStateChange listener
    handleResetPlanner();
  };

  if (!user) {
    // Auth component now handles its own state logic via Supabase interactions
    // We do NOT pass an onLogin prop to avoid insecure optimistic UI updates
    return <Auth />;
  }

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      
      {/* Navigation Header - Only show if logged in */}
      <div className="bg-white border-b sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setView('PLANNER')}
          >
            <Globe className="h-8 w-8 text-indigo-600" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 hidden sm:inline-block">
              TripScraper.ai
            </span>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            <button 
              onClick={() => setView('PLANNER')}
              className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors ${
                view === 'PLANNER' || view === 'TRIP_RESULT'
                ? 'bg-indigo-50 text-indigo-700' 
                : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <PlusCircle size={18} />
              <span className="hidden sm:inline">New Trip</span>
            </button>

            <button 
               onClick={() => setView('USER_DASHBOARD')}
               className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors ${
                 view === 'USER_DASHBOARD' 
                 ? 'bg-indigo-50 text-indigo-700' 
                 : 'text-gray-600 hover:bg-gray-50'
               }`}
            >
               <LayoutDashboard size={18} />
               <span className="hidden sm:inline">My Dashboard</span>
            </button>
            
            <div className="h-6 w-px bg-gray-200 mx-1"></div>

            <div 
              className="flex items-center gap-2 cursor-pointer p-1 rounded-full hover:bg-gray-100 transition-all"
              onClick={() => setView('USER_DASHBOARD')}
            >
               <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold border border-indigo-200">
                  {user.name.charAt(0).toUpperCase()}
               </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1">
        
        {/* View: User Dashboard */}
        {view === 'USER_DASHBOARD' && (
          <UserDashboard 
            user={user} 
            onLogout={handleLogout} 
            onNewTrip={() => setView('PLANNER')} 
          />
        )}

        {/* View: Planner */}
        {view === 'PLANNER' && (
          <div className="flex flex-col items-center justify-center p-4 py-12">
             <div className="text-center mb-8 max-w-2xl animate-fadeIn">
               <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
                 Stop Planning. <br/> Start Traveling.
               </h1>
               <p className="text-lg text-slate-600">
                 We scrape top travel sites, block your business hours, and find the best food spots—all in seconds.
               </p>
             </div>

             <div className="w-full">
               <StepWizard 
                 prefs={preferences} 
                 setPrefs={setPreferences} 
                 onComplete={handleCreateTrip} 
               />
             </div>
             
             {error && (
               <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
                 {error}
               </div>
             )}
          </div>
        )}

        {/* View: Trip Result */}
        {view === 'TRIP_RESULT' && tripPlan && (
          <Dashboard plan={tripPlan} onEdit={handleEditPlan} />
        )}

      </div>
    </div>
  );
};

export default App;
