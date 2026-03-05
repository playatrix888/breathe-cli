#!/usr/bin/env node

import * as readline from 'readline';
import chalk from 'chalk';
import { Command } from 'commander';
import { BreathingPattern, patterns, getPatternByKey } from './patterns';
import { getPreset, getPresetPattern, listPresets } from './presets';
import { recordSession, getStats, getRecentSessions } from './session';
import {
  clearScreen,
  getPhaseText,
  getAnimationFrame,
  createProgressBar,
  formatTime,
} from './animator';
import { playPhaseCue, playCompleteCue } from './sound';

const program = new Command();

program
  .name('breathe')
  .description('Terminal breathing exercise companion')
  .version('1.0.0');

// Quick start presets
program
  .command('stress')
  .description('Start stress relief breathing (4-7-8 pattern)')
  .option('-s, --silent', 'Disable sound cues')
  .action((options) => runPreset('stress', options.silent));

program
  .command('focus')
  .description('Start focus mode breathing (box breathing)')
  .option('-s, --silent', 'Disable sound cues')
  .action((options) => runPreset('focus', options.silent));

program
  .command('sleep')
  .description('Start sleep prep breathing')
  .option('-s, --silent', 'Disable sound cues')
  .action((options) => runPreset('sleep', options.silent));

program
  .command('energy')
  .description('Start energizing breath')
  .option('-s, --silent', 'Disable sound cues')
  .action((options) => runPreset('energy', options.silent));

program
  .command('calm')
  .description('Start quick calm breathing')
  .option('-s, --silent', 'Disable sound cues')
  .action((options) => runPreset('calm', options.silent));

// Custom pattern command
program
  .command('start [pattern]')
  .description('Start a breathing session with a specific pattern')
  .option('-c, --cycles <number>', 'Number of cycles', parseInt)
  .option('-s, --silent', 'Disable sound cues')
  .option('-l, --lungs', 'Show lung animation instead of circle')
  .action((patternKey, options) => {
    const key = patternKey || 'box';
    const pattern = getPatternByKey(key);
    if (!pattern) {
      console.log(chalk.red(`Unknown pattern: ${key}`));
      console.log(chalk.gray('Use "breathe list" to see available patterns'));
      process.exit(1);
    }
    runBreathingSession(pattern, options.cycles || pattern.cycles, !options.silent, options.lungs);
  });

// List patterns
program
  .command('list')
  .description('List all available breathing patterns')
  .action(() => {
    console.log(chalk.bold.cyan('\n🌬️  Available Breathing Patterns\n'));
    
    Object.entries(patterns).forEach(([key, pattern]) => {
      const categoryEmoji = {
        stress: '😌',
        focus: '🎯',
        sleep: '😴',
        energy: '⚡',
      }[pattern.category] || '🌬️';
      
      console.log(`  ${categoryEmoji}  ${chalk.bold(pattern.name)} ${chalk.gray(`(${key})`)}`);
      console.log(`     ${chalk.gray(pattern.description)}`);
      
      const phases = pattern.phases.map(p => {
        const label = p.name === 'holdAfterExhale' ? 'hold' : p.name;
        return `${label} ${p.duration}s`;
      }).join(' → ');
      console.log(`     ${chalk.cyan(phases)} | ${pattern.cycles} cycles\n`);
    });
    
    console.log(chalk.gray('\nQuick start: breathe stress | breathe focus | breathe sleep'));
  });

// List presets
program
  .command('presets')
  .description('List quick start presets')
  .action(() => {
    console.log(chalk.bold.cyan('\n🚀 Quick Start Presets\n'));
    
    listPresets().forEach(preset => {
      console.log(`  ${chalk.bold(preset.name)} ${chalk.gray(`(breathe ${preset.name.toLowerCase()})`)}`);
      console.log(`     ${preset.description}\n`);
    });
  });

// Stats command
program
  .command('stats')
  .description('Show your breathing session statistics')
  .action(() => {
    const stats = getStats();
    const recent = getRecentSessions(5);
    
    console.log(chalk.bold.cyan('\n📊 Your Breathing Stats\n'));
    console.log(`  🔥 Streak: ${chalk.bold.yellow(stats.streak)} ${stats.streak === 1 ? 'day' : 'days'}`);
    console.log(`  ✅ Total sessions: ${chalk.bold.green(stats.totalSessions)}`);
    console.log(`  ⏱️  Total minutes: ${chalk.bold.blue(stats.totalMinutes)}\n`);
    
    if (recent.length > 0) {
      console.log(chalk.bold('Recent sessions:'));
      recent.forEach(session => {
        const date = new Date(session.timestamp).toLocaleDateString();
        console.log(`  ${chalk.gray(date)} - ${session.patternName} (${session.cyclesCompleted} cycles)`);
      });
    }
  });

// History command
program
  .command('history')
  .description('Show your recent breathing sessions')
  .option('-n, --number <count>', 'Number of sessions to show', parseInt, 10)
  .action((options) => {
    const sessions = getRecentSessions(options.number);
    
    if (sessions.length === 0) {
      console.log(chalk.gray('No sessions recorded yet. Start your first session!'));
      return;
    }
    
    console.log(chalk.bold.cyan(`\n📜 Last ${sessions.length} Sessions\n`));
    
    sessions.forEach((session, i) => {
      const date = new Date(session.timestamp);
      const dateStr = date.toLocaleDateString();
      const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      console.log(`  ${chalk.bold(i + 1)}. ${session.patternName}`);
      console.log(`     ${chalk.gray(dateStr)} ${chalk.gray(timeStr)}`);
      console.log(`     ${session.cyclesCompleted} cycles • ${Math.round(session.duration / 60)} min\n`);
    });
  });

// Default action - run stress preset
program
  .action(() => {
    runPreset('stress', false);
  });

async function runPreset(presetKey: string, silent: boolean): Promise<void> {
  const result = getPresetPattern(presetKey);
  if (!result) {
    console.log(chalk.red(`Unknown preset: ${presetKey}`));
    process.exit(1);
  }
  
  const { preset, pattern } = result;
  runBreathingSession(pattern, preset.cycles || pattern.cycles, !silent, false);
}

async function runBreathingSession(
  pattern: BreathingPattern,
  cycles: number,
  soundEnabled: boolean,
  showLungs: boolean
): Promise<void> {
  const startTime = Date.now();
  let currentCycle = 1;
  let isPaused = false;
  let shouldQuit = false;
  
  // Set up key listener (only in TTY environments)
  if (process.stdin.isTTY) {
    readline.emitKeypressEvents(process.stdin);
    process.stdin.setRawMode(true);
    process.stdin.on('keypress', (str, key) => {
      if (key.name === 'q' || (key.ctrl && key.name === 'c')) {
        shouldQuit = true;
      } else if (key.name === 'space') {
        isPaused = !isPaused;
      }
    });
  }
  
  // Calculate total duration
  const cycleDuration = pattern.phases.reduce((sum, p) => sum + p.duration, 0);
  const totalDuration = cycleDuration * cycles;
  let elapsedTotal = 0;
  
  // Main breathing loop
  while (currentCycle <= cycles && !shouldQuit) {
    for (const phase of pattern.phases) {
      if (shouldQuit) break;
      
      // Play sound at phase start
      if (soundEnabled) {
        playPhaseCue(phase.name);
      }
      
      // Animate this phase
      for (let second = 0; second < phase.duration; second++) {
        if (shouldQuit) break;
        
        // Wait while paused
        while (isPaused && !shouldQuit) {
          await sleep(100);
        }
        
        if (shouldQuit) break;
        
        // Draw the frame
        drawFrame(pattern, phase, second + 1, phase.duration, currentCycle, cycles, totalDuration - elapsedTotal, showLungs);
        
        await sleep(1000);
        elapsedTotal++;
      }
    }
    
    if (!shouldQuit) {
      currentCycle++;
    }
  }
  
  // Clean up
  process.stdin.setRawMode(false);
  process.stdin.pause();
  
  // Calculate session duration
  const durationSeconds = Math.round((Date.now() - startTime) / 1000);
  
  // Record session
  const record = recordSession(pattern, currentCycle - 1, durationSeconds);
  
  // Show completion
  clearScreen();
  if (soundEnabled && !shouldQuit) {
    playCompleteCue();
  }
  
  console.log(chalk.bold.cyan('\n🌬️  Session Complete!\n'));
  console.log(`  Pattern: ${chalk.bold(pattern.name)}`);
  console.log(`  Cycles: ${chalk.green(record.cyclesCompleted)}`);
  console.log(`  Duration: ${chalk.blue(Math.round(durationSeconds / 60) + ' min')}`);
  console.log(`\n  🔥 Streak: ${chalk.yellow(getStats().streak)} days\n`);
  
  if (shouldQuit) {
    console.log(chalk.gray('  Session ended early.\n'));
  }
}

function drawFrame(
  pattern: BreathingPattern,
  phase: typeof pattern.phases[0],
  currentSecond: number,
  phaseDuration: number,
  currentCycle: number,
  totalCycles: number,
  remainingTime: number,
  showLungs: boolean
): void {
  clearScreen();
  
  // Header
  const emoji = {
    stress: '😌',
    focus: '🎯',
    sleep: '😴',
    energy: '⚡',
  }[pattern.category] || '🌬️';
  
  console.log(chalk.bold.cyan(`\n${emoji} ${pattern.name.toUpperCase()}\n`));
  console.log(chalk.gray('━'.repeat(30)) + '\n');
  
  // Animation
  const progress = currentSecond / phaseDuration;
  const frame = getAnimationFrame(phase, progress, { showLungs });
  console.log(frame);
  
  // Phase info
  console.log(`\n  ${getPhaseText(phase, currentSecond)} ${chalk.gray(`${currentSecond}/${phaseDuration}s`)}\n`);
  
  // Progress bar
  console.log(`  ${createProgressBar(progress, 20)}\n`);
  
  // Session info
  console.log(chalk.gray(`  Cycle ${currentCycle} of ${totalCycles}`));
  console.log(chalk.gray(`  Remaining: ${formatTime(remainingTime)}`));
  
  // Controls hint
  console.log(chalk.dim('\n  SPACE: pause | Q: quit'));
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Parse and run
program.parse();
