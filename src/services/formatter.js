function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function formatJobAlert(jobs) {
  if (!jobs.length) return '🔎 Nenhuma vaga atingiu o score mínimo nesta execução.';
  const items = jobs.map((job, index) => {
    const link = job.url ? `\n🔗 ${escapeHtml(job.url)}` : '';
    const tags = job.matchedKeywords.length ? `\n🏷 ${job.matchedKeywords.join(', ')}` : '';
    return `<b>${index + 1}. ${escapeHtml(job.title)}</b>\n🏢 ${escapeHtml(job.company)}\n📍 ${escapeHtml(job.location)}\n⭐ Score: ${job.score}${tags}${link}`;
  });
  return `🚀 <b>Job matches</b>\n\n${items.join('\n\n')}`;
}
