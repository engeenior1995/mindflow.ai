
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FocusSession: React.FC<{ readiness: number }> = ({ readiness }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
  const [mode, setMode] = useState<'Deep Work' | 'Light Flow' | 'Rest'>('Deep Work');

  useEffect(() => {
    let timer: any;
    if (isFocused && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0) {
      setIsFocused(false);
    }
    return () => clearInterval(timer);
  }, [isFocused, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const readinessColor = readiness > 70 ? 'text-emerald-500' : readiness > 40 ? 'text-blue-500' : 'text-orange-500';

  return (
    <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
      {/* Background Glow */}
      <div className={`absolute -top-20 -right-20 w-64 h-64 blur-[100px] opacity-20 rounded-full ${isFocused ? 'bg-blue-400 animate-pulse' : 'bg-emerald-400'}`} />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h3 className="text-xl font-bold font-display">Focus Engine</h3>
            <p className="text-slate-400 text-xs mt-1 uppercase tracking-widest">Powered by Biometric Logic</p>
          </div>
          <div className="text-right">
            <div className={`text-2xl font-bold ${readinessColor}`}>{readiness}%</div>
            <div className="text-[10px] text-slate-500 uppercase font-bold">Ready for Flow</div>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center py-4">
          <div className="text-6xl font-mono font-medium tracking-tighter mb-2 tabular-nums">
            {formatTime(timeLeft)}
          </div>
          <div className="text-xs text-slate-500 font-medium mb-8">
            SESSION: {mode.toUpperCase()}
          </div>

          <div className="flex gap-4 mb-8 w-full">
            {['Deep Work', 'Light Flow'].map(m => (
              <button
                key={m}
                onClick={() => setMode(m as any)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${mode === m ? 'bg-white text-slate-900' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => setIsFocused(!isFocused)}
          className={`w-full py-4 rounded-2xl font-bold transition-all transform active:scale-95 shadow-xl ${
            isFocused 
              ? 'bg-rose-500/10 text-rose-500 border border-rose-500/50 hover:bg-rose-500/20' 
              : 'bg-white text-slate-900 hover:shadow-white/20'
          }`}
        >
          {isFocused ? 'Pause Session' : 'Enter Flow State'}
        </button>
      </div>
    </div>
  );
};

export default FocusSession;
