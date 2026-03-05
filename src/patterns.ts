// Breathing pattern definitions

export interface BreathingPhase {
  name: 'inhale' | 'hold' | 'exhale' | 'holdAfterExhale';
  duration: number; // in seconds
}

export interface BreathingPattern {
  name: string;
  description: string;
  phases: BreathingPhase[];
  cycles: number; // recommended number of cycles
  category: 'stress' | 'focus' | 'sleep' | 'energy';
}

export const patterns: Record<string, BreathingPattern> = {
  box: {
    name: 'Box Breathing',
    description: '4-4-4-4 pattern used by Navy SEALs for calm under pressure',
    phases: [
      { name: 'inhale', duration: 4 },
      { name: 'hold', duration: 4 },
      { name: 'exhale', duration: 4 },
      { name: 'holdAfterExhale', duration: 4 },
    ],
    cycles: 4,
    category: 'focus',
  },
  
  '4-7-8': {
    name: '4-7-8 Relaxation',
    description: 'Developed by Dr. Andrew Weil for deep relaxation and sleep',
    phases: [
      { name: 'inhale', duration: 4 },
      { name: 'hold', duration: 7 },
      { name: 'exhale', duration: 8 },
    ],
    cycles: 4,
    category: 'sleep',
  },
  
  'wim-hof': {
    name: 'Wim Hof Method',
    description: 'Energizing breathwork for vitality and focus',
    phases: [
      { name: 'inhale', duration: 1 },
      { name: 'exhale', duration: 1 },
    ],
    cycles: 30,
    category: 'energy',
  },
  
  'calm': {
    name: 'Calm Breathing',
    description: 'Simple 4-6 pattern for instant stress relief',
    phases: [
      { name: 'inhale', duration: 4 },
      { name: 'exhale', duration: 6 },
    ],
    cycles: 6,
    category: 'stress',
  },
  
  'energize': {
    name: 'Energizing Breath',
    description: 'Quick energy boost for tired moments',
    phases: [
      { name: 'inhale', duration: 2 },
      { name: 'exhale', duration: 2 },
    ],
    cycles: 20,
    category: 'energy',
  },
  
  'sleep': {
    name: 'Sleep Prep',
    description: 'Gentle pattern to prepare for rest',
    phases: [
      { name: 'inhale', duration: 5 },
      { name: 'hold', duration: 5 },
      { name: 'exhale', duration: 7 },
    ],
    cycles: 6,
    category: 'sleep',
  },
};

export function getPatternByKey(key: string): BreathingPattern | undefined {
  return patterns[key.toLowerCase()];
}

export function getPatternsByCategory(category: BreathingPattern['category']): BreathingPattern[] {
  return Object.values(patterns).filter(p => p.category === category);
}
