import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Share2, AlertCircle, X, Navigation, UserCheck } from "lucide-react";
import { useSafety } from "../context/SafetyContext";

const FABs = () => {
  const {
    isSOSActive,
    triggerSOS,
    deactivateSOS,
    isSharingLocation,
    setIsSharingLocation,
  } = useSafety();

  return (
    <div className="absolute bottom-6 right-6 flex flex-col items-end gap-4 z-30">
      {/* Active Sharing Status */}
      <AnimatePresence>
        {isSharingLocation && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0, x: 50 }}
            animate={{ scale: 1, opacity: 1, x: 0 }}
            exit={{ scale: 0.8, opacity: 0, x: 50 }}
            className="mb-2 glass px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-3 border border-primary-100"
          >
            <div className="w-2 h-2 rounded-full bg-primary-500 animate-ping" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-primary-500 uppercase tracking-widest leading-none">
                Status
              </span>
              <span className="text-xs font-bold text-slate-700">
                Live Sharing Active
              </span>
            </div>
            <UserCheck className="w-4 h-4 text-primary-500" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-4">
        {/* Share Trip Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => setIsSharingLocation(!isSharingLocation)}
          aria-label={
            isSharingLocation ? "Stop sharing trip" : "Share trip with contacts"
          }
          className={`w-14 h-14 glass flex items-center justify-center rounded-3xl shadow-2xl transition-all border border-white/50 focus:ring-4 focus:ring-primary-500/20 outline-none ${
            isSharingLocation
              ? "bg-primary-50 border-primary-200"
              : "bg-white/80"
          }`}
        >
          <Share2
            className={`w-6 h-6 ${isSharingLocation ? "text-primary-600" : "text-slate-600"}`}
          />
        </motion.button>

        {/* SOS Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={isSOSActive ? deactivateSOS : triggerSOS}
          aria-label={
            isSOSActive
              ? "Cancel SOS emergency alert"
              : "Trigger SOS emergency alert"
          }
          className={`w-20 h-20 flex items-center justify-center rounded-[2.5rem] shadow-2xl transition-all duration-500 transform focus:ring-8 focus:ring-red-500/20 outline-none ${
            isSOSActive
              ? "bg-red-600 ring-8 ring-red-100"
              : "bg-primary-600 ring-8 ring-primary-50"
          }`}
        >
          {isSOSActive ? (
            <X className="w-10 h-10 text-white animate-pulse" />
          ) : (
            <AlertCircle className="w-10 h-10 text-white" />
          )}
        </motion.button>
      </div>

      {/* SOS Active Overlay (Partial) */}
      <AnimatePresence>
        {isSOSActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-red-600/5 backdrop-blur-[2px] pointer-events-none z-0"
          >
            <div className="absolute inset-0 border-[20px] border-red-500/10 animate-pulse pointer-events-none" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FABs;
