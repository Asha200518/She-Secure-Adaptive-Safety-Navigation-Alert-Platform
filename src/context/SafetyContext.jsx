import React, { createContext, useContext, useState, useCallback } from "react";

const SafetyContext = createContext();

export const SafetyProvider = ({ children }) => {
  const [isSOSActive, setIsSOSActive] = useState(false);
  const [currentRoute, setCurrentRoute] = useState(null);
  const [safetyStatus, setSafetyStatus] = useState("safe"); // safe, moderate, high-risk
  const [isSharingLocation, setIsSharingLocation] = useState(false);
  const [alerts, setAlerts] = useState([
    { id: 1, type: "safety", message: "A safer route is available" },
  ]);
  const [selectedZone, setSelectedZone] = useState(null);

  const triggerSOS = useCallback(() => {
    setIsSOSActive(true);
    setIsSharingLocation(true);
    addAlert({
      id: Date.now(),
      type: "emergency",
      message: "SOS Activated! Emergency contacts notified.",
      timestamp: new Date().toLocaleTimeString(),
    });
  }, []);

  const deactivateSOS = useCallback(() => {
    setIsSOSActive(false);
  }, []);

  const addAlert = useCallback((alert) => {
    setAlerts((prev) => [alert, ...prev].slice(0, 5));
  }, []);

  const value = {
    isSOSActive,
    triggerSOS,
    deactivateSOS,
    currentRoute,
    setCurrentRoute,
    safetyStatus,
    setSafetyStatus,
    isSharingLocation,
    setIsSharingLocation,
    alerts,
    addAlert,
    selectedZone,
    setSelectedZone,
  };

  return (
    <SafetyContext.Provider value={value}>{children}</SafetyContext.Provider>
  );
};

export const useSafety = () => {
  const context = useContext(SafetyContext);
  if (!context) {
    throw new Error("useSafety must be used within a SafetyProvider");
  }
  return context;
};
