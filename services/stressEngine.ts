
import { WellnessSignals, StressLevel, MoodLevel } from '../types';

/**
 * Deterministic stress score formula:
 * stress_score = (meeting_density * 0.3) + (sleep_debt * 0.4) + (activity_intensity * 0.3)
 */
export function calculateStressScore(signals: WellnessSignals): { score: number; level: StressLevel; focusReadiness: number } {
  const { sleepHours, meetingDensity, activityIntensity, moodLevel } = signals;
  
  // Calculate sleep debt (assuming 8h is standard)
  const sleepDebt = Math.max(0, 8 - sleepHours);
  
  // Normalize debt to a 0-10 scale (8 hours debt is max)
  const normalizedDebt = (sleepDebt / 8) * 10;
  
  const score = (meetingDensity * 0.3) + (normalizedDebt * 0.4) + (activityIntensity * 0.3);
  
  let level: StressLevel = 'Low';
  if (score > 8) level = 'Recovery Needed';
  else if (score > 6) level = 'High';
  else if (score > 3) level = 'Medium';

  // Calculate focus readiness
  // High stress reduces focus, better mood increases it
  const moodBonus: Record<MoodLevel, number> = {
    [MoodLevel.ENERGIZED]: 20,
    [MoodLevel.CALM]: 15,
    [MoodLevel.NEUTRAL]: 5,
    [MoodLevel.STRESSED]: -10,
    [MoodLevel.EXTREME_STRESS]: -30,
  };

  const baseFocus = 100 - (score * 8);
  const focusReadiness = Math.min(100, Math.max(0, baseFocus + moodBonus[moodLevel]));
  
  return { 
    score: parseFloat(score.toFixed(1)), 
    level,
    focusReadiness: Math.round(focusReadiness)
  };
}
