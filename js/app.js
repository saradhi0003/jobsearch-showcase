/* Job Command Center showcase UI. Synthetic data only. */
(function () {
  const D = window.JSData;
  const E = window.JSEngine;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  let pipeline = D.pipeline.map((c) => Object.assign({}, c));

  $('#tabs').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-tab]');
    if (!b) return;
    document.querySelectorAll('#tabs button').forEach((x) => x.classList.toggle('active', x === b));
    document.querySelectorAll('main .tab').forEach((s) => s.classList.toggle('hidden', s.id !== b.dataset.tab));
  });

  function renderPipeline() {
    const st = E.pipelineStats(pipeline);
    $('#stats').innerHTML = [['Tracked', st.total]].concat(D.stages.map((s) => [s, st.byStage[s]])).map(([l, v]) =>
      '<div class="card"><div class="label">' + esc(l) + '</div><div class="value">' + v + '</div></div>').join('');
    const due = pipeline.filter((c) => E.followUpDueSoon(c));
    $('#due').classList.toggle('hidden', !due.length);
    $('#due').textContent = due.length ? 'Follow-up due within 48 hours: ' + due.map((c) => c.company).join(', ') : '';
    $('#kanban').innerHTML = D.stages.map((stage, si) => {
      const cards = pipeline.filter((c) => c.status === stage);
      return '<div class="col"><h3><span>' + esc(stage) + '</span><span>' + cards.length + '</span></h3>' + cards.map((c) =>
        '<div class="kcard"><b>' + esc(c.title) + '</b>' + esc(c.company) +
        (c.notes ? '<div class="sub muted">' + esc(c.notes) + '</div>' : '') +
        '<div class="meta"><span class="tag">' + c.match + '% match</span>' + (E.followUpDueSoon(c) ? '<span class="tag due">Follow up</span>' : '') +
        '<span class="move">' + (si > 0 ? '<button data-move="' + c.id + '" data-dir="-1" aria-label="Move left">‹</button>' : '') +
        (si < D.stages.length - 1 ? '<button data-move="' + c.id + '" data-dir="1" aria-label="Move right">›</button>' : '') + '</span></div></div>').join('') + '</div>';
    }).join('');
  }

  $('#kanban').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-move]');
    if (!b) return;
    const c = pipeline.find((x) => x.id === b.dataset.move);
    const i = D.stages.indexOf(c.status) + Number(b.dataset.dir);
    if (i >= 0 && i < D.stages.length) c.status = D.stages[i];
    renderPipeline();
  });

  function renderFeed() {
    const { jobs, dropped } = E.buildFeed();
    $('#feed-summary').textContent = D.rawPostings.length + ' sample postings checked · ' + jobs.length + ' matches · ' + dropped.length + ' filtered out · profile: ' + D.profile.headline;
    $('#feed-list').innerHTML = jobs.map((j) => '<div class="job"><div class="score">' + j.score + '</div><div><div class="title">' + esc(j.title) +
      (j.isNew ? ' <span class="tag new">NEW</span>' : '') + '</div><div class="sub">' + esc(j.company) + ' · ' + esc(j.location) + (j.salary ? ' · ' + esc(j.salary) : '') + ' · ' + (j.daysAgo === 0 ? 'today' : j.daysAgo + 'd ago') + '</div><div>' +
      j.matched.map((m) => '<span class="tag">' + esc(m) + '</span>').join('') + '</div></div><a href="' + esc(j.url) + '" target="_blank" rel="noopener">View</a></div>').join('');
    $('#dropped').innerHTML = '<tr><th>Title</th><th>Company</th><th>Reason</th><th class="num">Score</th></tr>' +
      dropped.map((j) => '<tr><td>' + esc(j.title) + '</td><td>' + esc(j.company) + '</td><td>' + esc(j.reason) + '</td><td class="num">' + j.score + '</td></tr>').join('');
  }
  $('#rebuild').addEventListener('click', renderFeed);

  $('#sources-table').innerHTML = '<tr><th>Source</th><th>Type</th><th>Status</th><th class="num">Runs every</th></tr>' +
    D.sources.map((s) => '<tr><td>' + esc(s.name) + '</td><td>' + esc(s.type) + '</td><td class="' + s.status + '">' + esc(s.status) + '</td><td class="num">' + s.everyHours + ' h</td></tr>').join('');

  renderPipeline();
  renderFeed();
})();
