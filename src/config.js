function asNumber(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function getConfig() {
  return {
    telegramBotToken: process.env.TELEGRAM_BOT_TOKEN || '',
    telegramChatId: process.env.TELEGRAM_CHAT_ID || '',
    keywords: (process.env.JOB_KEYWORDS || 'node.js,javascript,backend,api,aws')
      .split(',').map((v) => v.trim().toLowerCase()).filter(Boolean),
    minScore: asNumber(process.env.MIN_SCORE, 2),
    maxResults: asNumber(process.env.MAX_RESULTS, 5),
    sourceUrl: process.env.JOB_SOURCE_URL || ''
  };
}
