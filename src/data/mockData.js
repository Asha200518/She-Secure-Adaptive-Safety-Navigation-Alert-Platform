export const MOCK_SAFETY_ZONES = [
  {
    id: 1,
    name: "Safe Zone A",
    risk: "low",
    crimeLevel: "low",
    lighting: "excellent",
    crowdDensity: "high",
    activeZones: ["Police Station", "24/7 Store"],
    aiExplanation: "Well-lit main thoroughfare with high visibility and active commerce.",
    coordinates: { lat: 40.7128, lng: -74.0060 }
  },
  {
    id: 2,
    name: "Moderate Risk B",
    risk: "medium",
    crimeLevel: "moderate",
    lighting: "fair",
    crowdDensity: "low",
    activeZones: ["None"],
    aiExplanation: "Residential area with partial lighting and sparse foot traffic at this hour.",
    coordinates: { lat: 40.7138, lng: -74.0070 }
  },
  {
    id: 3,
    name: "High Risk C",
    risk: "high",
    crimeLevel: "high",
    lighting: "poor",
    crowdDensity: "isolated",
    activeZones: ["Construction Site"],
    aiExplanation: "Restricted visibility and isolated path. Avoid if traveling alone.",
    coordinates: { lat: 40.7148, lng: -74.0080 }
  }
];

export const MOCK_ROUTES = [
  {
    id: 'r1',
    name: 'Safest Path',
    safetyScore: 98,
    duration: '12 min',
    distance: '1.2 km',
    type: 'walking',
    highlights: ['Well-lit', 'CCTV monitored', 'Active community'],
    default: true
  },
  {
    id: 'r2',
    name: 'Quickest Path',
    safetyScore: 72,
    duration: '8 min',
    distance: '0.9 km',
    type: 'walking',
    highlights: ['Shorter distance', 'Less lighting'],
    default: false
  }
];
