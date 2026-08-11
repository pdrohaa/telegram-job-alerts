import fs from 'node:fs';
import path from 'node:path';

export function loadEnvFile(file = '.env') {
  const target = path.resolve(file);
  if (!fs.existsSync(target)) return;
  const lines = fs.readFileSync(target, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf('=');
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    let value = trimmed.slice(idx + 1).trim();
    value = value.replace(/^['"]|['"]$/g, '');
    if (!(key in process.env)) process.env[key] = value;
  }
}
