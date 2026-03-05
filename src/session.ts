// Session tracking with local JSON storage

import * as fs from 'fs';
import * as path from 'path';
import { BreathingPattern } from './patterns';

export interface SessionRecord {
  pattern: string;
  patternName: string;
  cyclesCompleted: number;
  duration: number; // in seconds
  timestamp: string;
  category: string;
}

export interface SessionData {
  totalSessions: number;
  totalMinutes: number;
  streak: number;
  lastSessionDate: string | null;
  sessions: SessionRecord[];
}

const SESSIONS_FILE = path.join(process.env.HOME || '.', '.breathe-sessions.json');

export function loadSessionData(): SessionData {
  try {
    if (fs.existsSync(SESSIONS_FILE)) {
      const data = fs.readFileSync(SESSIONS_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    // If file is corrupted, start fresh
  }
  
  return {
    totalSessions: 0,
    totalMinutes: 0,
    streak: 0,
    lastSessionDate: null,
    sessions: [],
  };
}

export function saveSessionData(data: SessionData): void {
  try {
    fs.writeFileSync(SESSIONS_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    // Silently fail if we can't save
  }
}

export function recordSession(pattern: BreathingPattern, cyclesCompleted: number, durationSeconds: number): SessionRecord {
  const data = loadSessionData();
  const today = new Date().toISOString().split('T')[0];
  
  // Check streak
  if (data.lastSessionDate) {
    const lastDate = new Date(data.lastSessionDate);
    const todayDate = new Date(today);
    const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      data.streak += 1;
    } else if (diffDays > 1) {
      data.streak = 1;
    }
    // Same day - keep streak
  } else {
    data.streak = 1;
  }
  
  const record: SessionRecord = {
    pattern: pattern.name.toLowerCase().replace(/\s+/g, '-'),
    patternName: pattern.name,
    cyclesCompleted,
    duration: durationSeconds,
    timestamp: new Date().toISOString(),
    category: pattern.category,
  };
  
  data.totalSessions += 1;
  data.totalMinutes += Math.round(durationSeconds / 60);
  data.lastSessionDate = today;
  data.sessions.push(record);
  
  // Keep only last 100 sessions
  if (data.sessions.length > 100) {
    data.sessions = data.sessions.slice(-100);
  }
  
  saveSessionData(data);
  return record;
}

export function getStats(): { streak: number; totalSessions: number; totalMinutes: number } {
  const data = loadSessionData();
  return {
    streak: data.streak,
    totalSessions: data.totalSessions,
    totalMinutes: data.totalMinutes,
  };
}

export function getRecentSessions(limit: number = 10): SessionRecord[] {
  const data = loadSessionData();
  return data.sessions.slice(-limit).reverse();
}
