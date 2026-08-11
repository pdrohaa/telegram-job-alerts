import { loadEnvFile } from './utils/env.js';
import { getConfig } from './config.js';
import { runJobAlert } from './app.js';

loadEnvFile();
const dryRun = process.argv.includes('--dry-run');

try {
  const result = await runJobAlert(getConfig(), { dryRun });
  console.log(`\nProcessed ${result.jobsFound} jobs; ${result.matches.length} match(es); sent=${result.sent}.`);
} catch (error) {
  console.error(`Job alert failed: ${error.message}`);
  process.exitCode = 1;
}
