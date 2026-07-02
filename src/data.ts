import { SavedPrediction, SavedReport, UserProfile } from "./types";

export const STATES_AND_DISTRICTS: Record<string, string[]> = {
  "Madhya Pradesh": ["Indore", "Dhar", "Ujjain", "Bhopal", "Dewas"],
  "Punjab": ["Ludhiana", "Patiala", "Amritsar", "Jalandhar", "Bathinda"],
  "Maharashtra": ["Nashik", "Pune", "Nagpur", "Aurangabad", "Satara"],
  "Uttar Pradesh": ["Meerut", "Varanasi", "Gorakhpur", "Lucknow", "Kanpur"],
  "Gujarat": ["Rajkot", "Surat", "Ahmedabad", "Anand", "Mehsana"]
};

export const CROPS = [
  "Wheat",
  "Rice",
  "Maize",
  "Cotton",
  "Soybean",
  "Sugarcane",
  "Gram"
];

export const SOIL_TYPES = [
  "Alluvial Soil",
  "Black Soil (Regur)",
  "Red and Yellow Soil",
  "Laterite Soil",
  "Clayey Loam",
  "Sandy Soil"
];

export const DEFAULT_USER: UserProfile = {
  name: "Rohan Patel",
  email: "rohan.patel@agrisentinel.org",
  role: "farmer",
  farmSize: "12.5",
  location: "Indore, Madhya Pradesh",
  joinedDate: "October 12, 2024"
};

export const MOCK_SAVED_PREDICTIONS: SavedPrediction[] = [
  {
    id: "pred-1",
    timestamp: "2026-06-28 10:30 AM",
    input: {
      state: "Madhya Pradesh",
      district: "Indore",
      crop: "Soybean",
      soilType: "Black Soil (Regur)",
      temperature: "28",
      rainfall: "210",
      humidity: "75",
      nitrogen: "60",
      phosphorus: "40",
      potassium: "40",
      pHValue: "6.8"
    },
    result: {
      expectedYield: "2.85",
      confidenceScore: "92%",
      recommendedCrop: "Soybean",
      recommendedFertilizer: "NPK 12:32:16 (120 kg/ha) + Sulfur dust during flowering",
      bestSowingTime: "Mid-June (onset of monsoon)",
      irrigationSuggestions: "Usually rain-fed. Ensure proper drainage to avoid waterlogging during germination.",
      aiAnalysis: "Black soil contains excellent moisture retention properties. Your nitrogen and potassium levels are perfectly optimized. pH of 6.8 is excellent for nitrogen fixation."
    }
  },
  {
    id: "pred-2",
    timestamp: "2026-05-15 04:15 PM",
    input: {
      state: "Punjab",
      district: "Ludhiana",
      crop: "Wheat",
      soilType: "Alluvial Soil",
      temperature: "22",
      rainfall: "80",
      humidity: "55",
      nitrogen: "120",
      phosphorus: "60",
      potassium: "40",
      pHValue: "7.2"
    },
    result: {
      expectedYield: "5.12",
      confidenceScore: "95%",
      recommendedCrop: "Wheat",
      recommendedFertilizer: "Urea (250 kg/ha in 3 split doses) + Single Super Phosphate",
      bestSowingTime: "November 1 - November 15",
      irrigationSuggestions: "Provide 5-6 critical irrigations. First irrigation at crown root initiation stage (21 days post sowing).",
      aiAnalysis: "Ludhiana's alluvial soil is highly fertile. High nitrogen input supports robust grain development. pH is well within the optimal neutral range."
    }
  }
];

export const MOCK_SAVED_REPORTS: SavedReport[] = [
  {
    id: "rep-1",
    title: "Kharif Yield Report 2025",
    date: "Dec 18, 2025",
    crop: "Soybean",
    yield: "32.5 Tons Total",
    location: "Indore, MP",
    soilType: "Black Soil"
  },
  {
    id: "rep-2",
    title: "Rabi Pre-Sow Diagnostics",
    date: "Oct 05, 2025",
    crop: "Wheat",
    yield: "58.2 Tons Total",
    location: "Indore, MP",
    soilType: "Clayey Loam"
  },
  {
    id: "rep-3",
    title: "Summer Maize Optimization",
    date: "Jul 22, 2025",
    crop: "Maize",
    yield: "45.0 Tons Total",
    location: "Dhar, MP",
    soilType: "Alluvial Soil"
  }
];

// Recharts datasets
export const YIELD_TREND_DATA = [
  { year: "2021", Wheat: 4.1, Soybean: 2.1, Maize: 3.5 },
  { year: "2022", Wheat: 4.3, Soybean: 1.9, Maize: 3.8 },
  { year: "2023", Wheat: 4.6, Soybean: 2.4, Maize: 4.2 },
  { year: "2024", Wheat: 4.8, Soybean: 2.6, Maize: 4.5 },
  { year: "2025", Wheat: 5.2, Soybean: 2.9, Maize: 4.9 }
];

export const RAINFALL_TEMP_DATA = [
  { month: "Jan", rainfall: 15, temperature: 18, humidity: 45 },
  { month: "Feb", rainfall: 22, temperature: 21, humidity: 48 },
  { month: "Mar", rainfall: 10, temperature: 27, humidity: 40 },
  { month: "Apr", rainfall: 8, temperature: 33, humidity: 35 },
  { month: "May", rainfall: 30, temperature: 38, humidity: 32 },
  { month: "Jun", rainfall: 160, temperature: 32, humidity: 70 },
  { month: "Jul", rainfall: 280, temperature: 29, humidity: 85 },
  { month: "Aug", rainfall: 240, temperature: 28, humidity: 88 },
  { month: "Sep", rainfall: 180, temperature: 28, humidity: 82 },
  { month: "Oct", rainfall: 45, temperature: 26, humidity: 60 },
  { month: "Nov", rainfall: 12, temperature: 22, humidity: 50 },
  { month: "Dec", rainfall: 8, temperature: 18, humidity: 46 }
];

export const CROP_DISTRIBUTION = [
  { name: "Soybean", value: 35, color: "#16a34a" },
  { name: "Wheat", value: 40, color: "#eab308" },
  { name: "Maize", value: 15, color: "#3b82f6" },
  { name: "Others", value: 10, color: "#6b7280" }
];

export const MARKET_PRICE_TREND = [
  { month: "Jan", Wheat: 2100, Soybean: 4500, Cotton: 6200 },
  { month: "Feb", Wheat: 2150, Soybean: 4600, Cotton: 6300 },
  { month: "Mar", Wheat: 2200, Soybean: 4720, Cotton: 6500 },
  { month: "Apr", Wheat: 2180, Soybean: 4800, Cotton: 6800 },
  { month: "May", Wheat: 2225, Soybean: 4950, Cotton: 7100 },
  { month: "Jun", Wheat: 2300, Soybean: 5100, Cotton: 7500 }
];

export const MOCK_WEATHER_ALERTS = [
  { id: "a1", type: "warning", message: "Heavy rainfall expected in next 48 hours. Ensure active drainage in low-lying soybean fields." },
  { id: "a2", type: "info", message: "Market price for Soybean is trending upwards (+4.5% this week). Best time to negotiate advance sale contracts." },
  { id: "a3", type: "success", message: "Soil moisture levels are optimal (72%). Ideal window for top-dressing Nitrogen fertilizers." }
];
