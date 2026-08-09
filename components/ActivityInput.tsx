
import React from 'react';
import { WellnessSignals, MoodLevel } from '../types';

interface ActivityInputProps {
  signals: WellnessSignals;
  onChange: (signals: WellnessSignals) => void;
}

const ActivityInput: React.FC<ActivityInputProps> = ({ signals, onChange }) => {
  const updateSignal = (key: keyof WellnessSignals, value: any) => {
    onChange({ ...signals, [key]: value });
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-8">
      <div>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Daily Check-in</h3>
        
        <div className="space-y-6">
          {/* Mood Selector */}
          <div>
            <label className="text-sm font-medium text-slate-600 block mb-3">Current Mood</label>
            <div className="flex justify-between items-center bg-slate-50 p-2 rounded-2xl">
              {Object.values(MoodLevel).map((mood) => (
                <button
                  key={mood}
                  onClick={() => updateSignal('moodLevel', mood)}
                  className={`w-12 h-12 flex items-center justify-center text-2xl rounded-xl transition-all ${
                    signals.moodLevel === mood ? 'bg-white shadow-md scale-110' : 'hover:bg-slate-100 opacity-60'
                  }`}
                >
                  {mood}
                </button>
              ))}
            </div>
          </div>

          {/* Sleep Hours */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-slate-600">Sleep Duration</label>
              <span className="text-xs font-bold text-slate-400">{signals.sleepHours}h</span>
            </div>
            <input
              type="range"
              min="0"
              max="12"
              step="0.5"
              value={signals.sleepHours}
              onChange={(e) => updateSignal('sleepHours', parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-slate-800"
            />
          </div>

          {/* Meeting Density */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-slate-600">Meeting Density</label>
              <span className="text-xs font-bold text-slate-400">{signals.meetingDensity}/10</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="1"
              value={signals.meetingDensity}
              onChange={(e) => updateSignal('meetingDensity', parseInt(e.target.value))}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-slate-800"
            />
          </div>

          {/* Activity Intensity */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-slate-600">Activity Intensity</label>
              <span className="text-xs font-bold text-slate-400">{signals.activityIntensity}/10</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="1"
              value={signals.activityIntensity}
              onChange={(e) => updateSignal('activityIntensity', parseInt(e.target.value))}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-slate-800"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityInput;
