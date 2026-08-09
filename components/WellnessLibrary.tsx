
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Method = {
  id: string;
  title: string;
  icon: string;
  steps: string[];
  duration: string;
  color: string;
};

const METHODS: Method[] = [
  {
    id: 'grounding',
    title: '5-4-3-2-1 Grounding',
    icon: '🌍',
    duration: '3 min',
    color: 'bg-emerald-500',
    steps: [
      'Acknowledge 5 things you see around you.',
      'Acknowledge 4 things you can touch.',
      'Acknowledge 3 things you hear.',
      'Acknowledge 2 things you can smell.',
      'Acknowledge 1 thing you can taste.'
    ]
  },
  {
    id: 'pmr',
    title: 'Muscle Release',
    icon: '💪',
    duration: '5 min',
    color: 'bg-indigo-500',
    steps: [
      'Tense your toes for 5 seconds, then release.',
      'Tense your calves, then let them go limp.',
      'Squeeze your hands into fists, then open.',
      'Shrug your shoulders to your ears, then drop.',
      'Notice the heavy, relaxed feeling in your body.'
    ]
  },
  {
    id: 'journal',
    title: 'Quick Journaling',
    icon: '✍️',
    duration: '2 min',
    color: 'bg-amber-500',
    steps: [
      'What is one thing you are proud of today?',
      'What is one thing you want to let go of?',
      'What is your primary intention for the next hour?',
    ]
  }
];

const WellnessLibrary: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const selectedMethod = METHODS.find(m => m.id === selectedId);

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Wellness Library</h3>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Micro-Therapy Techniques</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {METHODS.map((m) => (
          <button
            key={m.id}
            onClick={() => { setSelectedId(m.id); setActiveStep(0); }}
            className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
              selectedId === m.id ? 'bg-slate-900 border-slate-900' : 'bg-slate-50 border-slate-100 hover:border-blue-200'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow-sm ${selectedId === m.id ? 'bg-white/10' : 'bg-white'}`}>
                {m.icon}
              </div>
              <div className="text-left">
                <h4 className={`text-sm font-bold ${selectedId === m.id ? 'text-white' : 'text-slate-800'}`}>{m.title}</h4>
                <span className={`text-[10px] font-bold uppercase tracking-tighter ${selectedId === m.id ? 'text-slate-400' : 'text-blue-500'}`}>{m.duration}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selectedMethod && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-6 p-5 bg-slate-900 rounded-2xl text-white relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-20 rounded-full ${selectedMethod.color}`} />
            
            <div className="relative z-10">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Step {activeStep + 1} of {selectedMethod.steps.length}</span>
                <button onClick={() => setSelectedId(null)} className="text-slate-500 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
              </div>

              <motion.p 
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-base font-medium mb-6 leading-relaxed"
              >
                {selectedMethod.steps[activeStep]}
              </motion.p>

              <div className="flex gap-2">
                <button
                  disabled={activeStep === 0}
                  onClick={() => setActiveStep(prev => prev - 1)}
                  className="flex-1 py-3 bg-white/10 rounded-xl text-xs font-bold disabled:opacity-30 hover:bg-white/20 transition-all"
                >
                  Previous
                </button>
                <button
                  onClick={() => {
                    if (activeStep < selectedMethod.steps.length - 1) setActiveStep(prev => prev + 1);
                    else setSelectedId(null);
                  }}
                  className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${selectedMethod.color} text-white hover:brightness-110`}
                >
                  {activeStep < selectedMethod.steps.length - 1 ? 'Next Step' : 'Done'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WellnessLibrary;
