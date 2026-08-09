
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type BreathMode = {
  name: string;
  inhale: number;
  hold: number;
  exhale: number;
  holdEmpty: number;
  description: string;
};

const BREATH_MODES: BreathMode[] = [
  { name: 'Box Breath', inhale: 4, hold: 4, exhale: 4, holdEmpty: 4, description: 'Resets the nervous system for balanced focus.' },
  { name: '4-7-8 Relax', inhale: 4, hold: 7, exhale: 8, holdEmpty: 0, description: 'A natural tranquilizer for the nervous system.' },
  { name: 'Zen Focus', inhale: 6, hold: 0, exhale: 6, holdEmpty: 0, description: 'Deep, steady rhythm to sharpen mental clarity.' },
];

const BreathworkSuite: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [modeIdx, setModeIdx] = useState(0);
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Pause'>('Inhale');
  const [timer, setTimer] = useState(0);

  const currentMode = BREATH_MODES[modeIdx];
  const totalCycle = currentMode.inhale + currentMode.hold + currentMode.exhale + currentMode.holdEmpty;

  useEffect(() => {
    let interval: any;
    if (isActive) {
      interval = setInterval(() => {
        setTimer(t => {
          const next = (t + 1) % totalCycle;
          
          if (next < currentMode.inhale) setPhase('Inhale');
          else if (next < currentMode.inhale + currentMode.hold) setPhase('Hold');
          else if (next < currentMode.inhale + currentMode.hold + currentMode.exhale) setPhase('Exhale');
          else setPhase('Pause');
          
          return next;
        });
      }, 1000);
    } else {
      setTimer(0);
      setPhase('Inhale');
    }
    return () => clearInterval(interval);
  }, [isActive, totalCycle, currentMode]);

  const progress = (timer / totalCycle) * 100;

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-slate-800">Breathwork Suite</h3>
        <select 
          value={modeIdx} 
          onChange={(e) => { setModeIdx(Number(e.target.value)); setIsActive(false); }}
          className="text-xs font-bold bg-slate-50 border-none rounded-lg px-2 py-1 outline-none text-slate-500 hover:text-slate-900 transition-colors"
        >
          {BREATH_MODES.map((m, i) => <option key={i} value={i}>{m.name}</option>)}
        </select>
      </div>

      <p className="text-xs text-slate-400 mb-8 text-center px-4 leading-relaxed h-8">
        {currentMode.description}
      </p>
      
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Outer Glow */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: phase === 'Inhale' ? 1.6 : phase === 'Exhale' ? 0.8 : 1.6,
                opacity: phase === 'Exhale' ? 0.1 : 0.4
              }}
              transition={{ duration: phase === 'Inhale' ? currentMode.inhale : currentMode.exhale, ease: "easeInOut" }}
              className="absolute inset-0 bg-blue-500 rounded-full blur-3xl"
            />
          )}
        </AnimatePresence>
        
        {/* Visual Guide */}
        <motion.div
          animate={{ 
            scale: isActive ? (phase === 'Inhale' ? 1.4 : phase === 'Exhale' ? 0.9 : 1.4) : 1
          }}
          transition={{ 
            duration: phase === 'Inhale' ? currentMode.inhale : phase === 'Exhale' ? currentMode.exhale : 0.5, 
            ease: "easeInOut" 
          }}
          className="w-28 h-28 rounded-full border-[6px] border-slate-100 flex flex-col items-center justify-center z-10 bg-white shadow-xl relative"
        >
          <div className="absolute inset-[-6px] rounded-full border-[6px] border-blue-500 border-t-transparent animate-spin-slow opacity-20"></div>
          <span className="text-blue-600 font-bold text-[10px] uppercase tracking-widest mb-1">
            {isActive ? phase : 'READY'}
          </span>
          {isActive && (
            <span className="text-2xl font-mono font-bold text-slate-900 leading-none">
              {timer % 10}
            </span>
          )}
        </motion.div>
      </div>

      <button
        onClick={() => setIsActive(!isActive)}
        className={`mt-10 w-full py-4 rounded-2xl font-bold transition-all transform active:scale-[0.98] ${
          isActive 
            ? 'bg-slate-100 text-slate-500' 
            : 'bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700'
        }`}
      >
        {isActive ? 'Stop Session' : 'Start Flow'}
      </button>
    </div>
  );
};

export default BreathworkSuite;
