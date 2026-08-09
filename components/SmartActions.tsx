
import React from 'react';
import { motion } from 'framer-motion';
import { StressLevel } from '../types';

interface Action {
  id: string;
  title: string;
  duration: string;
  category: 'Physical' | 'Mental' | 'Workspace';
  icon: string;
}

const ACTIONS_MAP: Record<StressLevel, Action[]> = {
  'Low': [
    { id: '1', title: 'Deep Work Sprint', duration: '90m', category: 'Mental', icon: '⚡' },
    { id: '2', title: 'Hydration Goal', duration: '1m', category: 'Physical', icon: '💧' },
  ],
  'Medium': [
    { id: '3', title: 'Shoulder Release', duration: '2m', category: 'Physical', icon: '🧘' },
    { id: '4', title: 'Inbox Zero (Batch)', duration: '15m', category: 'Mental', icon: '📩' },
  ],
  'High': [
    { id: '5', title: 'Cold Water Reset', duration: '1m', category: 'Physical', icon: '❄️' },
    { id: '6', title: 'Step Away', duration: '5m', category: 'Workspace', icon: '🚶' },
  ],
  'Recovery Needed': [
    { id: '7', title: 'Digital Sabbatical', duration: '60m', category: 'Mental', icon: '📵' },
    { id: '8', title: 'Grounding Exercise', duration: '3m', category: 'Mental', icon: '🌱' },
  ],
};

const SmartActions: React.FC<{ level: StressLevel }> = ({ level }) => {
  const actions = ACTIONS_MAP[level];

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-slate-800">Dynamic Actions</h3>
        <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded font-bold uppercase">Optimized</span>
      </div>
      
      <div className="space-y-3">
        {actions.map((action, idx) => (
          <motion.div
            key={action.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-blue-200 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                {action.icon}
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">{action.title}</h4>
                <div className="flex items-center gap-2 mt-0.5">
                   <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-tighter">{action.category}</span>
                   <span className="w-1 h-1 rounded-full bg-slate-200"></span>
                   <span className="text-[10px] font-bold text-blue-500">{action.duration}</span>
                </div>
              </div>
            </div>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><path d="m9 18 6-6-6-6"/></svg>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SmartActions;
