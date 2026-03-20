/**
 * Module 5 — Progress Dashboard
 */

const Module5 = {

  render() {
    const data = API.loadProgress();
    const m2 = data.module2 || [];
    const m3 = data.module3 || [];
    const m4 = data.module4 || [];
    const totalSessions = m2.length + m3.length + m4.length;

    if (totalSessions === 0) {
      return this._renderEmpty();
    }

    return `
      <div class="module-header">
        <h2>Module 5 — Progress Dashboard</h2>
        <p>An overview of your learning progress, strong points, and areas for improvement based on your completed sessions.</p>
      </div>
      <div class="dashboard">
        ${this._renderStats(m2, m3, m4)}
        ${this._renderTopicPerformance(m2, m4)}
        <div class="dashboard-row">
          ${this._renderStrengthsWeaknesses(m2, m4)}
          ${this._renderModule3Patterns(m3)}
        </div>
        ${this._renderHistory(m2, m3, m4)}
        <div style="text-align:right; margin-top:16px;">
          <button onclick="Module5.confirmClear()" class="clear-btn">Reset all progress</button>
        </div>
      </div>
    `;
  },

  _renderEmpty() {
    return `
      <div class="module-header">
        <h2>Module 5 — Progress Dashboard</h2>
        <p>Complete sessions in Modules 2, 3, and 4 to see your progress here.</p>
      </div>
      <div class="dashboard-empty">
        <div style="font-size:3rem; margin-bottom:16px;">📊</div>
        <h3>No data yet</h3>
        <p>Your scores, feedback patterns, strong points, and improvement areas will appear here after you complete quizzes and dilemma sessions.</p>
        <div style="display:flex; gap:12px; justify-content:center; margin-top:24px; flex-wrap:wrap;">
          <button onclick="App.loadModule(2)" class="restart-btn">Start Quiz →</button>
          <button onclick="App.loadModule(4)" class="restart-btn" style="background:var(--red);">Start Dilemmas →</button>
        </div>
      </div>
    `;
  },

  _renderStats(m2, m3, m4) {
    const totalSessions = m2.length + m3.length + m4.length;
    const avgM2 = m2.length ? Math.round(m2.reduce((s, x) => s + x.pct, 0) / m2.length) : null;
    const avgM4 = m4.length ? Math.round(m4.reduce((s, x) => s + x.pct, 0) / m4.length) : null;

    const lastAll = [...m2, ...m3, ...m4].sort((a, b) => new Date(b.date) - new Date(a.date));
    const lastDate = lastAll.length ? this._formatDate(lastAll[0].date) : '—';

    const overallPcts = [...m2.map(x => x.pct), ...m4.map(x => x.pct)];
    const overall = overallPcts.length
      ? Math.round(overallPcts.reduce((a, b) => a + b, 0) / overallPcts.length)
      : null;

    return `
      <div class="dashboard-stats">
        ${this._statCard('📚', 'Total Sessions', totalSessions, '')}
        ${this._statCard('🎯', 'Overall Score', overall !== null ? overall + '%' : '—', 'Quiz + Dilemmas')}
        ${this._statCard('✏️', 'Quiz Average', avgM2 !== null ? avgM2 + '%' : '—', `${m2.length} session${m2.length !== 1 ? 's' : ''}`)}
        ${this._statCard('🎭', 'Dilemma Average', avgM4 !== null ? avgM4 + '%' : '—', `${m4.length} session${m4.length !== 1 ? 's' : ''}`)}
        ${this._statCard('💬', 'Conversations', m3.length, `${m3.length} scenario${m3.length !== 1 ? 's' : ''} practised`)}
        ${this._statCard('🕐', 'Last Active', lastDate, '')}
      </div>
    `;
  },

  _statCard(icon, label, value, sub) {
    return `
      <div class="stat-card">
        <div class="stat-icon">${icon}</div>
        <div class="stat-value">${value}</div>
        <div class="stat-label">${label}</div>
        ${sub ? `<div class="stat-sub">${sub}</div>` : ''}
      </div>
    `;
  },

  _renderTopicPerformance(m2, m4) {
    // Aggregate topic data from module2 and module4
    const topicMap = {};

    [...m2, ...m4].forEach(session => {
      if (!session.topicBreakdown) return;
      Object.entries(session.topicBreakdown).forEach(([topic, data]) => {
        if (!topicMap[topic]) topicMap[topic] = { correct: 0, total: 0 };
        topicMap[topic].correct += data.correct;
        topicMap[topic].total  += data.total;
      });
    });

    if (!Object.keys(topicMap).length) return '';

    const sorted = Object.entries(topicMap)
      .map(([topic, d]) => ({ topic, pct: Math.round((d.correct / d.total) * 100), ...d }))
      .sort((a, b) => b.pct - a.pct);

    const bars = sorted.map(t => {
      const color = t.pct >= 75 ? 'var(--green)' : t.pct >= 50 ? 'var(--gold)' : 'var(--red)';
      return `
        <div class="topic-perf-row">
          <div class="topic-perf-label">${t.topic}</div>
          <div class="topic-perf-track">
            <div class="topic-perf-bar" style="width:${t.pct}%; background:${color};"></div>
          </div>
          <div class="topic-perf-pct" style="color:${color};">${t.pct}%</div>
          <div class="topic-perf-count">${t.correct}/${t.total}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="dashboard-card">
        <h3 class="dashboard-card-title">Topic Performance</h3>
        <p class="dashboard-card-sub">Based on all Quiz and Dilemma sessions combined</p>
        <div class="topic-perf-list">${bars}</div>
      </div>
    `;
  },

  _renderStrengthsWeaknesses(m2, m4) {
    const topicMap = {};
    [...m2, ...m4].forEach(session => {
      if (!session.topicBreakdown) return;
      Object.entries(session.topicBreakdown).forEach(([topic, data]) => {
        if (!topicMap[topic]) topicMap[topic] = { correct: 0, total: 0 };
        topicMap[topic].correct += data.correct;
        topicMap[topic].total  += data.total;
      });
    });

    const topics = Object.entries(topicMap)
      .map(([t, d]) => ({ topic: t, pct: Math.round((d.correct / d.total) * 100) }))
      .sort((a, b) => b.pct - a.pct);

    const strong = topics.filter(t => t.pct >= 70).slice(0, 4);
    const weak   = topics.filter(t => t.pct < 70).sort((a, b) => a.pct - b.pct).slice(0, 4);

    const strongHtml = strong.length
      ? strong.map(t => `<li><span class="sw-dot sw-good"></span>${t.topic} <span class="sw-pct">${t.pct}%</span></li>`).join('')
      : '<li style="color:var(--muted); font-style:italic;">Complete more sessions to see strong topics.</li>';

    const weakHtml = weak.length
      ? weak.map(t => `<li><span class="sw-dot sw-bad"></span>${t.topic} <span class="sw-pct">${t.pct}%</span></li>`).join('')
      : '<li style="color:var(--muted); font-style:italic;">No weak areas identified yet.</li>';

    return `
      <div class="dashboard-card" style="flex:1;">
        <h3 class="dashboard-card-title">Strong Points &amp; Improvement Areas</h3>
        <div class="sw-grid">
          <div>
            <div class="sw-header sw-header-good">✓ Strong</div>
            <ul class="sw-list">${strongHtml}</ul>
          </div>
          <div>
            <div class="sw-header sw-header-bad">↑ Needs Work</div>
            <ul class="sw-list">${weakHtml}</ul>
          </div>
        </div>
      </div>
    `;
  },

  _renderModule3Patterns(m3) {
    if (!m3.length) return `
      <div class="dashboard-card" style="flex:1;">
        <h3 class="dashboard-card-title">Language Feedback Patterns</h3>
        <p style="color:var(--muted); font-size:0.88rem;">Complete conversations in Module 3 to see your recurring language patterns here.</p>
      </div>
    `;

    // Count label occurrences
    const count = (arr, key) => {
      const map = {};
      arr.forEach(s => (s[key] || []).forEach(l => { map[l] = (map[l] || 0) + 1; }));
      return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 4);
    };

    const warnings = count(m3, 'warnings');
    const tips     = count(m3, 'tips');
    const goods    = count(m3, 'goods');

    const listHtml = (items, cls, prefix) => items.length
      ? items.map(([l, n]) => `<li><span class="fb-dot fb-${cls}"></span>${l} <span class="fb-count">×${n}</span></li>`).join('')
      : `<li style="color:var(--muted); font-style:italic;">None recorded yet.</li>`;

    return `
      <div class="dashboard-card" style="flex:1;">
        <h3 class="dashboard-card-title">Language Feedback Patterns</h3>
        <p class="dashboard-card-sub">Patterns from ${m3.length} conversation session${m3.length !== 1 ? 's' : ''}</p>

        <div class="fb-section">
          <div class="fb-section-label warning-label">⚠ Recurring Errors</div>
          <ul class="fb-list">${listHtml(warnings, 'warning', '')}</ul>
        </div>
        <div class="fb-section">
          <div class="fb-section-label tip-label">💡 Improvement Tips</div>
          <ul class="fb-list">${listHtml(tips, 'tip', '')}</ul>
        </div>
        <div class="fb-section">
          <div class="fb-section-label good-label">✓ Consistent Strengths</div>
          <ul class="fb-list">${listHtml(goods, 'good', '')}</ul>
        </div>
      </div>
    `;
  },

  _renderHistory(m2, m3, m4) {
    const all = [
      ...m2.map(s => ({ ...s, module: 'Quiz', icon: '✏️', color: 'var(--navy)' })),
      ...m4.map(s => ({ ...s, module: 'Dilemmas', icon: '🎭', color: 'var(--red)' })),
      ...m3.map(s => ({ ...s, module: 'Conversation', icon: '💬', color: 'var(--green)', pct: null }))
    ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10);

    if (!all.length) return '';

    const rows = all.map(s => `
      <div class="history-row">
        <span class="history-icon">${s.icon}</span>
        <span class="history-module" style="color:${s.color};">${s.module}</span>
        <span class="history-detail">${s.scenario || (s.aiGenerated ? 'AI session' : 'Question bank')}</span>
        <span class="history-score">${s.pct !== null && s.pct !== undefined ? s.pct + '%' : '—'}</span>
        <span class="history-date">${this._formatDate(s.date)}</span>
      </div>
    `).join('');

    return `
      <div class="dashboard-card">
        <h3 class="dashboard-card-title">Recent Sessions</h3>
        <div class="history-list">${rows}</div>
      </div>
    `;
  },

  confirmClear() {
    if (confirm('Reset all progress data? This cannot be undone.')) {
      API.clearProgress();
      document.getElementById('module-container').innerHTML = this.render();
    }
  },

  _formatDate(iso) {
    const d = new Date(iso);
    const today = new Date();
    const diff  = Math.floor((today - d) / 86400000);
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 7)  return `${diff} days ago`;
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  }

};
