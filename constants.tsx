
import React from 'react';

export const STRESS_LEVEL_COLORS: Record<string, string> = {
  'Low': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  'Medium': 'bg-blue-100 text-blue-700 border-blue-200',
  'High': 'bg-orange-100 text-orange-700 border-orange-200',
  'Recovery Needed': 'bg-rose-100 text-rose-700 border-rose-200',
};

export const STRESS_LEVEL_INDICATOR_COLORS: Record<string, string> = {
  'Low': '#10b981',
  'Medium': '#3b82f6',
  'High': '#f97316',
  'Recovery Needed': '#e11d48',
};

export const APP_DISCLAIMER = "MindFlow AI is a proactive wellness companion, not a medical device or a therapist. If you are experiencing a mental health crisis, please contact professional emergency services.";
