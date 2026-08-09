
export enum MoodLevel {
  EXTREME_STRESS = '😫',
  STRESSED = '😟',
  NEUTRAL = '😐',
  CALM = '😌',
  ENERGIZED = '🤩'
}

export type StressLevel = 'Low' | 'Medium' | 'High' | 'Recovery Needed';

export interface User {
  name: string;
  phoneNumber: string;
  age: number;
  height: number; // in cm
  weight: number; // in kg
}

export interface WellnessSignals {
  moodLevel: MoodLevel;
  sleepHours: number;
  meetingDensity: number; // 0-10
  activityIntensity: number; // 0-10
}

export interface WellnessReport {
  timestamp: string;
  score: number;
  level: StressLevel;
  explanation: string;
  focusReadiness: number; // 0-100
}

export interface HistoricalData {
  date: string;
  score: number;
  energy: number;
  burnoutRisk: number; // 0-100 percentage
}
