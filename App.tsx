
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WellnessSignals, MoodLevel, HistoricalData, StressLevel, User } from './types';
import { calculateStressScore } from './services/stressEngine';
import { getWellnessInsight } from './services/geminiService';
import { APP_DISCLAIMER } from './constants';
import ActivityInput from './components/ActivityInput';
import StressIndicator from './components/StressIndicator';
import InsightCard from './components/InsightCard';
import BreathworkSuite from './components/BreathworkSuite';
import TrendsChart from './components/TrendsChart';
import BurnoutRiskChart from './components/BurnoutRiskChart';
import FocusSession from './components/FocusSession';
import SmartActions from './components/SmartActions';
import ProfileCard from './components/ProfileCard';
import Auth from './components/Auth';
import WellnessChatbot from './components/WellnessChatbot';
import WellnessLibrary from './components/WellnessLibrary';

// Updated mock historical data with burnout risk
const INITIAL_HISTORY: HistoricalData[] = [
  { date: 'Mon', score: 2.1, energy: 7.5, burnoutRisk: 15 },
  { date: 'Tue', score: 3.5, energy: 6.8, burnoutRisk: 28 },
  { date: 'Wed', score: 6.2, energy: 4.2, burnoutRisk: 65 },
  { date: 'Thu', score: 4.1, energy: 5.9, burnoutRisk: 42 },
  { date: 'Fri', score: 5.5, energy: 5.1, burnoutRisk: 58 },
  { date: 'Sat', score: 2.8, energy: 8.2, burnoutRisk: 22 },
  { date: 'Sun', score: 1.5, energy: 9.0, burnoutRisk: 12 },
];

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [signals, setSignals] = useState<WellnessSignals>({
    moodLevel: MoodLevel.NEUTRAL,
    sleepHours: 7.5,
    meetingDensity: 4,
    activityIntensity: 3,
  });

  const [scoreData, setScoreData] = useState<{ score: number; level: StressLevel; focusReadiness: number }>({ 
    score: 0, 
    level: 'Low',
    focusReadiness: 0 
  });
  const [insight, setInsight] = useState<string>("");
  const [isInsightLoading, setIsInsightLoading] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(true);

  // Analyze stress whenever signals change
  useEffect(() => {
    const analysis = calculateStressScore(signals);
    setScoreData(analysis);
  }, [signals]);

  // Handle AI Insight generation
  const handleGenerateInsight = useCallback(async () => {
    if (!currentUser) return;
    setIsInsightLoading(true);
    try {
      const result = await getWellnessInsight(scoreData.level, scoreData.score, signals);
      setInsight(result);
    } finally {
      setIsInsightLoading(false);
    }
  }, [scoreData.level, scoreData.score, signals, currentUser]);

  // Initial trigger
  useEffect(() => {
    if (currentUser) {
      handleGenerateInsight();
    }
  }, [currentUser, handleGenerateInsight]);

  if (!currentUser) {
    return <Auth onLogin={setCurrentUser} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 selection:bg-blue-100">
      <div className="max-w-7xl mx-auto px-4 pt-12">
        
        {/* Header Section */}
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center">
                <div className="w-4 h-1 bg-white rounded-full"></div>
              </div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">MindFlow AI</h1>
            </div>
            <h2 className="text-4xl font-extrabold text-slate-800 font-display">
              Good Morning, <span className="text-slate-400">{currentUser.name.split(' ')[0]}</span>.
            </h2>
            <p className="text-slate-500 mt-2 font-medium">System status: <span className="text-emerald-500 font-bold">Optimizing Performance</span></p>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setCurrentUser(null)}
              className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase"
            >
              Sign Out
            </button>
            <div className="bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
               <div className="flex -space-x-2">
                 {[1,2,3].map(i => (
                   <img key={i} src={`https://picsum.photos/seed/${i + 10}/40/40`} className="w-8 h-8 rounded-full border-2 border-white" alt="Team" />
                 ))}
               </div>
               <div className="text-xs font-semibold text-slate-500 tracking-tight">Focus sharing active</div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Dashboard Main View */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <StressIndicator score={scoreData.score} level={scoreData.level} />
              <ProfileCard user={currentUser} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <FocusSession readiness={scoreData.focusReadiness} />
               <InsightCard insight={insight} loading={isInsightLoading} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <TrendsChart data={INITIAL_HISTORY} />
              <BurnoutRiskChart data={INITIAL_HISTORY} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <BreathworkSuite />
               <WellnessLibrary />
            </div>
          </div>

          {/* Sidebar Controls */}
          <div className="lg:col-span-4 space-y-8 sticky top-8">
            <SmartActions level={scoreData.level} />
            <ActivityInput signals={signals} onChange={setSignals} />
            
            <div className="bg-slate-900 text-white p-8 rounded-3xl border border-slate-800 shadow-xl shadow-slate-200">
               <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg">System Health</h3>
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
               </div>
               <div className="space-y-6">
                 <div>
                    <div className="flex justify-between text-xs font-bold text-slate-400 uppercase mb-2">
                       <span>Neural Engagement</span>
                       <span>84%</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                       <motion.div initial={{ width: 0 }} animate={{ width: '84%' }} className="h-full bg-blue-500" />
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between text-xs font-bold text-slate-400 uppercase mb-2">
                       <span>Cortisol Variance</span>
                       <span>Stable</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                       <motion.div initial={{ width: 0 }} animate={{ width: '22%' }} className="h-full bg-emerald-400" />
                    </div>
                 </div>
               </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
               <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Ambient Intelligence</h4>
               <ul className="space-y-4">
                 <li className="flex items-start gap-3">
                   <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5"></div>
                   <p className="text-sm text-slate-600">Optimal meeting density peak detected. Plan deep work for morning hours.</p>
                 </li>
                 <li className="flex items-start gap-3">
                   <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5"></div>
                   <p className="text-sm text-slate-600">Sleep alignment: Target <span className="font-bold">8.5h</span> tonight for peak cognitive recovery.</p>
                 </li>
               </ul>
            </div>
          </div>
        </div>

        {/* Footer Credit Section */}
        <footer className="mt-20 py-12 border-t border-slate-200 text-center space-y-4">
          <div className="flex justify-center items-center gap-6 mb-4 grayscale opacity-50">
             <span className="font-bold text-lg">MindFlow</span>
             <span className="font-bold text-lg">DeepFocus</span>
             <span className="font-bold text-lg">BioStream</span>
          </div>
          <div className="space-y-1">
            <p className="text-slate-500 text-sm font-medium">
              Architected & Developed by <span className="text-slate-900 font-bold">Muhammad Zarq Ali</span>
            </p>
            <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">Quantum Wellness Engineering &bull; 2026</p>
          </div>
          <div className="pt-4 flex flex-col items-center gap-4">
            <a 
              href="https://www.linkedin.com/in/engeenior" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 bg-slate-900 hover:bg-black text-white rounded-full text-xs font-bold transition-all shadow-lg shadow-slate-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              Follow Engineering Updates
            </a>
            <div className="text-[10px] text-slate-300 max-w-2xl mx-auto px-10">
               {APP_DISCLAIMER}
            </div>
          </div>
        </footer>
      </div>

      <WellnessChatbot />

      {/* Floating Action Hint */}
      <AnimatePresence>
        {showDisclaimer && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-lg"
          >
            <div className="bg-slate-900/95 backdrop-blur-xl text-slate-300 p-5 rounded-3xl shadow-2xl border border-slate-800 text-xs leading-relaxed flex items-center gap-5">
              <div className="bg-blue-500 w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
              </div>
              <p className="flex-1 font-medium italic opacity-80">"Attention is the rarest and purest form of generosity."</p>
              <button 
                onClick={() => setShowDisclaimer(false)}
                className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Dynamic Nav Rail */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 px-8 h-16 bg-white/90 backdrop-blur-xl border border-slate-200 shadow-2xl rounded-full flex items-center gap-10 z-50">
        <button className="text-slate-900 p-2 hover:bg-slate-50 rounded-full transition-colors"><HomeIcon /></button>
        <button className="text-slate-400 p-2 hover:bg-slate-50 rounded-full transition-colors"><PulseIcon /></button>
        <div className="w-10 h-10 bg-slate-900 text-white rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform">
           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        </div>
        <button className="text-slate-400 p-2 hover:bg-slate-50 rounded-full transition-colors"><UserIcon /></button>
        <button className="text-slate-400 p-2 hover:bg-slate-50 rounded-full transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
      </nav>
    </div>
  );
};

// Simple icon components
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
const PulseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12h3.22l1.89-6.3a.5.5 0 0 1 .95-.03l3.3 10.67 1.86-5.04a.5.5 0 0 1 .94 0L17.5 16h3.5"/></svg>;
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;

export default App;
