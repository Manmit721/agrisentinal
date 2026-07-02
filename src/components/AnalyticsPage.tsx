import React, { useState } from "react";
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from "recharts";
import { 
  YIELD_TREND_DATA, 
  RAINFALL_TEMP_DATA, 
  MARKET_PRICE_TREND, 
  CROPS 
} from "../data";
import { LineChart as ChartIcon, Calendar, CloudSun, TrendingUp, Filter, BarChart3 } from "lucide-react";

export default function AnalyticsPage() {
  const [activeSubTab, setActiveSubTab] = useState<"yield" | "market" | "climate">("yield");
  const [selectedCropFilter, setSelectedCropFilter] = useState("All Crops");
  const [selectedYearFilter, setSelectedYearFilter] = useState("5 Years");

  const filterCropsOptions = ["All Crops", ...CROPS];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 min-h-screen transition-colors duration-300 relative z-10">
      
      {/* Title */}
      <div className="mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl flex items-center gap-3">
            <ChartIcon className="h-8 w-8 text-emerald-600" />
            <span>Interactive <span className="text-emerald-600 dark:text-emerald-400">Agricultural Analytics</span></span>
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Compare historical yield performance, seasonal moisture/climate indices, and commodity market pricing indexes.
          </p>
        </div>

        {/* Filters Tray */}
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/50 bg-white/40 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 p-3 shadow-sm">
          <div className="flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-450 uppercase tracking-widest px-1">
            <Filter className="h-3.5 w-3.5" />
            <span>Filters:</span>
          </div>

          <select
            value={selectedCropFilter}
            onChange={(e) => setSelectedCropFilter(e.target.value)}
            className="rounded-lg border border-white/50 bg-white/40 dark:border-white/5 dark:bg-slate-950/45 px-2.5 py-1 text-xs font-semibold text-slate-800 focus:outline-none dark:text-slate-100 transition-all"
          >
            {filterCropsOptions.map((crop) => (
              <option key={crop} value={crop}>{crop}</option>
            ))}
          </select>

          <select
            value={selectedYearFilter}
            onChange={(e) => setSelectedYearFilter(e.target.value)}
            className="rounded-lg border border-white/50 bg-white/40 dark:border-white/5 dark:bg-slate-950/45 px-2.5 py-1 text-xs font-semibold text-slate-800 focus:outline-none dark:text-slate-100 transition-all"
          >
            <option value="5 Years">Past 5 Years</option>
            <option value="3 Years">Past 3 Years</option>
            <option value="1 Year">Current Season</option>
          </select>
        </div>
      </div>

      {/* Navigation Subtabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 mb-8 gap-2">
        <button
          onClick={() => setActiveSubTab("yield")}
          id="btn-subtab-yield"
          className={`flex items-center gap-2 px-4 py-3 border-b-2 text-sm font-bold transition-all ${
            activeSubTab === "yield"
              ? "border-emerald-600 text-emerald-700 dark:border-emerald-400 dark:text-emerald-400"
              : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          <BarChart3 className="h-4.5 w-4.5" />
          <span>Yield Trends & Comparisons</span>
        </button>

        <button
          onClick={() => setActiveSubTab("market")}
          id="btn-subtab-market"
          className={`flex items-center gap-2 px-4 py-3 border-b-2 text-sm font-bold transition-all ${
            activeSubTab === "market"
              ? "border-emerald-600 text-emerald-700 dark:border-emerald-400 dark:text-emerald-400"
              : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          <TrendingUp className="h-4.5 w-4.5" />
          <span>Market Pricing Logs</span>
        </button>

        <button
          onClick={() => setActiveSubTab("climate")}
          id="btn-subtab-climate"
          className={`flex items-center gap-2 px-4 py-3 border-b-2 text-sm font-bold transition-all ${
            activeSubTab === "climate"
              ? "border-emerald-600 text-emerald-700 dark:border-emerald-400 dark:text-emerald-400"
              : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          <CloudSun className="h-4.5 w-4.5" />
          <span>Climate & Rainfall Profiles</span>
        </button>
      </div>

      {/* Main Charts Area */}
      <div className="rounded-[28px] border border-white/50 bg-white/40 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 p-6 shadow-sm">
        
        {/* Yield Trends Content */}
        {activeSubTab === "yield" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Annual Crop Output Indicators</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Visualizing typical metric tonnes produced per hectare over the last five seasons.
              </p>
            </div>

            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={YIELD_TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorWheat" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#eab308" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#eab308" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorSoybean" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#16a34a" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorMaize" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:hidden" />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" className="hidden dark:block" />
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#1e293b", color: "#f8fafc", borderRadius: "12px", border: "none" }} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 11, paddingTop: 10 }} />
                  
                  {(selectedCropFilter === "All Crops" || selectedCropFilter === "Wheat") && (
                    <Area type="monotone" dataKey="Wheat" stroke="#eab308" strokeWidth={3} fillOpacity={1} fill="url(#colorWheat)" />
                  )}
                  {(selectedCropFilter === "All Crops" || selectedCropFilter === "Soybean") && (
                    <Area type="monotone" dataKey="Soybean" stroke="#16a34a" strokeWidth={3} fillOpacity={1} fill="url(#colorSoybean)" />
                  )}
                  {(selectedCropFilter === "All Crops" || selectedCropFilter === "Maize") && (
                    <Area type="monotone" dataKey="Maize" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorMaize)" />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Market Pricing Content */}
        {activeSubTab === "market" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Monthly Commodity Rate Movements</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Prices tracked at national agricultural mandis (APMC markets) per Quintal (100 kg).
              </p>
            </div>

            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MARKET_PRICE_TREND} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:hidden" />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" className="hidden dark:block" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#1e293b", color: "#f8fafc", borderRadius: "12px", border: "none" }} />
                  <Legend iconType="rect" wrapperStyle={{ fontSize: 11, paddingTop: 10 }} />

                  {(selectedCropFilter === "All Crops" || selectedCropFilter === "Soybean") && (
                    <Bar dataKey="Soybean" fill="#16a34a" radius={[4, 4, 0, 0]} />
                  )}
                  {(selectedCropFilter === "All Crops" || selectedCropFilter === "Wheat") && (
                    <Bar dataKey="Wheat" fill="#eab308" radius={[4, 4, 0, 0]} />
                  )}
                  {(selectedCropFilter === "All Crops" || selectedCropFilter === "Cotton") && (
                    <Bar dataKey="Cotton" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  )}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Climate & Rainfall Profiles */}
        {activeSubTab === "climate" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Microclimate Rain & Temp Coefficients</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Comparing local precipitation (bars in mm) alongside environmental temperatures (line in °C).
              </p>
            </div>

            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={RAINFALL_TEMP_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:hidden" />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" className="hidden dark:block" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis yAxisId="left" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis yAxisId="right" orientation="right" stroke="#f43f5e" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#1e293b", color: "#f8fafc", borderRadius: "12px", border: "none" }} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 11, paddingTop: 10 }} />
                  
                  <Line yAxisId="left" type="monotone" dataKey="rainfall" name="Rainfall (mm)" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
                  <Line yAxisId="right" type="monotone" dataKey="temperature" name="Temp (°C)" stroke="#f43f5e" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
