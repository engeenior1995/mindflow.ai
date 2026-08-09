
import React from 'react';
import { User } from '../types';
import { calculateBMI } from '../services/wellnessCalculations';
import { motion } from 'framer-motion';

interface ProfileCardProps {
  user: User;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ user }) => {
  const { bmi, category, targetWeight, statusColor } = calculateBMI(user);

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between h-full">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Biometric Profile</h3>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-tight">Body Composition Analysis</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase block">Current BMI</span>
            <span className={`text-2xl font-bold ${statusColor}`}>{bmi}</span>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-slate-400 uppercase block">Category</span>
            <span className={`text-sm font-bold ${statusColor}`}>{category}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-slate-50 rounded-2xl text-center">
             <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Height</span>
             <span className="text-sm font-bold text-slate-700">{user.height} cm</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-2xl text-center">
             <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Weight</span>
             <span className="text-sm font-bold text-slate-700">{user.weight} kg</span>
          </div>
        </div>

        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 relative overflow-hidden group">
          <div className="absolute right-[-10px] top-[-10px] opacity-10 group-hover:scale-125 transition-transform">
             <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500"><path d="M12 2v20M2 12h20"/></svg>
          </div>
          <span className="text-[10px] font-bold text-emerald-600 uppercase block mb-1">Recommended Target Weight</span>
          <div className="flex items-baseline gap-2">
             <span className="text-2xl font-bold text-emerald-700">{targetWeight} kg</span>
             <span className="text-xs font-medium text-emerald-500">Optimum Range</span>
          </div>
          <p className="text-[10px] text-emerald-600/70 mt-2 font-medium">Based on your age ({user.age}) and height, this weight aligns with peak longevity metrics.</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
