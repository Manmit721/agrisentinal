export interface UserProfile {
  name: string;
  email: string;
  role: "farmer" | "admin";
  farmSize: string; // in hectares
  location: string; // e.g., "Indore, Madhya Pradesh"
  joinedDate: string;
}

export interface PredictionInput {
  state: string;
  district: string;
  crop: string;
  soilType: string;
  temperature: string;
  rainfall: string;
  humidity: string;
  nitrogen: string;
  phosphorus: string;
  potassium: string;
  pHValue: string;
}

export interface PredictionResult {
  expectedYield: string; // e.g., "4.20 tons/hectare"
  confidenceScore: string; // e.g., "91%"
  recommendedCrop: string;
  recommendedFertilizer: string;
  bestSowingTime: string;
  irrigationSuggestions: string;
  aiAnalysis: string;
}

export interface SavedPrediction {
  id: string;
  timestamp: string;
  input: PredictionInput;
  result: PredictionResult;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

export interface SavedReport {
  id: string;
  title: string;
  date: string;
  crop: string;
  yield: string;
  location: string;
  soilType: string;
}
