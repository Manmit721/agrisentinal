import React, { useState } from "react";
import { User, MapPin, Scale, Calendar, FileText, Sparkles, Save, Check, Trash2, Award, ShieldAlert, Download } from "lucide-react";
import { UserProfile, SavedPrediction, SavedReport } from "../types";
import { activeConfigType, activeConfig, switchFirebaseConfig } from "../firebase";

interface ProfilePageProps {
  user: UserProfile | null;
  onUpdateUser: (newUser: UserProfile) => void;
  savedPredictions: SavedPrediction[];
  onDeletePrediction: (id: string) => void;
  savedReports: SavedReport[];
}

export default function ProfilePage({
  user,
  onUpdateUser,
  savedPredictions,
  onDeletePrediction,
  savedReports
}: ProfilePageProps) {
  // Local edit states
  const [name, setName] = useState(user?.name || "Rohan Patel");
  const [farmSize, setFarmSize] = useState(user?.farmSize || "12.5");
  const [location, setLocation] = useState(user?.location || "Indore, Madhya Pradesh");
  const [email, setEmail] = useState(user?.email || "rohan.patel@agrisentinel.org");
  const [isEditing, setIsEditing] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      name,
      email,
      role: "farmer",
      farmSize,
      location,
      joinedDate: user?.joinedDate || "October 12, 2024"
    });
    setIsEditing(false);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 min-h-screen transition-colors duration-300 relative z-10">
      
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl flex items-center gap-3">
          <User className="h-8 w-8 text-emerald-600" />
          <span>Farmer <span className="text-emerald-600 dark:text-emerald-400">Profile & Records</span></span>
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Manage your farm layout, credentials, past yield predictions, and saved laboratory reports.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Hand: Account Details (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-[28px] border border-white/50 bg-white/40 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 p-6 shadow-sm">
            <div className="text-center pb-6 border-b border-white/40 dark:border-white/10">
              <div className="mx-auto h-20 w-20 rounded-full bg-emerald-500/10 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-700 dark:text-emerald-400 font-black text-2xl border-2 border-emerald-500/30">
                {name.charAt(0)}
              </div>
              <h3 className="mt-4 text-base font-black text-slate-900 dark:text-white">{name}</h3>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 uppercase tracking-widest font-bold mt-1">Farmer Account</p>
              
              <div className="mt-4 flex justify-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-white/25 border border-white/40 px-2.5 py-1 text-[10px] font-bold text-slate-600 dark:bg-slate-950 dark:border-white/5 dark:text-slate-400">
                  <Scale className="h-3.5 w-3.5" />
                  <span>{farmSize} Ha</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-white/25 border border-white/40 px-2.5 py-1 text-[10px] font-bold text-slate-600 dark:bg-slate-950 dark:border-white/5 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>MP</span>
                </span>
              </div>
            </div>

            {/* Profile Edit/View Form */}
            {!isEditing ? (
              <div className="mt-6 space-y-4 text-xs font-semibold">
                <div>
                  <span className="block text-slate-400 uppercase tracking-wider text-[10px]">Email Address</span>
                  <span className="block text-slate-850 dark:text-slate-200 mt-0.5">{email}</span>
                </div>
                <div>
                  <span className="block text-slate-400 uppercase tracking-wider text-[10px]">Farm Location</span>
                  <span className="block text-slate-850 dark:text-slate-200 mt-0.5">{location}</span>
                </div>
                <div>
                  <span className="block text-slate-400 uppercase tracking-wider text-[10px]">Farm Sown Area</span>
                  <span className="block text-slate-850 dark:text-slate-200 mt-0.5">{farmSize} Hectares</span>
                </div>
                <div>
                  <span className="block text-slate-400 uppercase tracking-wider text-[10px]">Joined Date</span>
                  <span className="block text-slate-850 dark:text-slate-200 mt-0.5 flex items-center gap-1.5 mt-1 text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{user?.joinedDate || "October 12, 2024"}</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  id="btn-edit-profile-trigger"
                  className="w-full mt-4 rounded-xl border border-emerald-600 text-emerald-700 hover:bg-emerald-500/10 dark:border-emerald-500 dark:text-emerald-400 dark:hover:bg-emerald-950/20 py-2.5 text-xs font-bold transition-all text-center cursor-pointer"
                >
                  Edit Profile Info
                </button>
              </div>
            ) : (
              <form onSubmit={handleUpdate} className="mt-6 space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Full Name</label>
                  <input
                    type="text" value={name} onChange={(e) => setName(e.target.value)} required
                    className="w-full rounded-lg border border-white/50 bg-white/40 dark:border-white/5 dark:bg-slate-950/45 px-3 py-2 text-xs font-semibold text-slate-850 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 dark:text-slate-100 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Email Address</label>
                  <input
                    type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                    className="w-full rounded-lg border border-white/50 bg-white/40 dark:border-white/5 dark:bg-slate-950/45 px-3 py-2 text-xs font-semibold text-slate-850 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 dark:text-slate-100 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Farm Location</label>
                  <input
                    type="text" value={location} onChange={(e) => setLocation(e.target.value)} required
                    className="w-full rounded-lg border border-white/50 bg-white/40 dark:border-white/5 dark:bg-slate-950/45 px-3 py-2 text-xs font-semibold text-slate-850 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 dark:text-slate-100 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Farm Size (Ha)</label>
                  <input
                    type="number" step="0.1" value={farmSize} onChange={(e) => setFarmSize(e.target.value)} required
                    className="w-full rounded-lg border border-white/50 bg-white/40 dark:border-white/5 dark:bg-slate-950/45 px-3 py-2 text-xs font-semibold text-slate-850 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 dark:text-slate-100 transition-all"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    id="btn-edit-profile-save"
                    className="flex-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 py-2.5 text-xs font-bold text-white shadow transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>Save</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="flex-1 rounded-lg border border-white/40 py-2.5 text-xs font-semibold text-slate-700 hover:bg-white/20 dark:border-white/10 dark:text-slate-300 dark:hover:bg-slate-950/20 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {isSaved && (
              <div className="mt-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-350/20 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center gap-1.5 animate-pulse">
                <Check className="h-4 w-4" />
                <span>Profile updated successfully!</span>
              </div>
            )}

          </div>

          {/* Firebase Account & Settings status */}
          <div className="rounded-[28px] border border-white/50 bg-white/40 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
              <Award className="h-4.5 w-4.5" />
              <span>Firebase Integration</span>
            </h3>
            
            <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
              Toggle between your connected custom Firebase console project and the pre-configured Sandbox environment.
            </p>

            <div className="p-3 rounded-xl bg-white/30 dark:bg-slate-950/20 border border-white/40 dark:border-white/5 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-400">Current Scope:</span>
                <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-black tracking-wider ${
                  activeConfigType === "sandbox" 
                    ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" 
                    : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                }`}>
                  {activeConfigType === "sandbox" ? "Sandbox Project" : "My Custom Firebase"}
                </span>
              </div>
              <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono break-all font-semibold">
                Project ID: {activeConfig.projectId}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => switchFirebaseConfig("custom")}
                disabled={activeConfigType === "custom"}
                className={`flex-1 rounded-xl py-2 text-xs font-bold transition-all border cursor-pointer ${
                  activeConfigType === "custom"
                    ? "bg-emerald-600 border-emerald-600 text-white font-black"
                    : "border-white/40 text-slate-700 hover:bg-white/20 dark:border-white/10 dark:text-slate-300"
                }`}
              >
                My Account
              </button>
              <button
                onClick={() => switchFirebaseConfig("sandbox")}
                disabled={activeConfigType === "sandbox"}
                className={`flex-1 rounded-xl py-2 text-xs font-bold transition-all border cursor-pointer ${
                  activeConfigType === "sandbox"
                    ? "bg-amber-500 border-amber-500 text-white font-black"
                    : "border-white/40 text-slate-700 hover:bg-white/20 dark:border-white/10 dark:text-slate-300"
                }`}
              >
                Sandbox
              </button>
            </div>

            {activeConfigType === "custom" && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-350/20 text-rose-800 dark:text-rose-300 text-xs font-bold space-y-2">
                <div className="flex items-center gap-1">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  <span>Permission issues on your custom Firebase?</span>
                </div>
                <p className="text-[10px] font-semibold text-rose-700 dark:text-rose-400 leading-normal">
                  Make sure you've enabled <strong>Email/Password Sign-In</strong> and set your <strong>Firestore rules</strong> to allow reads & writes. Click below to copy correct security rules.
                </p>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(`rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {\n    match /{document=**} {\n      allow read, write: if true; // Or apply strict auth checks\n    }\n  }\n}`);
                    alert("Rules copied to clipboard! Paste these in your Firebase Console Rules tab.");
                  }}
                  className="w-full py-1.5 rounded-lg bg-rose-500/20 text-rose-800 dark:text-rose-200 border border-rose-400/20 font-black tracking-wider uppercase text-[9px] hover:bg-rose-500/30 transition-all cursor-pointer"
                >
                  Copy Rules Template
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Right Hand: Saved Predicts & Lab Reports (8 Cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Saved predictions index */}
          <div className="rounded-[28px] border border-white/50 bg-white/40 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 p-6 shadow-sm">
            <h3 className="text-xs font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-400 mb-6 flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5" />
              <span>Saved AI Diagnosis Reports ({savedPredictions.length})</span>
            </h3>

            {savedPredictions.length === 0 ? (
              <div className="text-center py-10 border border-dashed border-white/40 dark:border-white/10 rounded-xl">
                <ShieldAlert className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300">No predictions saved yet</h4>
                <p className="text-xs text-slate-400 mt-1">Predictions you execute on the crop prediction tab will appear here once saved.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {savedPredictions.map((pred) => (
                  <div 
                    key={pred.id}
                    className="p-4 rounded-xl border border-white/40 bg-white/20 hover:border-emerald-500/30 dark:border-white/5 hover:bg-emerald-500/5 transition-all backdrop-blur-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center rounded bg-emerald-500/10 dark:bg-emerald-950/50 px-2 py-0.5 text-xs font-black text-emerald-700 dark:text-emerald-400">
                          {pred.result.recommendedCrop}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">{pred.timestamp}</span>
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 font-semibold leading-relaxed">
                        <span className="text-slate-400">Input Parameters:</span> pH {pred.input.pHValue} | Temp {pred.input.temperature}°C | NPK {pred.input.nitrogen}-{pred.input.phosphorus}-{pred.input.potassium}
                      </div>
                      <div className="text-[11px] text-emerald-800 dark:text-emerald-300 font-bold max-w-xl">
                        💡 {pred.result.recommendedFertilizer}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0 justify-between md:justify-end border-t md:border-t-0 border-white/30 dark:border-white/10 pt-2 md:pt-0">
                      <div className="text-left md:text-right">
                        <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Yield Output</span>
                        <span className="block text-sm font-black text-slate-800 dark:text-white">{pred.result.expectedYield} T/Ha</span>
                      </div>

                      <button
                        onClick={() => onDeletePrediction(pred.id)}
                        className="rounded-lg p-2 text-rose-500 hover:bg-rose-50 hover:text-rose-750 dark:hover:bg-rose-950/20 transition-all cursor-pointer"
                        title="Delete Report"
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Saved Laboratory Diagnostic Reports */}
          <div className="rounded-[28px] border border-white/50 bg-white/40 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 p-6 shadow-sm">
            <h3 className="text-xs font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-400 mb-6 flex items-center gap-2">
              <FileText className="h-4.5 w-4.5" />
              <span>Saved Soil Laboratory Reports ({savedReports.length})</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedReports.map((report) => (
                <div 
                  key={report.id}
                  className="p-4 rounded-xl border border-white/40 bg-white/20 hover:border-emerald-500/30 dark:border-white/5 hover:bg-emerald-500/5 transition-all relative overflow-hidden group backdrop-blur-sm"
                >
                  <div className="absolute right-3 top-3 rounded-full bg-emerald-500/10 dark:bg-emerald-950/40 p-1.5 opacity-60 group-hover:opacity-100 transition-all cursor-pointer">
                    <Download className="h-4 w-4 text-emerald-600" />
                  </div>
                  <h4 className="text-xs font-black text-slate-800 dark:text-white">{report.title}</h4>
                  <p className="text-[10px] text-slate-400 font-semibold mt-1">Recorded on {report.date} | {report.location}</p>
                  
                  <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/30 dark:border-white/10 pt-3 text-[11px] font-semibold">
                    <div>
                      <span className="text-slate-400 block">Target Crop</span>
                      <span className="text-slate-850 dark:text-slate-200 block font-bold mt-0.5">{report.crop}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Active Output</span>
                      <span className="text-emerald-700 dark:text-emerald-400 block font-bold mt-0.5">{report.yield}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
