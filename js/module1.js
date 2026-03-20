/**
 * Module 1 — Learn the Culture
 */

const Module1 = {

  activeTopicId: null,

  render() {
    const data = KB.module1;
    return `
      <div class="module-header">
        <h2>Module 1 — Learn the Culture</h2>
        <p>Explore Hungarian business culture across four key areas. Click a topic to reveal the cultural insight and five practical English phrases you can use immediately.</p>
      </div>

      <div class="topic-grid topic-grid-4">
        ${data.topics.map(t => this._renderTopicCard(t)).join('')}
      </div>

      <div id="topic-detail-area"></div>
    `;
  },

  _renderTopicCard(topic) {
    const sub = topic.id === 'hofstede' ? 'Hungary vs Netherlands' : '5 professional phrases';
    return `
      <div class="topic-card" id="card-${topic.id}" onclick="Module1.selectTopic('${topic.id}')">
        <div class="topic-card-header">
          <div class="topic-icon" style="background:${topic.color}20; color:${topic.color}; font-size:1.6rem;">
            ${topic.icon}
          </div>
          <div class="topic-card-title">
            <h3>${topic.title}</h3>
            <span>${sub}</span>
          </div>
          <span class="topic-card-arrow">›</span>
        </div>
      </div>
    `;
  },

  selectTopic(topicId) {
    if (this.activeTopicId === topicId) {
      this.activeTopicId = null;
      document.querySelectorAll('.topic-card').forEach(c => c.classList.remove('active'));
      document.getElementById('topic-detail-area').innerHTML = '';
      return;
    }

    this.activeTopicId = topicId;

    document.querySelectorAll('.topic-card').forEach(c => {
      c.classList.toggle('active', c.id === `card-${topicId}`);
    });

    const topic = KB.module1.topics.find(t => t.id === topicId);
    const detailArea = document.getElementById('topic-detail-area');
    detailArea.innerHTML = this._renderTopicDetail(topic);
    detailArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Animate bars after render
    if (topic.hofstede) {
      requestAnimationFrame(() => {
        topic.hofstede.forEach(d => {
          const dimId = d.dimension.replace(/\s+/g, '-').toLowerCase();
          const huBar = document.getElementById(`bar-hu-${dimId}`);
          const nlBar = document.getElementById(`bar-nl-${dimId}`);
          if (huBar) huBar.style.width = d.hu + '%';
          if (nlBar) nlBar.style.width = d.nl + '%';
        });
      });
    }
  },

  _renderTopicDetail(topic) {
    const phrases = topic.phrases.map(p => `
      <div class="phrase-card">
        <button class="copy-btn" onclick="Module1.copyPhrase(this, '${this._esc(p.phrase)}')" title="Copy phrase">Copy</button>
        <div class="phrase-text">"${p.phrase}"</div>
        <div class="phrase-meta">
          <span class="phrase-usage">${p.usage}</span>
        </div>
        <div class="phrase-context">${p.context}</div>
      </div>
    `).join('');

    const keyPoints = topic.keyPoints.map(kp => `<li>${kp}</li>`).join('');

    const hofstedeBlock = topic.hofstede ? this._renderHofstede(topic.hofstede) : '';
    const dosdontsBlock = topic.dos ? this._renderDosDonts(topic.dos, topic.donts) : '';

    return `
      <div class="topic-detail">
        <div class="topic-detail-header" style="background: linear-gradient(135deg, ${topic.color}, ${topic.color}cc);">
          <span style="font-size:2rem;">${topic.icon}</span>
          <h3>${topic.title}</h3>
        </div>

        <div class="topic-detail-body">
          <div class="detail-section">
            <h4>Cultural Insight</h4>
            <p class="cultural-text">${topic.culturalExplanation}</p>
          </div>
          <div class="detail-section">
            <h4>Key Points to Remember</h4>
            <ul class="key-points">${keyPoints}</ul>
          </div>
        </div>

        ${dosdontsBlock}
        ${hofstedeBlock}

        <div class="phrases-section">
          <h4>5 Professional English Phrases</h4>
          <div class="phrase-list">${phrases}</div>
        </div>
      </div>
    `;
  },

  _renderDosDonts(dos, donts) {
    const doItems  = dos.map(d  => `<li><span class="dd-icon dd-do">✓</span>${d}</li>`).join('');
    const dontItems = donts.map(d => `<li><span class="dd-icon dd-dont">✗</span>${d}</li>`).join('');
    return `
      <div class="dosdonts-section">
        <h4>Do's &amp; Don'ts</h4>
        <div class="dosdonts-grid">
          <div class="dosdonts-col dosdonts-do">
            <div class="dosdonts-col-header">✓ Do</div>
            <ul class="dosdonts-list">${doItems}</ul>
          </div>
          <div class="dosdonts-col dosdonts-dont">
            <div class="dosdonts-col-header">✗ Don't</div>
            <ul class="dosdonts-list">${dontItems}</ul>
          </div>
        </div>
      </div>
    `;
  },

  _renderHofstede(dimensions) {
    const rows = dimensions.map(d => {
      const dimId = d.dimension.replace(/\s+/g, '-').toLowerCase();
      return `
        <div class="hofstede-row">
          <div class="hofstede-label">
            <span class="hofstede-dim-name">${d.dimension}</span>
            <span class="hofstede-scores">
              <span style="color:#c8102e; font-weight:700;">HU ${d.hu}</span>
              &nbsp;/&nbsp;
              <span style="color:#003da5; font-weight:700;">NL ${d.nl}</span>
            </span>
          </div>
          <div class="hofstede-bars">
            <div class="hofstede-bar-row">
              <span class="hofstede-country-label" style="color:#c8102e;">HU</span>
              <div class="bar-track">
                <div class="bar-fill bar-fill-hu" id="bar-hu-${dimId}" style="width:0%"></div>
              </div>
              <span class="bar-value bar-value-hu">${d.hu}</span>
            </div>
            <div class="hofstede-bar-row">
              <span class="hofstede-country-label" style="color:#003da5;">NL</span>
              <div class="bar-track">
                <div class="bar-fill bar-fill-nl" id="bar-nl-${dimId}" style="width:0%"></div>
              </div>
              <span class="bar-value bar-value-nl">${d.nl}</span>
            </div>
          </div>
          <div class="hofstede-implication">${d.implication}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="hofstede-section">
        <h4>Hofstede Score Comparison — Hungary vs Netherlands</h4>
        <div class="hofstede-legend">
          <span><span class="legend-dot legend-hu"></span>Hungary</span>
          <span><span class="legend-dot legend-nl"></span>Netherlands</span>
        </div>
        <div class="hofstede-rows">${rows}</div>
      </div>
    `;
  },

  copyPhrase(btn, phrase) {
    navigator.clipboard.writeText(phrase).then(() => {
      btn.textContent = 'Copied!';
      btn.classList.add('copied');
      setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
    }).catch(() => {
      btn.textContent = 'Copied!';
      btn.classList.add('copied');
      setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
    });
  },

  _esc(str) {
    return str.replace(/'/g, "\\'").replace(/"/g, '&quot;');
  }

};
