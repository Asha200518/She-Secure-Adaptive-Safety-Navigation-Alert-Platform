import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, MapPin, Wind, Info, AlertTriangle, Users, Lightbulb } from 'lucide-react';
import { useSafety } from '../context/SafetyContext';

const SafetyPanel = () => {
  const { selectedZone, setSelectedZone } = useSafety();

  if (!selectedZone) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ y: 300, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 300, opacity: 0 }}
        className="absolute bottom-24 left-4 right-4 max-w-md mx-auto z-20"
      >
        <div className="glass p-6 rounded-[2rem] shadow-2xl border-t-2 border-white/80">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-2xl ${
                selectedZone.risk === 'low' ? 'bg-green-100 text-green-600' : 
                selectedZone.risk === 'medium' ? 'bg-amber-100 text-amber-600' : 'bg-red-100 text-red-600'
              }`}>
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 tracking-tight">{selectedZone.name}</h3>
                <p className={`text-sm font-semibold capitalize ${
                  selectedZone.risk === 'low' ? 'text-green-600' : 
                  selectedZone.risk === 'medium' ? 'text-amber-600' : 'text-red-600'
                }`}>
                  {selectedZone.risk} Risk Level
                </p>
              </div>
            </div>
            <button 
              onClick={() => setSelectedZone(null)}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <Info className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-white/40 backdrop-blur-md p-3 rounded-2xl border border-white/50">
              <div className="flex items-center gap-2 mb-1">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Lighting</span>
              </div>
              <p className="text-sm font-semibold text-slate-700 capitalize">{selectedZone.lighting}</p>
            </div>
            <div className="bg-white/40 backdrop-blur-md p-3 rounded-2xl border border-white/50">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-4 h-4 text-blue-500" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Density</span>
              </div>
              <p className="text-sm font-semibold text-slate-700 capitalize">{selectedZone.crowdDensity}</p>
            </div>
            <div className="bg-white/40 backdrop-blur-md p-3 rounded-2xl border border-white/50">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Crime Level</span>
              </div>
              <p className="text-sm font-semibold text-slate-700 capitalize">{selectedZone.crimeLevel}</p>
            </div>
            <div className="bg-white/40 backdrop-blur-md p-3 rounded-2xl border border-white/50">
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="w-4 h-4 text-primary-500" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Safe Zones</span>
              </div>
              <p className="text-sm font-semibold text-slate-700">{selectedZone.activeZones.length} Nearby</p>
            </div>
          </div>

          <div className="bg-primary-50/50 p-4 rounded-2xl border border-primary-100">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm border border-primary-100">
                <Wind className="w-4 h-4 text-primary-500" />
              </div>
              <div>
                <span className="text-[10px] font-black text-primary-500 uppercase tracking-[0.2em]">AI Insights</span>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  "{selectedZone.aiExplanation}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SafetyPanel;
