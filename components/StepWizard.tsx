import React from 'react';
import { UserPreferences, TripType, TravelStyle } from '../types';
import { Plane, Briefcase, MapPin, Calendar, DollarSign, Coffee, Train, Hotel, AlertCircle } from 'lucide-react';

interface StepWizardProps {
  prefs: UserPreferences;
  setPrefs: React.Dispatch<React.SetStateAction<UserPreferences>>;
  onComplete: () => void;
}

const StepWizard: React.FC<StepWizardProps> = ({ prefs, setPrefs, onComplete }) => {
  const [step, setStep] = React.useState(1);

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const update = (field: keyof UserPreferences, value: any) => {
    setPrefs(prev => ({ ...prev, [field]: value }));
  };

  const updateBusiness = (field: string, value: string) => {
    setPrefs(prev => ({
      ...prev,
      businessDetails: {
        location: prev.businessDetails?.location || '',
        days: prev.businessDetails?.days || [],
        timings: prev.businessDetails?.timings || '',
        [field]: value
      }
    }));
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col min-h-[500px]">
      {/* Header */}
      <div className="bg-indigo-600 p-6 text-white flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Plan Your Trip</h2>
          <p className="text-indigo-200 text-sm">Step {step} of {(prefs.tripType === TripType.LEISURE) ? 4 : 5}</p>
        </div>
        <div className="flex gap-1">
           {/* Progress Dots */}
           {[1, 2, 3, 4, 5].map(i => (
             <div key={i} className={`h-2 w-2 rounded-full ${i <= step ? 'bg-white' : 'bg-indigo-400'}`} />
           ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        
        {/* Step 1: Basics */}
        {step === 1 && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-indigo-500" /> Destination & Dates
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Origin City</label>
                <input 
                  type="text" 
                  value={prefs.origin}
                  onChange={(e) => update('origin', e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                  placeholder="e.g. New York"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Destination</label>
                <input 
                  type="text" 
                  value={prefs.destination}
                  onChange={(e) => update('destination', e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                  placeholder="e.g. London"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Start Date</label>
                <input 
                  type="date" 
                  value={prefs.startDate}
                  onChange={(e) => update('startDate', e.target.value)}
                  className="mt-1 block w-full border p-2 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Return Date</label>
                <input 
                  type="date" 
                  value={prefs.returnDate}
                  onChange={(e) => update('returnDate', e.target.value)}
                  className="mt-1 block w-full border p-2 rounded-md"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Budget & Type */}
        {step === 2 && (
          <div className="space-y-6 animate-fadeIn">
             <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-indigo-500" /> Type & Budget
            </h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Trip Type</label>
              <div className="grid grid-cols-3 gap-3">
                {[TripType.LEISURE, TripType.BUSINESS, TripType.HYBRID].map(type => (
                  <button
                    key={type}
                    onClick={() => update('tripType', type)}
                    className={`p-3 text-sm font-medium rounded-lg border ${
                      prefs.tripType === type 
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-700 ring-2 ring-indigo-200' 
                      : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Total Budget (USD)</label>
              <div className="relative mt-1 rounded-md shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <span className="text-gray-500 sm:text-sm">$</span>
                </div>
                <input
                  type="number"
                  value={prefs.budget || ''}
                  onChange={(e) => update('budget', Number(e.target.value))}
                  className="block w-full rounded-md border-gray-300 pl-7 focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                  placeholder="2500"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">If budget is low, we may suggest trains over flights.</p>
            </div>
          </div>
        )}

        {/* Step 3: Travel Preferences (Enhanced) */}
        {step === 3 && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Plane className="w-5 h-5 text-indigo-500" /> Transport Mode
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Mode</label>
              <div className="grid grid-cols-3 gap-3">
                {['FLIGHT', 'TRAIN', 'ANY'].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => update('transportMode', mode)}
                    className={`p-3 text-sm font-medium rounded-lg border ${
                      prefs.transportMode === mode 
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-700 ring-2 ring-indigo-200' 
                      : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {mode === 'ANY' ? 'Best Option' : mode}
                  </button>
                ))}
              </div>
            </div>

            {prefs.transportMode !== 'TRAIN' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <Plane size={14} /> Flight Class
                </label>
                <select 
                  value={prefs.flightClass}
                  onChange={(e) => update('flightClass', e.target.value)}
                  className="w-full border p-2 rounded-md"
                >
                  <option>Economy</option>
                  <option>Premium Economy</option>
                  <option>Business</option>
                  <option>First Class</option>
                </select>
              </div>
            )}
            
            {prefs.transportMode !== 'FLIGHT' && (
               <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <Train size={14} /> Train Preference
                </label>
                <select 
                  value={prefs.trainClass}
                  onChange={(e) => update('trainClass', e.target.value)}
                  className="w-full border p-2 rounded-md"
                >
                  <option>No Preference</option>
                  <option>Sleeper</option>
                  <option>3 Tier AC</option>
                  <option>2 Tier AC</option>
                  <option>1st Class AC</option>
                </select>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Accommodation & Food */}
        {step === 4 && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Hotel className="w-5 h-5 text-indigo-500" /> Stay & Eat
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Accommodation Type</label>
              <select 
                value={prefs.accommodationType}
                onChange={(e) => update('accommodationType', e.target.value)}
                className="w-full border p-2 rounded-md"
              >
                <option>Hotel</option>
                <option>Hostel</option>
                <option>Homestay</option>
                <option>Service Apartment</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Food Preference</label>
               <input 
                  type="text" 
                  value={prefs.foodPreference}
                  onChange={(e) => update('foodPreference', e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                  placeholder="e.g. Vegetarian, Spicy, Street Food"
                />
            </div>
          </div>
        )}

        {/* Step 5: Business Details (Conditional) */}
        {step === 5 && (prefs.tripType === TripType.BUSINESS || prefs.tripType === TripType.HYBRID) && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-indigo-500" /> Business Details
            </h3>
            <p className="text-sm text-gray-500">We will scan for hotels near your meeting location and block these hours.</p>

            <div>
              <label className="block text-sm font-medium text-gray-700">Office/Meeting Address</label>
              <input 
                type="text" 
                value={prefs.businessDetails?.location}
                onChange={(e) => updateBusiness('location', e.target.value)}
                className="mt-1 block w-full border p-2 rounded-md"
                placeholder="e.g. 123 Tech Park, Sector 5"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Daily Work Timings</label>
              <input 
                type="text" 
                value={prefs.businessDetails?.timings}
                onChange={(e) => updateBusiness('timings', e.target.value)}
                className="mt-1 block w-full border p-2 rounded-md"
                placeholder="e.g. 9:00 AM - 5:00 PM"
              />
            </div>
          </div>
        )}

      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-8 py-4 border-t flex justify-between">
        <button 
          onClick={handleBack} 
          disabled={step === 1}
          className="px-4 py-2 text-gray-600 font-medium hover:text-gray-900 disabled:opacity-50"
        >
          Back
        </button>
        
        {step === 5 || (step === 4 && prefs.tripType === TripType.LEISURE) ? (
          <button 
            onClick={onComplete}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 font-medium transition-all"
          >
            Create My Trip
          </button>
        ) : (
          <button 
            onClick={handleNext}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 font-medium transition-all"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
};

export default StepWizard;
