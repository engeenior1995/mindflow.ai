
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MicroReset: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isActive) {
      interval = setInterval(() => {
        setTimer(t => {
          const next = (t + 1) % 12;
          if (next < 4) setPhase('inhale');
          else if (next < 8) setPhase('hold');
          else setPhase('exhale');
          return next;
        });
      }, 1000);
    } else {
      setTimer(0);
      setPhase('inhale');
    }
    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center">
      <h3 className="text-lg font-semibold text-slate-800 mb-2">Box Breathing</h3>
      <p className="text-sm text-slate-500 mb-8 text-center px-4">Calm your nervous system with a 1-minute reset.</p>
      
      <div className="relative w-40 h-40 flex items-center justify-center">
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: phase === 'inhale' ? 1.5 : phase === 'hold' ? 1.5 : 0.8,
                opacity: phase === 'exhale' ? 0.3 : 0.6
              }}
              transition={{ duration: 4, ease: "easeInOut" }}
              className="absolute inset-0 bg-blue-400 rounded-full blur-2xl"
            />
          )}
        </AnimatePresence>
        
        <motion.div
          animate={{ 
            scale: isActive ? (phase === 'inhale' ? 1.3 : phase === 'hold' ? 1.3 : 0.9) : 1
          }}
          transition={{ duration: 4, ease: "easeInOut" }}
          className="w-24 h-24 rounded-full border-4 border-blue-500 flex items-center justify-center z-10 bg-white"
        >
          <span className="text-blue-600 font-bold text-lg uppercase tracking-widest">
            {isActive ? phase : 'READY'}
          </span>
        </motion.div>
      </div>

      <button
        onClick={() => setIsActive(!isActive)}
        className={`mt-10 px-8 py-3 rounded-full font-semibold transition-all shadow-lg ${
          isActive 
            ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' 
            : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200'
        }`}
      >
        {isActive ? 'Stop Session' : 'Start Micro-Reset'}
      </button>
    </div>
  );
};

export default MicroReset;
