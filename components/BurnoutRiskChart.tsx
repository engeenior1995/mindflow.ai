
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { HistoricalData } from '../types';

interface BurnoutRiskChartProps {
  data: HistoricalData[];
}

const BurnoutRiskChart: React.FC<BurnoutRiskChartProps> = ({ data }) => {
  const getBarColor = (risk: number) => {
    if (risk > 70) return '#e11d48'; // rose-600
    if (risk > 40) return '#f97316'; // orange-500
    return '#facc15'; // yellow-400
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 h-80">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Burnout Risk Trend</h3>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-tight">Predictive high-load analysis</p>
        </div>
        <div className="px-3 py-1 bg-rose-50 rounded-full">
          <span className="text-[10px] font-bold text-rose-600 uppercase">Attention Required</span>
        </div>
      </div>
      
      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 10 }} 
              dy={10}
            />
            <YAxis 
              hide 
              domain={[0, 100]}
            />
            <Tooltip 
              cursor={{ fill: '#f8fafc' }}
              contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              formatter={(value: number) => [`${value}%`, 'Burnout Risk']}
            />
            <Bar 
              dataKey="burnoutRisk" 
              radius={[6, 6, 0, 0]}
              barSize={32}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.burnoutRisk)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-2 flex justify-between items-center">
        <span className="text-[10px] text-slate-400 font-semibold uppercase italic">Algorithm V2.4 Active</span>
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
          <div className="w-2 h-2 rounded-full bg-orange-500"></div>
          <div className="w-2 h-2 rounded-full bg-rose-600"></div>
        </div>
      </div>
    </div>
  );
};

export default BurnoutRiskChart;
