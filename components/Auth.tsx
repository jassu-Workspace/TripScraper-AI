import React, { useState } from 'react';
import { supabase } from '../utils/supabaseClient';
import { User, MapPin, Phone, Globe, Mail, Lock, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const Auth: React.FC = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [verificationSent, setVerificationSent] = useState(false);
  
  // Auth Credentials
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Profile Data
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    age: 18,
    gender: 'Male'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin, // Ensures user returns to app after clicking email link
            data: {
              full_name: formData.name,
              phone: formData.phone,
              location: formData.location,
              age: formData.age,
              gender: formData.gender
            }
          }
        });

        if (error) throw error;

        // CRITICAL SECURITY CHECK:
        // If session is null but user exists, Supabase is waiting for email verification.
        if (data.user && !data.session) {
          setVerificationSent(true);
        }
        // If data.session exists, the listener in App.tsx will automatically log them in.

      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        if (error) throw error;
        // Success: Listener in App.tsx will handle the redirect/state update
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  if (verificationSent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 text-center animate-fadeIn">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Check your inbox</h2>
          <p className="text-gray-600 mb-6">
            We've sent a verification link to <span className="font-semibold">{email}</span>. 
            Please click the link to activate your account and sign in.
          </p>
          <button 
            onClick={() => setVerificationSent(false)}
            className="text-indigo-600 font-medium hover:text-indigo-800"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="bg-indigo-600 p-6 text-center">
          <div className="mx-auto bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-3">
             <Globe className="text-white w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">TripScraper.ai</h2>
          <p className="text-indigo-200 text-sm">Your Personal AI Travel Agency</p>
        </div>

        <div className="p-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">
            {isSignup ? 'Create Account' : 'Welcome Back'}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Common Credentials */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Email Address</label>
                <div className="relative mt-1">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input 
                    required
                    type="email" 
                    className="pl-10 block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    placeholder="you@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <div className="relative mt-1">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input 
                    required
                    type="password" 
                    className="pl-10 block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    minLength={6}
                />
                </div>
            </div>

            {/* Signup Only Fields */}
            {isSignup && (
              <div className="space-y-4 animate-fadeIn">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Full Name</label>
                  <div className="relative mt-1">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input 
                      required
                      type="text" 
                      className="pl-10 block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Age</label>
                    <input 
                      required
                      type="number" 
                      className="mt-1 block w-full border border-gray-300 rounded-lg p-2.5"
                      value={formData.age}
                      onChange={e => setFormData({...formData, age: parseInt(e.target.value)})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Gender</label>
                    <select 
                      className="mt-1 block w-full border border-gray-300 rounded-lg p-2.5"
                      value={formData.gender}
                      onChange={e => setFormData({...formData, gender: e.target.value as any})}
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                   <div className="relative mt-1">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input 
                      required
                      type="tel" 
                      className="pl-10 block w-full border border-gray-300 rounded-lg p-2.5"
                      placeholder="+1 234 567 890"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                   </div>
                </div>

                <div>
                   <label className="block text-sm font-medium text-gray-700">Living Place</label>
                   <div className="relative mt-1">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input 
                      required
                      type="text" 
                      className="pl-10 block w-full border border-gray-300 rounded-lg p-2.5"
                      placeholder="City, Country"
                      value={formData.location}
                      onChange={e => setFormData({...formData, location: e.target.value})}
                    />
                   </div>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="flex items-start gap-2 text-red-700 text-sm bg-red-50 p-3 rounded border border-red-200">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div>{errorMsg}</div>
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : (isSignup ? 'Sign Up' : 'Login')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button 
              onClick={() => { setIsSignup(!isSignup); setErrorMsg(null); }}
              className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
            >
              {isSignup ? 'Already have an account? Login' : 'New here? Create Account'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
