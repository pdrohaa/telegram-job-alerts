import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreJob, rankJobs } from '../src/services/jobScorer.js';

test('gives more weight to keywords in title', () => {
  const result = scoreJob({ title: 'Node.js Backend Engineer', description: 'REST API', location: 'Remote' }, ['node.js','api']);
  assert.equal(result.score, 4); // node.js in title=2, api in body=1, remote=1
  assert.deepEqual(result.matchedKeywords, ['node.js','api']);
});

test('filters and ranks matches', () => {
  const jobs = [
    { title: 'Frontend', description: 'React', location: 'Remote' },
    { title: 'Backend Node.js', description: 'AWS API', location: 'Remote' }
  ];
  const result = rankJobs(jobs, ['node.js','aws','api'], 2, 5);
  assert.equal(result.length, 1);
  assert.equal(result[0].title, 'Backend Node.js');
});
