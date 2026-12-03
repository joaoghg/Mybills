// Mirrors .agents/skills (Codex, source of truth) to .claude/skills (Claude Code).
import { cpSync, mkdirSync, rmSync, readdirSync, existsSync } from 'node:fs';

const src = '.agents/skills';
const dest = '.claude/skills';

if (existsSync(dest)) rmSync(dest, { recursive: true });
mkdirSync(dest, { recursive: true });
cpSync(src, dest, { recursive: true });
console.log(`Synced ${readdirSync(src).length} skills: ${src} -> ${dest}`);
