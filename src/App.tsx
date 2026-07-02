import React, { useState, useEffect } from "react";
import { UserProfile, SavedPrediction, SavedReport, ChatMessage } from "./types";
import { DEFAULT_USER, MOCK_SAVED_PREDICTIONS, MOCK_SAVED_REPORTS } from "./data";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import DashboardPage from "./components/DashboardPage";
import PredictionPage from "./components/PredictionPage";
import AssistantPage from "./components/AssistantPage";
import AnalyticsPage from "./components/AnalyticsPage";
import ProfilePage from "./components/ProfilePage";
import Footer from "./components/Footer";
import LoginModal from "./components/LoginModal";

import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, query, where, getDocs, addDoc, deleteDoc, doc, getDoc, setDoc, getDocFromServer } from "firebase/firestore";
import { auth, db, handleFirestoreError, OperationType } from "./firebase";

export default function App() {
  // Navigation & UI States
  const [activeTab, setActiveTab] = useState<string>("landing");
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("agrisentinel_theme");
    return saved === "dark";
  });
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);

  // Authenticated User State (defaults to mock farmer so dashboard is pre-populated)
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem("agrisentinel_user");
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  // Persistent Predictions Logs
  const [savedPredictions, setSavedPredictions] = useState<SavedPrediction[]>(() => {
    const saved = localStorage.getItem("agrisentinel_predictions");
    return saved ? JSON.parse(saved) : MOCK_SAVED_PREDICTIONS;
  });

  // Persistent Reports Logs
  const [savedReports, setSavedReports] = useState<SavedReport[]>(() => {
    const saved = localStorage.getItem("agrisentinel_reports");
    return saved ? JSON.parse(saved) : MOCK_SAVED_REPORTS;
  });

  // Chatbot History
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem("agrisentinel_chat");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "init-1",
        sender: "bot",
        text: "🌾 **Welcome to AgriBot AI!**\n\nI am your digital agronomist. Ask me anything about crop diseases, NPK balance advice, fertilizer calculations, organic pesticides, or harvest schedules. How can I assist you today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem("agrisentinel_theme", darkMode ? "dark" : "light");
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("agrisentinel_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("agrisentinel_user");
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem("agrisentinel_predictions", JSON.stringify(savedPredictions));
  }, [savedPredictions]);

  useEffect(() => {
    localStorage.setItem("agrisentinel_reports", JSON.stringify(savedReports));
  }, [savedReports]);

  useEffect(() => {
    localStorage.setItem("agrisentinel_chat", JSON.stringify(chatHistory));
  }, [chatHistory]);

  // Firebase Auth and Firestore Data Synchronization
  useEffect(() => {
    // Validate connection to Firestore initially
    const testConnection = async () => {
      try {
        await getDocFromServer(doc(db, "test", "connection"));
      } catch (error) {
        if (error instanceof Error && error.message.includes("the client is offline")) {
          console.error("Please check your Firebase configuration.");
        }
      }
    };
    testConnection();

    // Attach Auth state listener
    const unsubscribeAuth = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        // User logged in - Fetch their profile from Firestore
        try {
          const userDocRef = doc(db, "users", fbUser.uid);
          const userDoc = await getDoc(userDocRef);
          
          if (userDoc.exists()) {
            setUser(userDoc.data() as UserProfile);
          } else {
            // Seed a clean initial profile if not present in Firestore
            const initialProfile: UserProfile = {
              name: fbUser.displayName || "Farmer Profile",
              email: fbUser.email || "",
              role: "farmer",
              farmSize: "1.0",
              location: "India",
              joinedDate: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
            };
            await setDoc(userDocRef, initialProfile);
            setUser(initialProfile);
          }
        } catch (err) {
          console.error("Error fetching user profile: ", err);
        }

        // Fetch their saved predictions from Firestore
        try {
          const qPreds = query(collection(db, "predictions"), where("userId", "==", fbUser.uid));
          const snapPreds = await getDocs(qPreds);
          const loadedPreds: SavedPrediction[] = [];
          snapPreds.forEach((doc) => {
            const data = doc.data();
            loadedPreds.push({
              id: doc.id,
              timestamp: data.timestamp,
              input: data.input,
              result: data.result
            } as SavedPrediction);
          });
          setSavedPredictions(loadedPreds);

          // Fetch their saved reports from Firestore
          const qReps = query(collection(db, "reports"), where("userId", "==", fbUser.uid));
          const snapReps = await getDocs(qReps);
          const loadedReps: SavedReport[] = [];
          snapReps.forEach((doc) => {
            const data = doc.data();
            loadedReps.push({
              id: doc.id,
              title: data.title,
              date: data.date,
              crop: data.crop,
              yield: data.yield,
              location: data.location,
              soilType: data.soilType
            } as SavedReport);
          });
          setSavedReports(loadedReps);
        } catch (err) {
          console.error("Error loading user predictions/reports: ", err);
        }

      } else {
        // No authenticated Firebase user - revert to local cache or default mock data
        const savedUser = localStorage.getItem("agrisentinel_user");
        setUser(savedUser ? JSON.parse(savedUser) : null);

        const savedPreds = localStorage.getItem("agrisentinel_predictions");
        setSavedPredictions(savedPreds ? JSON.parse(savedPreds) : MOCK_SAVED_PREDICTIONS);

        const savedReps = localStorage.getItem("agrisentinel_reports");
        setSavedReports(savedReps ? JSON.parse(savedReps) : MOCK_SAVED_REPORTS);
      }
    });

    return () => {
      unsubscribeAuth();
    };
  }, []);

  // Handlers
  const handleSavePrediction = async (input: any, result: any) => {
    const fbUser = auth.currentUser;
    if (fbUser) {
      try {
        const newPrediction = {
          userId: fbUser.uid,
          timestamp: new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
          }) + " " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          input,
          result
        };
        const docRef = await addDoc(collection(db, "predictions"), newPrediction);
        const predictionId = docRef.id;

        const newReport = {
          userId: fbUser.uid,
          title: `${input.crop} Diagnostic Predictor`,
          date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
          crop: input.crop,
          yield: `${result.expectedYield} Tons/Ha (Est)`,
          location: `${input.district}, ${input.state.substring(0, 2).toUpperCase()}`,
          soilType: input.soilType
        };
        const repDocRef = await addDoc(collection(db, "reports"), newReport);

        setSavedPredictions(prev => [{ id: predictionId, ...newPrediction }, ...prev]);
        setSavedReports(prev => [{ id: repDocRef.id, ...newReport }, ...prev]);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, "predictions");
      }
    } else {
      const newPrediction: SavedPrediction = {
        id: "pred-" + Date.now(),
        timestamp: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        }) + " " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        input,
        result
      };
      setSavedPredictions(prev => [newPrediction, ...prev]);

      // Automatically append a summary report to laboratory logs as well!
      const newReport: SavedReport = {
        id: "rep-" + Date.now(),
        title: `${input.crop} Diagnostic Predictor`,
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
        crop: input.crop,
        yield: `${result.expectedYield} Tons/Ha (Est)`,
        location: `${input.district}, ${input.state.substring(0, 2).toUpperCase()}`,
        soilType: input.soilType
      };
      setSavedReports(prev => [newReport, ...prev]);
    }
  };

  const handleDeletePrediction = async (id: string) => {
    const fbUser = auth.currentUser;
    if (fbUser) {
      try {
        if (id.startsWith("pred-") || id.startsWith("rep-")) {
          // If it was just a local mock before log-in, remove it locally
          setSavedPredictions(prev => prev.filter(p => p.id !== id));
          return;
        }
        await deleteDoc(doc(db, "predictions", id));
        setSavedPredictions(prev => prev.filter(p => p.id !== id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `predictions/${id}`);
      }
    } else {
      setSavedPredictions(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleAddChatMessage = (msg: ChatMessage) => {
    setChatHistory(prev => [...prev, msg]);
  };

  const handleClearChat = () => {
    onClearChat();
  };

  const onClearChat = () => {
    setChatHistory([
      {
        id: "init-2",
        sender: "bot",
        text: "🌾 **Chat session cleared.** Ready for new agricultural questions!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className={`min-h-screen flex flex-col bg-[#F4F7F5] text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden ${darkMode ? "dark" : ""}`} id="app-root-container">
      {/* Background blur blobs for Frosted Glass aesthetic */}
      <div className="absolute top-[-100px] right-[-100px] w-[600px] h-[600px] bg-emerald-200/20 dark:bg-emerald-950/20 rounded-full blur-[120px] z-0 pointer-events-none"></div>
      <div className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] bg-amber-100/30 dark:bg-amber-900/10 rounded-full blur-[100px] z-0 pointer-events-none"></div>
      <div className="absolute top-[40%] left-[30%] w-[350px] h-[350px] bg-teal-100/15 dark:bg-emerald-950/10 rounded-full blur-[95px] z-0 pointer-events-none"></div>

      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onLogout={async () => {
          try {
            await signOut(auth);
          } catch (err) {
            console.error("Error logging out: ", err);
          }
          setUser(null);
        }}
        onOpenLogin={() => setShowLoginModal(true)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Screen Router */}
      <main className="flex-grow">
        {activeTab === "landing" && (
          <LandingPage
            onGetStarted={() => setActiveTab("predict")}
            onExploreFeatures={() => {
              const el = document.getElementById("features-section");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          />
        )}

        {activeTab === "dashboard" && (
          <DashboardPage
            onNavigateToPredict={() => setActiveTab("predict")}
            onNavigateToChat={() => setActiveTab("assistant")}
            recentPredictions={savedPredictions}
          />
        )}

        {activeTab === "predict" && (
          <PredictionPage
            onSavePrediction={handleSavePrediction}
            savedPredictionsCount={savedPredictions.length}
          />
        )}

        {activeTab === "assistant" && (
          <AssistantPage
            chatHistory={chatHistory}
            onAddMessage={handleAddChatMessage}
            onClearChat={handleClearChat}
          />
        )}

        {activeTab === "analytics" && (
          <AnalyticsPage />
        )}

        {activeTab === "profile" && (
          <ProfilePage
            user={user}
            onUpdateUser={setUser}
            savedPredictions={savedPredictions}
            onDeletePrediction={handleDeletePrediction}
            savedReports={savedReports}
          />
        )}
      </main>

      {/* Visual Footer */}
      <Footer />

      {/* Authentication Dialog */}
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={(profile) => setUser(profile)}
        />
      )}
    </div>
  );
}
