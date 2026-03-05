// Quick start presets

import { BreathingPattern, patterns } from './patterns';

export interface Preset {
  name: string;
  pattern: string;
  description: string;
  cycles?: number;
}

export const presets: Record<string, Preset> = {
  stress: {
    name: 'Stress Relief',
    pattern: '4-7-8',
    description: 'Deep relaxation to melt away stress',
    cycles: 4,
  },
  focus: {
    name: 'Focus Mode',
    pattern: 'box',
    description: 'Clear your mind for deep work',
    cycles: 4,
  },
  sleep: {
    name: 'Sleep Prep',
    pattern: 'sleep',
    description: 'Wind down for better rest',
    cycles: 6,
  },
  energy: {
    name: 'Energy Boost',
    pattern: 'energize',
    description: 'Quick refresh for tired moments',
    cycles: 15,
  },
  calm: {
    name: 'Quick Calm',
    pattern: 'calm',
    description: 'Simple breathing for instant calm',
    cycles: 6,
  },
};

export function getPreset(key: string): Preset | undefined {
  return presets[key.toLowerCase()];
}

export function getPresetPattern(key: string): { preset: Preset; pattern: BreathingPattern } | undefined {
  const preset = getPreset(key);
  if (!preset) return undefined;
  
  const pattern = patterns[preset.pattern];
  if (!pattern) return undefined;
  
  return { preset, pattern };
}

export function listPresets(): Preset[] {
  return Object.values(presets);
}
