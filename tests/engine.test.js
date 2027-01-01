// Job Command Center showcase tests. Run: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const D = require('../data/sample-data.js');
const E = require('../js/engine.js');

test('sample data is fictional and links go to example.com', () => {
  const { jobs } = E.buildFeed();
  for (const j of jobs) assert.match(j.url, /^https:\/\/example\.com\//);
  assert.match(D.profile.headline, /Sample profile/);
});

test('scoring rewards matching keyword groups and remote roles', () => {
  const strong = E.scorePosting(D.rawPostings.find((p) => p.id === 'p01'));
  const weak = E.scorePosting(D.rawPostings.find((p) => p.id === 'p12'));
  assert.ok(strong.score > weak.score);
  assert.ok(strong.matched.includes('Agentforce / AI agents'));
  assert.ok(strong.score <= 100);
});

test('feed filters excluded titles, locations, non-Salesforce roles and low scores', () => {
  const { jobs, dropped } = E.buildFeed();
  const reasons = Object.fromEntries(dropped.map((d) => [d.id, d.reason]));
  assert.equal(reasons.p06, 'Excluded title');
  assert.equal(reasons.p07, 'Outside target locations');
  assert.equal(reasons.p08, 'Not a Salesforce role');
  assert.equal(reasons.p12, 'Below minimum score');
  assert.equal(jobs.length + dropped.length, D.rawPostings.length);
});

test('feed is sorted by score, highest first, and flags new postings', () => {
  const { jobs } = E.buildFeed();
  for (let i = 1; i < jobs.length; i++) assert.ok(jobs[i - 1].score >= jobs[i].score);
  assert.ok(jobs.filter((j) => j.isNew).every((j) => j.daysAgo <= 1));
});

test('pipeline stats and follow-up banner', () => {
  const st = E.pipelineStats(D.pipeline);
  assert.equal(st.total, 6);
  assert.equal(st.dueSoon, 1);
  assert.equal(E.followUpDueSoon({ followUpInDays: null }), false);
  assert.equal(E.followUpDueSoon({ followUpInDays: 3 }), false);
});
