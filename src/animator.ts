// ASCII Animation for breathing visualization

import chalk from 'chalk';
import { BreathingPhase } from './patterns';

const FRAMES_INHALE = [
  `        ${chalk.cyan('○')}        `,
  `       ${chalk.cyan('◯')}        `,
  `      ${chalk.cyan('○')}◯○      `,
  `     ${chalk.cyan('◯')}○○○     `,
  `    ${chalk.cyan('○')}○○○○    `,
  `   ${chalk.cyan('◯')}○○○○○   `,
  `  ${chalk.cyan('○')}○○○○○○  `,
  ` ${chalk.cyan('◯')}○○○○○○○ `,
  `${chalk.cyan('●')}○○○○○○○○`,
];

const FRAMES_EXHALE = [...FRAMES_INHALE].reverse();

const LUNG_FRAMES_INHALE = [
  `
   ╭─────╮
  │ ${chalk.cyan('  ')}   │
  │ ${chalk.cyan('  ')}   │
   ╰─────╯
`,
  `
   ╭───────╮
  │ ${chalk.cyan('    ')}   │
  │ ${chalk.cyan('    ')}   │
   ╰───────╯
`,
  `
   ╭─────────╮
  │ ${chalk.cyan('      ')}   │
  │ ${chalk.cyan('      ')}   │
   ╰─────────╯
`,
  `
   ╭───────────╮
  │ ${chalk.cyan('        ')}   │
  │ ${chalk.cyan('        ')}   │
   ╰───────────╯
`,
  `
   ╭─────────────╮
  │ ${chalk.cyan('         ')}   │
  │ ${chalk.cyan('         ')}   │
   ╰─────────────╯
`,
];

const LUNG_FRAMES_EXHALE = [...LUNG_FRAMES_INHALE].reverse();

export interface AnimationOptions {
  showLungs: boolean;
}

export function clearScreen(): void {
  process.stdout.write('\x1Bc');
}

export function getPhaseText(phase: BreathingPhase, secondsRemaining: number): string {
  const phaseLabels: Record<string, string> = {
    inhale: chalk.cyan.bold('  INHALE  '),
    hold: chalk.yellow.bold('   HOLD   '),
    exhale: chalk.blue.bold('  EXHALE  '),
    holdAfterExhale: chalk.magenta.bold('   HOLD   '),
  };
  
  return phaseLabels[phase.name] || 'UNKNOWN';
}

export function getAnimationFrame(
  phase: BreathingPhase,
  progress: number, // 0 to 1
  options: AnimationOptions = { showLungs: false }
): string {
  if (options.showLungs) {
    const frames = phase.name === 'inhale' ? LUNG_FRAMES_INHALE : 
                   phase.name === 'exhale' ? LUNG_FRAMES_EXHALE : 
                   LUNG_FRAMES_INHALE;
    const frameIndex = Math.min(
      Math.floor(progress * (frames.length - 1)),
      frames.length - 1
    );
    
    if (phase.name === 'hold' || phase.name === 'holdAfterExhale') {
      // For hold, show the full lung
      return LUNG_FRAMES_INHALE[LUNG_FRAMES_INHALE.length - 1];
    }
    
    return frames[frameIndex];
  }
  
  // Circle animation
  const frames = phase.name === 'inhale' ? FRAMES_INHALE : 
                 phase.name === 'exhale' ? FRAMES_EXHALE : 
                 FRAMES_INHALE;
                 
  const frameIndex = Math.min(
    Math.floor(progress * (frames.length - 1)),
    frames.length - 1
  );
  
  if (phase.name === 'hold' || phase.name === 'holdAfterExhale') {
    // For hold, show the full circle
    return frames[frames.length - 1];
  }
  
  return frames[frameIndex];
}

export function createProgressBar(progress: number, width: number = 20): string {
  const filled = Math.floor(progress * width);
  const empty = width - filled;
  return chalk.cyan('━').repeat(filled) + chalk.gray('─').repeat(empty);
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
