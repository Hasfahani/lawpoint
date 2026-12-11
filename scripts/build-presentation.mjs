/**
 * Clean pitch version: no demo banner, no "[ZU BESTÄTIGEN]" badges, neutral texts
 * where a value is still missing (never an invented fact). Output: dist-presentation/
 * Usage: npm run build:presentation
 */
import { spawnSync } from 'node:child_process';

const env = { ...process.env, PRESENTATION_MODE: 'true' };
const r = spawnSync('npx', ['astro', 'build', '--outDir', 'dist-presentation'], { stdio: 'inherit', env, shell: true });
process.exit(r.status ?? 1);
