import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Info, ShieldAlert, CheckCircle } from 'lucide-react';
import { useSafety } from '../context/SafetyContext';

const Alerts = () => {
  const { alerts } = useSafety();

  return (
    <div className="absolute top-36 left-4 right-4 pointer-events-none z-10">
      <div className="max-w-md mx-auto flex flex-col gap-3">
        <AnimatePresence>
          {alerts.map((alert, index) => (
            <motion.div 
              key={alert.id}
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              transition={{ delay: index * 0.1 }}
              className="pointer-events-auto"
            >
              <div className="glass px-5 py-3.5 rounded-3xl shadow-xl flex items-center gap-4 border-l-4 border-primary-500 max-w-[320px] mx-auto">
                <div className={`p-2 rounded-2xl ${
                  alert.type === 'emergency' ? 'bg-red-100 text-red-600' : 
                  alert.type === 'safety' ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'
                }`}>
                  {alert.type === 'emergency' ? <ShieldAlert className="w-5 h-5" /> : 
                   alert.type === 'safety' ? <Bell className="w-5 h-5" /> : <CheckCircle className="w-5 h-5" />}
                </div>
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none block mb-1">AI Guardian</span>
                  <p className="text-sm font-bold text-slate-700 leading-tight">{alert.message}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Alerts;
