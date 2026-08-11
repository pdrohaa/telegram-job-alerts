export async function sendTelegramMessage({ token, chatId, text }) {
  if (!token || !chatId) {
    throw new Error('TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID are required to send messages.');
  }
  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true })
  });
  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Telegram API returned HTTP ${response.status}: ${details}`);
  }
  return response.json();
}
