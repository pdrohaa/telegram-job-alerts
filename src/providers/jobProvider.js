import fs from 'node:fs/promises';

function normalize(job, index) {
  return {
    id: String(job.id ?? index),
    title: String(job.title ?? 'Untitled role'),
    company: String(job.company ?? 'Unknown company'),
    location: String(job.location ?? 'Not informed'),
    url: String(job.url ?? ''),
    description: String(job.description ?? '')
  };
}

export async function loadJobs({ sourceUrl }) {
  let jobs;
  if (sourceUrl) {
    const response = await fetch(sourceUrl, { headers: { accept: 'application/json' } });
    if (!response.ok) throw new Error(`Job source returned HTTP ${response.status}`);
    jobs = await response.json();
  } else {
    jobs = JSON.parse(await fs.readFile(new URL('../../data/jobs.json', import.meta.url), 'utf8'));
  }
  if (!Array.isArray(jobs)) throw new Error('Job source must return a JSON array.');
  return jobs.map(normalize);
}
