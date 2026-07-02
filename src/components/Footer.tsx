import React from "react";
import { Sprout, Trophy, Mail, Shield, UserCheck, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-emerald-100 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo / Blurb */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center space-x-2 text-emerald-700 dark:text-emerald-400">
              <div className="rounded-xl bg-emerald-50 p-2 dark:bg-emerald-950/40">
                <Sprout className="h-5 w-5" />
              </div>
              <span className="text-lg font-black tracking-tight">
                Agri<span className="text-emerald-600 dark:text-emerald-400">Sentinel</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-sm font-semibold">
              AgriSentinel utilizes highly advanced agronomical formulas alongside modern AI systems to help farmers optimize agricultural operations, predict harvests with precision, and adapt to climate patterns.
            </p>
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 text-xs font-bold bg-amber-50 dark:bg-amber-950/20 px-3 py-1.5 rounded-lg max-w-fit border border-amber-200/50">
              <Trophy className="h-4 w-4" />
              <span>Smart India Hackathon 2025 Prototype</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-850 dark:text-white mb-4">Platform Info</h3>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <a href="#about" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">About AgriSentinel</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5" />
                  <span>Contact Team</span>
                </a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1">
                  <Shield className="h-3.5 w-3.5" />
                  <span>Privacy Policy</span>
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1">
                  <UserCheck className="h-3.5 w-3.5" />
                  <span>Terms of Service</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Team Info */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-850 dark:text-white mb-4">Developer Credits</h3>
            <p className="text-xs leading-relaxed font-semibold mb-2">
              Designed and built for national finals presentation by:
            </p>
            <p className="text-xs font-black text-emerald-700 dark:text-emerald-400">
              Team RainaVerse
            </p>
            <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">
              State: Madhya Pradesh
            </p>
          </div>

        </div>

        {/* Bottom copyright / heart block */}
        <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-[11px] font-semibold">
          <p className="text-slate-400">
            &copy; {new Date().getFullYear()} AgriSentinel. All rights reserved.
          </p>
          <p className="flex items-center gap-1 mt-2 sm:mt-0 text-slate-400">
            <span>Crafted with</span>
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
            <span>by RainaVerse</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
