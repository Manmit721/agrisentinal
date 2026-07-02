import React from "react";
import { 
  Sprout, 
  Activity, 
  CloudRain, 
  Thermometer, 
  Droplets, 
  IndianRupee, 
  ArrowUpRight, 
  Sparkles, 
  AlertTriangle, 
  TrendingUp, 
  ArrowRight,
  Info
} from "lucide-react";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell 
} from "recharts";
import { 
  MOCK_WEATHER_ALERTS, 
  YIELD_TREND_DATA, 
  CROP_DISTRIBUTION, 
  MARKET_PRICE_TREND 
} from "../data";
import { SavedPrediction } from "../types";

interface DashboardPageProps {
  onNavigateToPredict: () => void;
  onNavigateToChat: () => void;
  recentPredictions: SavedPrediction[];
}

export default function DashboardPage({
  onNavigateToPredict,
  onNavigateToChat,
  recentPredictions
}: DashboardPageProps) {
  // Define stats
  const statCards = [
    {
      title: "Predicted Crop Yield",
      value: recentPredictions.length > 0 ? `${recentPredictions[0].result.expectedYield} T/Ha` : "4.30 T/Ha",
      subtitle: recentPredictions.length > 0 ? `Target crop: ${recentPredictions[0].result.recommendedCrop}` : "Wheat target (optimal)",
      icon: Sprout,
      color: "border-emerald-300/30 bg-emerald-500/5 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
    },
    {
      title: "Soil Health Score",
      value: "84/100",
      subtitle: "Optimal NPK & neutral pH",
      icon: Activity,
      color: "border-amber-300/30 bg-amber-500/5 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400"
    },
    {
      title: "Rainfall Forecast",
      value: "210 mm",
      subtitle: "Next 14 days (monsoon active)",
      icon: CloudRain,
      color: "border-blue-300/30 bg-blue-500/5 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400"
    },
    {
      title: "Temperature",
      value: "28.5 °C",
      subtitle: "Average daily (Indore)",
      icon: Thermometer,
      color: "border-orange-300/30 bg-orange-500/5 dark:bg-orange-500/10 text-orange-750 dark:text-orange-400"
    },
    {
      title: "Humidity",
      value: "74 %",
      subtitle: "Moisture levels are optimal",
      icon: Droplets,
      color: "border-cyan-300/30 bg-cyan-500/5 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400"
    },
    {
      title: "Soybean Market Price",
      value: "₹5,100 / Qtl",
      subtitle: "+4.5% upward trend this week",
      icon: IndianRupee,
      color: "border-purple-300/30 bg-purple-500/5 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400"
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 min-h-screen transition-colors duration-300 relative z-10">
      
      {/* Alerts Banner / Weather & Advisor updates */}
      <div className="mb-8" id="alerts-widget">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-4">
          <AlertTriangle className="h-5 w-5 text-amber-500 animate-bounce" />
          <span>Active Agronomic Advisories</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MOCK_WEATHER_ALERTS.map((alert) => (
            <div 
              key={alert.id}
              className={`flex items-start gap-3 p-4 rounded-xl border backdrop-blur-md transition-all ${
                alert.type === "warning" 
                  ? "border-rose-300/30 bg-rose-500/10 dark:border-rose-950/40 dark:bg-rose-950/20 text-rose-800 dark:text-rose-300"
                  : alert.type === "success"
                  ? "border-emerald-300/30 bg-emerald-500/10 dark:border-emerald-950/40 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-300"
                  : "border-blue-300/30 bg-blue-500/10 dark:border-blue-950/40 dark:bg-blue-950/20 text-blue-800 dark:text-blue-300"
              }`}
            >
              <Info className="h-5 w-5 shrink-0 mt-0.5" />
              <p className="text-xs font-semibold leading-relaxed">{alert.message}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 mb-8" id="dashboard-stats-grid">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div 
              key={idx}
              className={`rounded-2xl border border-white/50 bg-white/40 backdrop-blur-md dark:bg-slate-900/40 dark:border-white/5 p-4 shadow-sm transition-all ${stat.color}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                  {stat.title}
                </span>
                <Icon className="h-5 w-5 opacity-80" />
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                  {stat.value}
                </span>
              </div>
              <p className="mt-1 text-[10px] font-medium text-slate-500 dark:text-slate-400 leading-tight">
                {stat.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Bento Grid Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8" id="dashboard-charts-grid">
        {/* Yield trends line chart */}
        <div className="lg:col-span-2 rounded-[28px] border border-white/50 bg-white/40 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 p-6 shadow-sm transition-all">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Yield Trend Analysis (Tons/Hectare)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Comparing cereal and oilseed outputs</p>
            </div>
            <div className="flex items-center gap-1.5 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <TrendingUp className="h-4 w-4" />
              <span>+18.5% Growth</span>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={YIELD_TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" className="hidden dark:block" />
                <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "rgba(15, 23, 42, 0.8)", backdropFilter: "blur(8px)", color: "#f8fafc", borderRadius: "12px", border: "1px solid rgba(255, 255, 255, 0.1)" }}
                  itemStyle={{ color: "#34d399" }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11, paddingTop: 10 }} />
                <Line type="monotone" dataKey="Wheat" stroke="#eab308" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Soybean" stroke="#16a34a" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Maize" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Crop distribution Area ratio */}
        <div className="rounded-[28px] border border-white/50 bg-white/40 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 p-6 shadow-sm transition-all">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1">
            Current Crop Distribution
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">Percentage allocation of active farm area</p>
          <div className="h-56 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CROP_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {CROP_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: "rgba(15, 23, 42, 0.8)", backdropFilter: "blur(8px)", color: "#f8fafc", borderRadius: "12px", border: "1px solid rgba(255, 255, 255, 0.1)" }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute text-center">
              <span className="block text-2xl font-black text-slate-800 dark:text-white">12.5</span>
              <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Total Ha</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {CROP_DISTRIBUTION.map((crop, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full shrink-0" style={{ backgroundColor: crop.color }} />
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  {crop.name} ({crop.value}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Two columns: Recent Predictions & Market Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="recent-predictions-market-trends">
        
        {/* Recent Predictions */}
        <div className="rounded-[28px] border border-white/50 bg-white/40 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 p-6 shadow-sm transition-all">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Recent AI Predictions
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">History of analyzed soil batches</p>
            </div>
            <button 
              onClick={onNavigateToPredict}
              className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              <span>Run Prediction</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {recentPredictions.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-slate-500">No predictions generated yet.</p>
                <button 
                  onClick={onNavigateToPredict}
                  className="mt-2 text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1 mx-auto"
                >
                  <span>Launch diagnostic form</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              recentPredictions.slice(0, 3).map((pred) => (
                <div 
                  key={pred.id}
                  className="p-4 rounded-xl border border-white/40 dark:border-white/5 bg-white/20 dark:bg-slate-950/15 backdrop-blur-md hover:border-emerald-200 dark:hover:border-slate-700 transition-all"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="inline-flex items-center rounded-md bg-emerald-500/10 dark:bg-emerald-500/20 px-2 py-0.5 text-xs font-bold text-emerald-750 dark:text-emerald-400">
                        {pred.result.recommendedCrop}
                      </span>
                      <span className="ml-2 text-[10px] text-slate-500 dark:text-slate-400">{pred.timestamp}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Yield Score:</span>
                      <span className="ml-1 text-sm font-black text-slate-800 dark:text-white">{pred.result.expectedYield} T/Ha</span>
                    </div>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 dark:border-slate-800/50 pt-2 text-[11px]">
                    <div>
                      <span className="text-slate-500">Location:</span>{" "}
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{pred.input.district}, {pred.input.state}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Confidence:</span>{" "}
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">{pred.result.confidenceScore}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Market Price Graph */}
        <div className="rounded-[28px] border border-white/50 bg-white/40 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 p-6 shadow-sm transition-all">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Commodity Market Pricing (₹/Quintal)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Past 6 months trend indicator</p>
            </div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded-md">
              Kharif season
            </span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MARKET_PRICE_TREND} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" className="hidden dark:block" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "rgba(15, 23, 42, 0.8)", backdropFilter: "blur(8px)", color: "#f8fafc", borderRadius: "12px", border: "1px solid rgba(255, 255, 255, 0.1)" }}
                />
                <Legend iconType="rect" wrapperStyle={{ fontSize: 11, paddingTop: 10 }} />
                <Bar dataKey="Soybean" fill="#16a34a" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Wheat" fill="#eab308" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Cotton" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* AI Assistant Quick Callout */}
      <div className="mt-8 rounded-[28px] border border-white/20 bg-gradient-to-r from-emerald-600/90 to-teal-700/95 backdrop-blur-lg p-6 sm:p-8 text-white shadow-lg shadow-emerald-600/25" id="assistant-callout">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Sparkles className="h-5 w-5 animate-pulse text-amber-300" />
              <span>Need Direct Agronomic Advice? Chat with AgriBot</span>
            </h3>
            <p className="text-sm text-emerald-50 max-w-2xl leading-relaxed">
              AgriBot integrates with high-intelligence Gemini AI to diagnose crop anomalies, suggest fertilizer ratios, and help prepare weather-hazard action plans. Ask anything related to agriculture!
            </p>
          </div>
          <button
            onClick={onNavigateToChat}
            className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-700 shadow hover:bg-emerald-50 hover:shadow-md transition-all shrink-0 flex items-center gap-2"
          >
            <span>Talk to AgriBot</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
