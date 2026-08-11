export function scoreJob(job, keywords) {
  const title = job.title.toLowerCase();
  const body = `${job.title} ${job.description} ${job.location}`.toLowerCase();
  const matchedKeywords = [];
  let score = 0;

  for (const keyword of keywords) {
    if (!body.includes(keyword)) continue;
    matchedKeywords.push(keyword);
    score += title.includes(keyword) ? 2 : 1;
  }
  if (/remote|remoto/.test(body)) score += 1;
  return { ...job, score, matchedKeywords };
}

export function rankJobs(jobs, keywords, minScore = 1, maxResults = 5) {
  return jobs.map((job) => scoreJob(job, keywords))
    .filter((job) => job.score >= minScore)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults);
}
