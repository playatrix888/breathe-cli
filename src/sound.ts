// Sound cues using system beeps

export interface SoundOptions {
  enabled: boolean;
}

// System beep using process.stdout
export function playBeep(frequency: number = 750, duration: number = 100): void {
  // Simple system beep - works on most terminals
  process.stdout.write('\x07');
}

// Different sound cues for different phases
export function playInhaleCue(): void {
  playBeep(800, 150);
}

export function playExhaleCue(): void {
  playBeep(600, 200);
}

export function playHoldCue(): void {
  playBeep(700, 100);
}

export function playPhaseCue(phase: string): void {
  switch (phase) {
    case 'inhale':
      playInhaleCue();
      break;
    case 'exhale':
      playExhaleCue();
      break;
    case 'hold':
    case 'holdAfterExhale':
      playHoldCue();
      break;
  }
}

export function playCompleteCue(): void {
  // Triple beep for completion
  playBeep(800, 100);
  setTimeout(() => playBeep(800, 100), 150);
  setTimeout(() => playBeep(1000, 200), 300);
}
