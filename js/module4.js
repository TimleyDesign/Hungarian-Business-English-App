/**
 * Module 4 — Culture Dilemmas
 * Supports AI-generated dilemmas (Gemini) and static fallback.
 */

const Module4 = {

  currentIndex: 0,
  score: 0,
  answers: [],
  answered: false,
  dilemmas: [],
  aiGenerated: false,

  render() {
    this.currentIndex = 0;
    this.score = 0;
    this.answers = [];
    this.answered = false;
    this.aiGenerated = false;
    this.dilemmas = [];
    return `
      <div class="module-header">
        <h2>Module 4 — Culture Dilemmas</h2>
        <p>Real business situations. Choose how you would respond — then discover what Hungarian business culture expects and why it differs from Dutch norms.</p>
      </div>
      <div class="dilemma-container">
        <div id="dilemma-progress-wrap">
          <div class="quiz-progress-bar-wrap">
            <div class="quiz-progress-bar" id="dilemma-progress-bar" style="width:0%"></div>
          </div>
          <div class="quiz-progress-label" id="dilemma-progress-label">Loading dilemmas...</div>
        </div>
        <div id="dilemma-card-area">
          <div class="ai-loading-card">
            <div class="ai-loading-spinner"></div>
            <p>${API.hasKey()
              ? 'Generating new dilemma scenarios with AI...'
              : 'Loading dilemma bank...'}</p>
          </div>
        </div>
      </div>
    `;
  },

  async init() {
    if (API.hasKey()) {
      try {
        await this._generateAIDilemmas();
      } catch (e) {
        this._loadStaticDilemmas();
      }
    } else {
      this._loadStaticDilemmas();
    }
    this.showDilemma(0);
  },

  _loadStaticDilemmas() {
    this.dilemmas = this._shuffle([...KB.module4.dilemmas]);
    this.aiGenerated = false;
  },

  async _generateAIDilemmas() {
    const systemPrompt = `You are a culture dilemma generator for a Dutch Commercial Economics student learning about Hungarian business culture.

Generate 6 new business culture dilemmas as a valid JSON array. Output ONLY the raw JSON array — no markdown, no code blocks, no explanation.

Each dilemma must use this exact format:
{"id":1,"topic":"TOPIC","hofstedeDimension":"DIMENSION (HU: SCORE)","scenario":"SCENARIO","question":"What should you do?","options":["A","B","C","D"],"correct":0,"dutchTrap":1,"dutchTrapNote":"WHY DUTCH PROFESSIONALS MAKE THIS MISTAKE","explanation":"FULL CULTURAL EXPLANATION","hofstedeNote":"HOFSTEDE INSIGHT"}

Rules:
- Create realistic scenarios between Dutch and Hungarian professionals
- Topics to use (pick 6 different ones): email formality, gift giving, decision timeline, meeting agenda deviation, hierarchy in emails, complimenting work, expressing urgency, contract review time, following up after silence, title usage in introductions
- Each dilemma needs a clearly correct answer based on Hungarian business culture
- dutchTrap must be a different option that a Dutch person would typically (wrongly) choose
- Reference Hofstede: Power Distance HU:46 NL:38, Uncertainty Avoidance HU:82 NL:53, Indulgence HU:31 NL:68, Long-term Orientation HU:58 NL:67
- Make scenarios distinct and realistic — set in real business contexts like emails, phone calls, office visits, presentations`;

    const raw = await API.call(
      [{ role: 'user', content: 'Generate the 6 dilemmas now.' }],
      systemPrompt,
      3000
    );

    const cleaned = raw.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const parsed = JSON.parse(cleaned);

    if (!Array.isArray(parsed) || parsed.length < 3) {
      throw new Error('Invalid AI response');
    }

    this.dilemmas = parsed;
    this.aiGenerated = true;
  },

  showDilemma(index) {
    this.answered = false;
    const d = this.dilemmas[index];
    const total = this.dilemmas.length;
    const pct = Math.round((index / total) * 100);
    const aiTag = this.aiGenerated
      ? '<span class="ai-generated-tag">✨ AI Generated</span>'
      : '';

    document.getElementById('dilemma-progress-bar').style.width = pct + '%';
    document.getElementById('dilemma-progress-label').innerHTML =
      `Dilemma ${index + 1} of ${total} — ${d.topic} ${aiTag}`;

    document.getElementById('dilemma-card-area').innerHTML = this._renderDilemma(d);
  },

  _renderDilemma(d) {
    const options = d.options.map((opt, i) => `
      <button class="dilemma-option" onclick="Module4.select(this, ${i})">
        <span class="dilemma-option-letter">${String.fromCharCode(65 + i)}</span>
        <span>${opt}</span>
      </button>
    `).join('');

    return `
      <div class="dilemma-card">
        <div class="dilemma-meta">
          <span class="dilemma-topic-badge">${d.topic}</span>
          <span class="dilemma-hofstede-badge">&#128200; ${d.hofstedeDimension}</span>
        </div>
        <div class="dilemma-scenario">
          <div class="dilemma-scenario-label">The Situation</div>
          <p>${d.scenario}</p>
        </div>
        <div class="dilemma-question">${d.question}</div>
        <div class="dilemma-options" id="dilemma-options">${options}</div>
        <div id="dilemma-feedback-area"></div>
      </div>
    `;
  },

  select(btn, index) {
    if (this.answered) return;
    this.answered = true;

    const d = this.dilemmas[this.currentIndex];
    const isCorrect = index === d.correct;

    if (isCorrect) this.score++;
    this.answers.push({ dilemma: d, chosen: index, isCorrect });

    document.querySelectorAll('.dilemma-option').forEach((opt, i) => {
      opt.disabled = true;
      if (i === d.correct) opt.classList.add('dilemma-correct');
      if (i === index && !isCorrect) opt.classList.add('dilemma-incorrect');
    });

    this._showFeedback(d, index, isCorrect);
  },

  _showFeedback(d, chosen, isCorrect) {
    const isLast = this.currentIndex === this.dilemmas.length - 1;
    const isDutchTrap = chosen === d.dutchTrap && !isCorrect;

    const dutchBlock = isDutchTrap ? `
      <div class="dilemma-dutch-trap-box">
        <strong>&#127475;&#127473; Dutch Trap!</strong>
        ${d.dutchTrapNote}
      </div>
    ` : !isCorrect && d.dutchTrapNote ? `
      <div class="dilemma-dutch-note">
        <strong>Dutch vs Hungarian:</strong> ${d.dutchTrapNote}
      </div>
    ` : '';

    document.getElementById('dilemma-feedback-area').innerHTML = `
      <div class="dilemma-feedback ${isCorrect ? 'feedback-correct' : 'feedback-incorrect'}">
        <div class="dilemma-feedback-verdict">
          ${isCorrect
            ? '<span class="verdict-icon">&#10003;</span> Correct — good cultural awareness!'
            : '<span class="verdict-icon">&#10007;</span> Not quite — here is what Hungarian culture expects:'}
        </div>
        <div class="dilemma-feedback-body">
          <div class="dilemma-explanation">
            <strong>Cultural Explanation</strong>
            <p>${d.explanation}</p>
          </div>
          ${dutchBlock}
          <div class="dilemma-hofstede-note">
            <strong>&#128200; Hofstede Insight:</strong> ${d.hofstedeNote}
          </div>
        </div>
      </div>
      <button class="quiz-next-btn" onclick="Module4.next()">
        ${isLast ? 'See Results' : 'Next Dilemma →'}
      </button>
    `;
  },

  next() {
    this.currentIndex++;
    if (this.currentIndex >= this.dilemmas.length) {
      this.showResults();
    } else {
      this.showDilemma(this.currentIndex);
      window.scrollTo({ top: document.getElementById('dilemma-card-area').offsetTop - 80, behavior: 'smooth' });
    }
  },

  showResults() {
    const total = this.dilemmas.length;
    const pct = Math.round((this.score / total) * 100);
    const grade = pct >= 80
      ? 'Strong cultural awareness — you are well-prepared for Hungarian business.'
      : pct >= 60 ? 'Good foundation — review the explanations for the dilemmas you missed.'
      : 'Keep studying — revisit Module 1 and the Do\'s & Don\'ts sections.';

    // Save progress
    const topicBreakdown = {};
    this.answers.forEach(a => {
      const t = a.dilemma.topic;
      if (!topicBreakdown[t]) topicBreakdown[t] = { correct: 0, total: 0 };
      topicBreakdown[t].total++;
      if (a.isCorrect) topicBreakdown[t].correct++;
    });
    API.saveProgress('module4', {
      score: this.score, total, pct, topicBreakdown, aiGenerated: this.aiGenerated
    });

    document.getElementById('dilemma-progress-bar').style.width = '100%';
    document.getElementById('dilemma-progress-label').innerHTML =
      `Completed — ${this.score}/${total} correct`;

    const breakdown = this.answers.map((a, i) => `
      <div class="breakdown-item">
        <span class="breakdown-icon">${a.isCorrect ? '✅' : '❌'}</span>
        <div>
          <div class="breakdown-q">Dilemma ${i + 1}: ${a.dilemma.topic}</div>
          <div class="breakdown-a">You chose: "${a.dilemma.options[a.chosen]}"</div>
          ${!a.isCorrect
            ? `<div class="breakdown-correct-a">Correct: "${a.dilemma.options[a.dilemma.correct]}"</div>`
            : ''}
        </div>
      </div>
    `).join('');

    document.getElementById('dilemma-card-area').innerHTML = `
      <div class="quiz-summary">
        <div class="summary-score-ring">
          <span class="score-num">${this.score}</span>
          <span class="score-denom">/ ${total}</span>
        </div>
        <h3>${grade}</h3>
        <p>You answered ${this.score} out of ${total} dilemmas correctly (${pct}%).</p>
        <div class="summary-breakdown">
          <h4>Dilemma Breakdown</h4>
          ${breakdown}
        </div>
        <button class="restart-btn" onclick="Module4.restart()">New Dilemmas</button>
      </div>
    `;
  },

  restart() {
    document.getElementById('module-container').innerHTML = this.render();
    this.init();
  },

  _shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

};
