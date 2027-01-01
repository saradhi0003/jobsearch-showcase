// Job Command Center showcase engine: score, filter and build the feed from sample postings.
(function (root) {
  const D = root.JSData || (typeof require !== 'undefined' ? require('../data/sample-data.js') : null);

  function hasTerm(text, term) {
    const t = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp('(^|[^a-z0-9])' + t + '([^a-z0-9]|$)', 'i').test(text);
  }

  function scorePosting(p, cfg) {
    cfg = cfg || D.scoring;
    const text = [p.title, p.text].join(' ');
    let score = 0;
    const matched = [];
    for (const g of cfg.groups) {
      if (g.terms.some((t) => hasTerm(text, t))) { score += g.weight; matched.push(g.label); }
    }
    if (p.remote) score += cfg.remoteBonus;
    return { score: Math.min(100, score), matched };
  }

  function dropReason(p, cfg) {
    cfg = cfg || D.scoring;
    const text = (p.title + ' ' + p.text).toLowerCase();
    if (!cfg.requireAny.some((t) => hasTerm(text, t))) return 'Not a Salesforce role';
    if (cfg.excludeTitle.some((t) => p.title.toLowerCase().includes(t))) return 'Excluded title';
    if (!/united states|\bUS\b|austin|texas|tx|dallas|chicago|, [A-Z]{2}\b/i.test(p.location)) return 'Outside target locations';
    return null;
  }

  // Build the feed: score, filter, drop low scores, newest first.
  function buildFeed(postings, cfg) {
    cfg = cfg || D.scoring;
    const kept = [];
    const dropped = [];
    for (const p of postings || D.rawPostings) {
      const reason = dropReason(p, cfg);
      const { score, matched } = scorePosting(p, cfg);
      if (reason) { dropped.push(Object.assign({}, p, { score, reason })); continue; }
      if (score < cfg.minScore) { dropped.push(Object.assign({}, p, { score, reason: 'Below minimum score' })); continue; }
      kept.push(Object.assign({}, p, { score, matched, isNew: p.daysAgo <= 1, url: 'https://example.com/jobs/' + p.id }));
    }
    kept.sort((a, b) => b.score - a.score || a.daysAgo - b.daysAgo);
    return { jobs: kept, dropped };
  }

  function followUpDueSoon(card, hours) {
    if (card.followUpInDays == null) return false;
    return card.followUpInDays * 24 <= (hours || 48);
  }

  function pipelineStats(cards) {
    const byStage = {};
    for (const s of D.stages) byStage[s] = 0;
    for (const c of cards) byStage[c.status] = (byStage[c.status] || 0) + 1;
    return { total: cards.length, byStage, dueSoon: cards.filter((c) => followUpDueSoon(c)).length };
  }

  const api = { scorePosting, dropReason, buildFeed, followUpDueSoon, pipelineStats };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.JSEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
