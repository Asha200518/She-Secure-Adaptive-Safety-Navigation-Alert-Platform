import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Clock, Navigation, CheckCircle2 } from 'lucide-react';
import { useSafety } from '../context/SafetyContext';
import { MOCK_ROUTES } from '../data/mockData';

const RoutePanel = () => {
  const { currentRoute, setCurrentRoute } = useSafety();

  if (!currentRoute) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ y: 300, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 300, opacity: 0 }}
        className="absolute bottom-24 left-4 right-4 max-w-md mx-auto z-20"
      >
        <div className="glass p-5 rounded-[2rem] shadow-2xl border-t-2 border-white/80">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-800 tracking-tight">Select Route</h3>
            <span className="text-[10px] font-black text-primary-500 uppercase tracking-widest bg-primary-50 px-3 py-1 rounded-full border border-primary-100">AI Optimized</span>
          </div>

          <div className="space-y-3">
            {MOCK_ROUTES.map((route) => (
              <motion.button
                key={route.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentRoute(route)}
                className={`w-full p-4 rounded-3xl border-2 transition-all flex items-center justify-between ${
                  currentRoute.id === route.id 
                    ? 'bg-primary-50/50 border-primary-500 shadow-lg' 
                    : 'bg-white/40 border-transparent hover:border-slate-200'
                }`}
              >
                <div className="flex items-center gap-4 text-left">
                  <div className={`p-3 rounded-2xl ${
                    route.safetyScore > 90 ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'
                  }`}>
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 leading-tight">{route.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {route.duration}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs font-semibold text-slate-500">{route.distance}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className={`text-xl font-black ${
                    route.safetyScore > 90 ? 'text-green-600' : 'text-amber-600'
                  }`}>
                    {route.safetyScore}%
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Safety</span>
                </div>
              </motion.button>
            ))}
          </div>

          <motion.button 
            whileTap={{ scale: 0.95 }}
            className="w-full mt-4 bg-primary-600 text-white font-bold py-4 rounded-3xl shadow-xl shadow-primary-500/20 flex items-center justify-center gap-3 hover:bg-primary-700 transition-colors"
          >
            <Navigation className="w-5 h-5" />
            Start Journey
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default RoutePanel;
