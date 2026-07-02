import React from "react";
import { Sparkles, CloudSun, Layers, ShieldCheck, TrendingUp, HelpCircle, Users, Trophy } from "lucide-react";

interface LandingPageProps {
  onGetStarted: () => void;
  onExploreFeatures: () => void;
}

export default function LandingPage({ onGetStarted, onExploreFeatures }: LandingPageProps) {
  const features = [
    {
      title: "AI Crop Yield Prediction",
      desc: "Leverage advanced regression and deep learning neural networks to predict accurate crop yields (tons/hectare) based on NPK, soil composition, and climatic factors.",
      icon: Sparkles,
      color: "from-emerald-500 to-teal-600",
      bgLight: "bg-emerald-500/10 dark:bg-emerald-500/20"
    },
    {
      title: "Weather Insights",
      desc: "Real-time humidity, temperature, and micro-climate forecasting tuned specifically for crop moisture-retention thresholds and sowing schedules.",
      icon: CloudSun,
      color: "from-blue-500 to-cyan-600",
      bgLight: "bg-blue-500/10 dark:bg-blue-500/20"
    },
    {
      title: "Soil Chemistry Analysis",
      desc: "Check soil pH and core chemical levels of Nitrogen, Phosphorus, and Potassium (NPK) to see how they align with specific regional crop standards.",
      icon: Layers,
      color: "from-amber-500 to-orange-600",
      bgLight: "bg-amber-500/10 dark:bg-amber-500/20"
    },
    {
      title: "Smart Recommendations",
      desc: "Instant diagnostic crop advice prescribing customized soil fertilization regimes, tailored irrigation intervals, and ideal sowing dates.",
      icon: ShieldCheck,
      color: "from-emerald-500 to-green-600",
      bgLight: "bg-emerald-500/10 dark:bg-emerald-500/20"
    },
    {
      title: "Market Price Trends",
      desc: "Stay ahead with MSP indicators and active market crop trends. Optimize your harvest timeline for maximum profitability.",
      icon: TrendingUp,
      color: "from-purple-500 to-indigo-600",
      bgLight: "bg-purple-500/10 dark:bg-purple-500/20"
    },
    {
      title: "AI Farming Assistant",
      desc: "AgriBot is your 24/7 agronomist. Answer complex pest management, crop health, and organic farming inquiries instantly via Gemini AI.",
      icon: HelpCircle,
      color: "from-rose-500 to-pink-600",
      bgLight: "bg-rose-500/10 dark:bg-rose-500/20"
    }
  ];

  return (
    <div className="relative isolate overflow-hidden transition-colors duration-300">
      {/* Background patterns */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-emerald-200/20 to-green-400/20 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" />
      </div>

      {/* Hero Section */}
      <div className="mx-auto max-w-7xl px-6 pt-10 pb-16 sm:pb-24 lg:px-8 lg:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          {/* SIH Hackathon Tag */}
          <div className="mx-auto mb-6 flex max-w-fit items-center space-x-2 rounded-full border border-white/50 bg-white/40 px-4 py-1.5 text-xs font-semibold text-emerald-800 dark:border-white/10 dark:bg-slate-900/40 dark:text-emerald-300 backdrop-blur-md shadow-sm">
            <Trophy className="h-4.5 w-4.5 text-amber-500" />
            <span>Smart India Hackathon 2025 Prototype</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white leading-[1.15]">
            Agri<span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">Sentinel</span>
          </h1>
          <p className="mt-4 text-xl font-bold text-emerald-800 dark:text-emerald-400 sm:text-2xl">
            AI-Powered Crop Yield Prediction & Decision Optimization
          </p>
          <p className="mt-6 text-base leading-7 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Empower your farming strategy with satellite-grade diagnostics, active soil NPK profiling, precision weather telemetry, and intelligent agronomist advisory systems. Built to transform agriculture for a sustainable tomorrow.
          </p>

          <div className="mt-10 flex items-center justify-center gap-x-6">
            <button
              onClick={onGetStarted}
              id="hero-btn-get-started"
              className="rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-500 hover:shadow-xl hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-all dark:bg-emerald-500 dark:hover:bg-emerald-400"
            >
              Get Started
            </button>
            <button
              onClick={onExploreFeatures}
              id="hero-btn-learn-more"
              className="rounded-xl border border-slate-300 px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-all dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Learn More &darr;
            </button>
          </div>
        </div>
      </div>

      {/* Highlights / Farm Illustration */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-20">
        <div className="relative rounded-[32px] overflow-hidden border border-white/50 dark:border-white/10 shadow-xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-8 sm:p-12 transition-all">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/40 dark:divide-white/5">
            <div className="pt-6 md:pt-0">
              <span className="block text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">95.4%</span>
              <span className="block mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">Yield Accuracy Rate</span>
            </div>
            <div className="pt-6 md:pt-0">
              <span className="block text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">24 / 7</span>
              <span className="block mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">AgriBot AI Advisory</span>
            </div>
            <div className="pt-6 md:pt-0">
              <span className="block text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">100%</span>
              <span className="block mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">Eco-Friendly Solutions</span>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Cards Grid */}
      <div id="features-section" className="mx-auto max-w-7xl px-6 lg:px-8 pb-24 sm:pb-32">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Core Capabilities</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Everything you need to maximize agricultural health
          </p>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Our platform provides intelligent integrations of agricultural science and AI to optimize farm level output.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-12 lg:max-w-none lg:grid-cols-3 sm:grid-cols-2">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={idx} 
                  id={`feature-card-${idx}`}
                  className="flex flex-col justify-between rounded-[24px] border border-white/50 bg-white/30 backdrop-blur-md p-6 shadow-md shadow-slate-100/10 hover:border-emerald-300/40 hover:bg-white/50 dark:border-white/5 dark:bg-slate-900/30 dark:hover:border-emerald-500/30 dark:hover:bg-slate-900/50 hover:scale-[1.02] transition-all duration-300"
                >
                  <div>
                    <dt className="flex items-center gap-x-3 text-lg font-bold text-slate-950 dark:text-white">
                      <div className={`rounded-xl p-3 bg-gradient-to-tr ${feature.color} text-white`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <span>{feature.title}</span>
                    </dt>
                    <dd className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
                      {feature.desc}
                    </dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
      </div>

      {/* SIH Team Credits section */}
      <div className="border-t border-white/30 dark:border-white/5 bg-white/20 dark:bg-slate-900/20 backdrop-blur-md py-12 transition-colors">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-left">
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Designed & Developed by</p>
              <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-400">Team RainaVerse</h3>
            </div>
            <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-300">
              <Users className="h-5 w-5 text-emerald-600" />
              <span className="text-sm font-medium">SIH 2025 Team Code: MP-45920-Agri</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
