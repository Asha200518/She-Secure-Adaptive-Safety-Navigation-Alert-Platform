import React from "react";
import { SafetyProvider } from "./context/SafetyContext";
import MapContainer from "./components/MapContainer";
import SearchBar from "./components/SearchBar";
import SafetyPanel from "./components/SafetyPanel";
import FABs from "./components/FABs";
import Alerts from "./components/Alerts";
import RoutePanel from "./components/RoutePanel";
import { Shield } from "lucide-react";
import { useSafety } from "./context/SafetyContext";
import { useInterval } from "./hooks/useInterval";

function App() {
  const { isSOSActive, addAlert } = useSafety();

  // Simulate real-time safety updates
  useInterval(() => {
    if (!isSOSActive && Math.random() > 0.8) {
      addAlert({
        id: Date.now(),
        type: "safety",
        message: "Entering well-lit zone. Safety score +5%",
      });
    }
  }, 10000);

  return (
    <div className="relative w-full h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Main Map Layer */}
      <MapContainer />

      {/* Top Overlay: Search & Smart Inputs */}
      <SearchBar />

      {/* AI Alerts & Notifications */}
      <Alerts />

      {/* Route Options Panel (AI Safety Scores) */}
      <RoutePanel />

      {/* Safety Transparency Panel (Glassmorphic) */}
      <SafetyPanel />

      {/* Floating Action Buttons (SOS, Share) */}
      <FABs />

      {/* Branding Overlay */}
      <div className="absolute bottom-6 left-6 pointer-events-none z-10 hidden sm:block">
        <div className="flex items-center gap-3">
          <div className="bg-primary-600 p-2.5 rounded-2xl shadow-lg border border-primary-500/50">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-primary-600 uppercase tracking-[0.3em] leading-none mb-1">
              Adaptive
            </span>
            <span className="font-black text-slate-800 text-2xl tracking-tighter leading-none">
              SheSecure
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Status Bar Simulation (Optional but adds to the look) */}
      <div className="absolute top-0 left-0 right-0 h-6 bg-transparent pointer-events-none z-50 flex items-center justify-between px-6">
        <span className="text-xs font-bold text-slate-700">9:41</span>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-2.5 rounded-[2px] border border-slate-700 relative">
            <div className="absolute left-0 top-0 bottom-0 bg-slate-700 w-3" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
