
import { User } from '../types';

export interface BMIData {
  bmi: number;
  category: string;
  targetWeight: number;
  statusColor: string;
}

export function calculateBMI(user: User): BMIData {
  const heightInMeters = user.height / 100;
  const bmi = user.weight / (heightInMeters * heightInMeters);
  
  // Healthy BMI range is roughly 18.5 to 24.9
  // Target weight calculation (using a middle-ground BMI of 22)
  const targetWeight = 22 * (heightInMeters * heightInMeters);

  let category = '';
  let statusColor = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    statusColor = 'text-blue-500';
  } else if (bmi < 25) {
    category = 'Normal Weight';
    statusColor = 'text-emerald-500';
  } else if (bmi < 30) {
    category = 'Overweight';
    statusColor = 'text-orange-500';
  } else {
    category = 'Obese';
    statusColor = 'text-rose-500';
  }

  return {
    bmi: parseFloat(bmi.toFixed(1)),
    category,
    targetWeight: Math.round(targetWeight),
    statusColor
  };
}
