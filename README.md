# BREATHE - Terminal Breathing Exercise Companion 🌬️

A CLI-guided breathing exercise tool with animated visual cues right in your terminal. Practice box breathing, 4-7-8 relaxation, Wim Hof method, and more — without leaving your workflow.

![breathe-cli](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)

## Features

- **Multiple breathing patterns** — Box breathing, 4-7-8 relaxation, Wim Hof, and more
- **Animated visual guides** — Expanding/contracting circles that breathe with you
- **Session tracking** — Local JSON storage with streak tracking
- **Sound cues** — System beeps for phase transitions
- **Quick start presets** — `breathe stress`, `breathe focus`, `breathe sleep` for instant sessions

## Installation

```bash
# Clone the repository
git clone https://github.com/gambleg/breathe-cli.git
cd breathe-cli

# Install dependencies
npm install

# Build the project
npm run build

# Link for global use (optional)
npm link
```

## Usage

### Quick Start Presets

Start a breathing session instantly:

```bash
# Stress relief (4-7-8 pattern)
breathe stress

# Focus mode (box breathing)
breathe focus

# Sleep preparation
breathe sleep

# Quick energy boost
breathe energy

# Instant calm
breathe calm
```

### Custom Patterns

```bash
# Start with a specific pattern
breathe start box
breathe start 4-7-8
breathe start wim-hof

# Set custom cycles
breathe start box --cycles 6

# Silent mode (no beeps)
breathe stress --silent

# Lung animation
breathe focus --lungs
```

### View Options

```bash
# List all patterns
breathe list

# View presets
breathe presets

# Check your stats
breathe stats

# View session history
breathe history
```

## Breathing Patterns

| Pattern | Phases | Best For |
|---------|--------|----------|
| **Box Breathing** | Inhale 4s → Hold 4s → Exhale 4s → Hold 4s | Focus, calm |
| **4-7-8 Relaxation** | Inhale 4s → Hold 7s → Exhale 8s | Stress relief, sleep |
| **Wim Hof Method** | Inhale 1s → Exhale 1s | Energy, vitality |
| **Calm Breathing** | Inhale 4s → Exhale 6s | Quick calm |
| **Energizing Breath** | Inhale 2s → Exhale 2s | Energy boost |
| **Sleep Prep** | Inhale 5s → Hold 5s → Exhale 7s | Sleep preparation |

## Session Tracking

Your sessions are automatically tracked and stored locally in `~/.breathe-sessions.json`. View your progress anytime:

```bash
breathe stats
```

Output:
```
📊 Your Breathing Stats

  🔥 Streak: 7 days
  ✅ Total sessions: 42
  ⏱️  Total minutes: 84
```

## During a Session

- **SPACE** — Pause/resume the session
- **Q** — Quit early (session is still recorded)

## Why Terminal Breathing?

- **No context switching** — Stay in your dev environment
- **Quick access** — One command to start
- **Distraction-free** — No notifications or ads
- **Healthy habits** — Build a breathing practice into your workflow

## Perfect For

- Pre-meeting calm down
- Mid-coding stress relief
- End-of-day wind down
- Focus session preparation
- Health-conscious developers

## Development

```bash
# Run in development mode
npm run dev

# Build for production
npm run build

# Run tests
npm test
```

## License

MIT © GAMBLEG

---

*Breathing is the hack. This is just the interface.*
