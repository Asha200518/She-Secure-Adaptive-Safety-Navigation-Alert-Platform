import React, { useState } from 'react';
import { Search, Navigation, Shield, Clock, MapPin, User, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSafety } from '../context/SafetyContext';
import { MOCK_ROUTES } from '../data/mockData';

const SearchBar = () => {
  const { setCurrentRoute } = useSafety();
  const [isFocused, setIsFocused] = useState(false);
  const [transport, setTransport] = useState('walking');
  const [timePref, setTimePref] = useState('now');
  const [showSettings, setShowSettings] = useState(false);

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      setCurrentRoute(MOCK_ROUTES[0]); // Simulate finding a route
    }
  };

  return (
    <div className="absolute top-0 left-0 right-0 p-4 pointer-events-none z-10">
      <div className="max-w-md mx-auto flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex-1 pointer-events-auto"
          >
            <div className="glass p-4 rounded-3xl shadow-xl space-y-4">
              {/* Search Input */}
              <div className="relative group">
                <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${isFocused ? 'text-primary-500' : 'text-slate-400'}`} />
                <input 
                  type="text" 
                  placeholder="Where do you want to go?"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onKeyDown={handleSearch}
                  aria-label="Search destination"
                  className="w-full bg-white/60 backdrop-blur-sm border-none rounded-2xl py-4 pl-12 pr-4 text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-primary-400 transition-all outline-none shadow-sm"
                />
              </div>

              {/* Smart Inputs Row */}
              <div className="flex gap-2">
                {/* Time Preference */}
                <button 
                  onClick={() => setTimePref(timePref === 'now' ? 'late' : 'now')}
                  aria-label={`Change arrival time preference. Currently: ${timePref === 'now' ? 'Arrive by 10 PM' : 'Avoid Late Travel'}`}
                  className="flex-1 glass py-2.5 px-3 rounded-2xl text-xs font-semibold text-slate-600 flex items-center justify-center gap-2 hover:bg-white/80 transition-all active:scale-95 border border-white/50"
                >
                  <Clock className={`w-4 h-4 ${timePref === 'late' ? 'text-amber-500' : 'text-primary-500'}`} />
                  {timePref === 'now' ? 'Arrive by 10 PM' : 'Avoid Late Travel'}
                </button>

                {/* Transport Selector */}
                <button 
                  onClick={() => setTransport(transport === 'walking' ? 'public' : 'walking')}
                  aria-label={`Change transport mode. Currently: ${transport === 'walking' ? 'Walking' : 'Public Transport'}`}
                  className="flex-1 glass py-2.5 px-3 rounded-2xl text-xs font-semibold text-slate-600 flex items-center justify-center gap-2 hover:bg-white/80 transition-all active:scale-95 border border-white/50"
                >
                  <Navigation className="w-4 h-4 text-primary-500" />
                  {transport === 'walking' ? 'Walking' : 'Public Transport'}
                </button>
              </div>
            </div>
          </motion.div>

          {/* User Profile Button */}
          <motion.button
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            onClick={() => setShowSettings(!showSettings)}
            aria-label="Open settings and profile"
            className="w-14 h-14 glass rounded-3xl flex items-center justify-center shadow-xl pointer-events-auto border border-white/50 hover:bg-white/80 transition-all"
          >
            <User className="w-6 h-6 text-slate-600" />
          </motion.button>
        </div>

        {/* Settings Panel */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="pointer-events-auto overflow-hidden"
            >
              <div className="glass p-5 rounded-3xl shadow-xl space-y-4 border border-white/50">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-800">Account Settings</h3>
                  <Settings className="w-4 h-4 text-slate-400" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-white/40 rounded-2xl border border-white/20">
                    <span className="text-sm font-medium text-slate-600">Emergency Contacts</span>
                    <span className="text-xs font-bold text-primary-500">3 Active</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/40 rounded-2xl border border-white/20">
                    <span className="text-sm font-medium text-slate-600">Quick SOS Trigger</span>
                    <div className="w-8 h-4 bg-primary-500 rounded-full relative">
                      <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SearchBar;
