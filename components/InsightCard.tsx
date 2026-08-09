
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

// Simplified lucide-react replacement for direct use
const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
);

interface InsightCardProps {
  insight: string;
  loading: boolean;
}

const InsightCard: React.FC<InsightCardProps> = ({ insight, loading }) => {
  return (
    <div className="bg-slate-900 text-slate-100 p-6 rounded-3xl shadow-xl shadow-slate-200/50 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-20 transition-opacity group-hover:opacity-40">
        <SparklesIcon />
      </div>
      
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
          <SparklesIcon />
        </div>
        <span className="text-sm font-semibold tracking-wide uppercase text-slate-400">AI Wellness Insight</span>
      </div>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            <div className="h-4 w-3/4 bg-slate-800 rounded animate-pulse"></div>
            <div className="h-4 w-full bg-slate-800 rounded animate-pulse"></div>
            <div className="h-4 w-2/3 bg-slate-800 rounded animate-pulse"></div>
          </motion.div>
        ) : (
          <motion.p 
            key="content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-lg font-light leading-relaxed text-slate-300"
          >
            {insight}
          </motion.p>
        )}
      </AnimatePresence>
      
      <div className="mt-6 flex items-center text-xs text-slate-500 gap-1.5 border-t border-slate-800 pt-4">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
        Passive analysis active
      </div>
    </div>
  );
};

export default InsightCard;
