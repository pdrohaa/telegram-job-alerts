import { loadJobs } from './providers/jobProvider.js';
import { rankJobs } from './services/jobScorer.js';
import { formatJobAlert } from './services/formatter.js';
import { sendTelegramMessage } from './services/telegram.js';

export async function runJobAlert(config, { dryRun = false } = {}) {
  const jobs = await loadJobs(config);
  const matches = rankJobs(jobs, config.keywords, config.minScore, config.maxResults);
  const message = formatJobAlert(matches);
  if (dryRun) {
    console.log(message.replace(/<[^>]+>/g, ''));
    return { jobsFound: jobs.length, matches, sent: false };
  }
  await sendTelegramMessage({ token: config.telegramBotToken, chatId: config.telegramChatId, text: message });
  return { jobsFound: jobs.length, matches, sent: true };
}
