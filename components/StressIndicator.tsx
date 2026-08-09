
import React from 'react';
import { motion } from 'framer-motion';
import { StressLevel } from '../types';
import { STRESS_LEVEL_INDICATOR_COLORS } from '../constants';

interface StressIndicatorProps {
  score: number;
  level: StressLevel;
}

const StressIndicator: React.FC<StressIndicatorProps> = ({ score, level }) => {
  const percentage = (score / 10) * 100;
  const color = STRESS_LEVEL_INDICATOR_COLORS[level];

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="text-sm font-medium text-slate-500 mb-2 uppercase tracking-wider">Current Stress Load</div>
      
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Simple SVG Circular Progress */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="80"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-slate-100"
          />
          <motion.circle
            cx="96"
            cy="96"
            r="80"
            stroke={color}
            strokeWidth="10"
            fill="transparent"
            strokeDasharray="502.6"
            initial={{ strokeDashoffset: 502.6 }}
            animate={{ strokeDashoffset: 502.6 - (502.6 * percentage) / 100 }}
            transition={{ duration: 1, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-slate-800">{score}</span>
          <span className="text-xs text-slate-400 font-medium">OF 10</span>
        </div>
      </div>
      
      <motion.div 
        key={level}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`mt-4 px-4 py-1 rounded-full text-xs font-semibold ${
          level === 'Low' ? 'bg-emerald-50 text-emerald-600' :
          level === 'Medium' ? 'bg-blue-50 text-blue-600' :
          level === 'High' ? 'bg-orange-50 text-orange-600' :
          'bg-rose-50 text-rose-600'
        }`}
      >
        {level.toUpperCase()}
      </motion.div>
    </div>
  );
};

export default StressIndicator;
