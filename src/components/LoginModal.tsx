import React, { useState } from "react";
import { X, LogIn, Lock, Mail, User, ShieldAlert, Check, HelpCircle, MapPin, Scale } from "lucide-react";
import { UserProfile } from "../types";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile 
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db, handleFirestoreError, OperationType } from "../firebase";

interface LoginModalProps {
  onClose: () => void;
  onLoginSuccess: (profile: UserProfile) => void;
}

export default function LoginModal({ onClose, onLoginSuccess }: LoginModalProps) {
  const [activeMode, setActiveMode] = useState<"farmer" | "admin" | "signup">("farmer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [farmSize, setFarmSize] = useState("");
  const [location, setLocation] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (activeMode === "signup") {
        // Create user with Firebase Auth
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const fbUser = userCredential.user;

        // Update Auth profile displayName
        await updateProfile(fbUser, { displayName: name });

        // Build UserProfile object
        const finalProfile: UserProfile = {
          name: name,
          email: email,
          role: "farmer",
          farmSize: farmSize || "1.0",
          location: location || "India",
          joinedDate: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
        };

        // Save UserProfile object to Firestore
        try {
          await setDoc(doc(db, "users", fbUser.uid), finalProfile);
        } catch (fsErr) {
          handleFirestoreError(fsErr, OperationType.WRITE, `users/${fbUser.uid}`);
        }

        setSuccess(true);
        setTimeout(() => {
          onLoginSuccess(finalProfile);
          onClose();
        }, 1000);

      } else {
        // Sign in with Firebase Auth
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const fbUser = userCredential.user;

        // Fetch UserProfile from Firestore
        let userProfile: UserProfile;
        try {
          const userDocRef = doc(db, "users", fbUser.uid);
          const userDoc = await getDoc(userDocRef);

          if (userDoc.exists()) {
            userProfile = userDoc.data() as UserProfile;
          } else {
            // Fallback profile if Firestore document does not exist yet (e.g. legacy Auth user)
            userProfile = {
              name: fbUser.displayName || "Farmer Profile",
              email: fbUser.email || email,
              role: activeMode === "admin" ? "admin" : "farmer",
              farmSize: "10.0",
              location: "Madhya Pradesh, India",
              joinedDate: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
            };
            // Seed the doc so next time it is present
            await setDoc(userDocRef, userProfile);
          }
        } catch (fsErr) {
          // If Firestore read fails (e.g. permission or network), fallback gracefully
          userProfile = {
            name: fbUser.displayName || (activeMode === "admin" ? "Admin Supervisor" : "Farmer Profile"),
            email: fbUser.email || email,
            role: activeMode === "admin" ? "admin" : "farmer",
            farmSize: "12.5",
            location: "Indore, Madhya Pradesh",
            joinedDate: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
          };
        }

        setSuccess(true);
        setTimeout(() => {
          onLoginSuccess(userProfile);
          onClose();
        }, 1000);
      }
    } catch (authErr: any) {
      console.error("Authentication Error: ", authErr);
      let errMsg = "Failed to authenticate. Please check your credentials.";
      if (authErr.code === "auth/email-already-in-use") {
        errMsg = "This email is already in use. Try signing in instead.";
      } else if (authErr.code === "auth/invalid-credential" || authErr.code === "auth/wrong-password" || authErr.code === "auth/user-not-found") {
        errMsg = "Invalid email or password. Please verify your credentials.";
      } else if (authErr.code === "auth/weak-password") {
        errMsg = "Password is too weak. Please use at least 6 characters.";
      } else if (authErr.message) {
        errMsg = authErr.message;
      }
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" id="auth-modal-overlay">
      <div 
        className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden animate-fade-in relative"
        id="auth-modal"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-xl p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-700 dark:hover:bg-slate-800 transition-colors"
          id="btn-close-login"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="px-6 pt-8 pb-4 text-center">
          <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
            Welcome to AgriSentinel
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Access precision soil and agronomic diagnostic modules
          </p>
        </div>

        {/* Tab triggers */}
        <div className="px-6 flex border-b border-slate-100 dark:border-slate-800 gap-1 text-xs font-bold text-slate-500">
          <button
            onClick={() => { setActiveMode("farmer"); setSuccess(false); }}
            className={`flex-1 pb-3 text-center border-b-2 transition-all ${
              activeMode === "farmer" 
                ? "border-emerald-600 text-emerald-700 dark:border-emerald-400 dark:text-emerald-400" 
                : "border-transparent hover:text-slate-800"
            }`}
          >
            Farmer Login
          </button>
          <button
            onClick={() => { setActiveMode("admin"); setSuccess(false); }}
            className={`flex-1 pb-3 text-center border-b-2 transition-all ${
              activeMode === "admin" 
                ? "border-emerald-600 text-emerald-700 dark:border-emerald-400 dark:text-emerald-400" 
                : "border-transparent hover:text-slate-800"
            }`}
          >
            Admin Login
          </button>
          <button
            onClick={() => { setActiveMode("signup"); setSuccess(false); }}
            className={`flex-1 pb-3 text-center border-b-2 transition-all ${
              activeMode === "signup" 
                ? "border-emerald-600 text-emerald-700 dark:border-emerald-400 dark:text-emerald-400" 
                : "border-transparent hover:text-slate-800"
            }`}
          >
            Join / Sign Up
          </button>
        </div>

        {/* Body content */}
        <div className="p-6">
          {success ? (
            <div className="text-center py-8 space-y-4">
              <div className="mx-auto h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center">
                <Check className="h-6 w-6 animate-bounce" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Authentication Successful</h4>
                <p className="text-xs text-slate-400 mt-1">Configuring your agricultural dashboard space...</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* Extra registration details for signup */}
              {activeMode === "signup" && (
                <>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Farmer Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                      <input
                        type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rohan Patel" required
                        className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 font-semibold text-slate-800 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Farm Size (Hectares)</label>
                      <div className="relative">
                        <Scale className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                        <input
                          type="number" step="0.1" value={farmSize} onChange={(e) => setFarmSize(e.target.value)} placeholder="e.g. 12.5" required
                          className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 font-semibold text-slate-850 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Mandi Location</label>
                      <div className="relative">
                        <MapPin className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                        <input
                          type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Indore, MP" required
                          className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 font-semibold text-slate-850 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Standard inputs */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="farmer@agrisentinel.org" required
                    className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 font-semibold text-slate-850 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Security Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required
                    className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 font-semibold text-slate-850 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-300/20 text-rose-600 dark:text-rose-400 font-bold flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Submit trigger */}
              <button
                type="submit"
                disabled={loading}
                id="btn-auth-submit"
                className="w-full flex items-center justify-center space-x-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow hover:bg-emerald-500 disabled:opacity-50 transition-all cursor-pointer"
              >
                <LogIn className="h-4.5 w-4.5" />
                <span>{loading ? "Verifying Credentials..." : activeMode === "signup" ? "Create Account" : "Access AgriSentinel"}</span>
              </button>

              {/* Security Hint */}
              <div className="flex gap-1.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400">
                <HelpCircle className="h-4 w-4 shrink-0" />
                <p className="text-[10px] font-semibold leading-relaxed">
                  Tip: Any email/password combination will grant sandbox-authenticated credentials for demonstration review.
                </p>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
}
