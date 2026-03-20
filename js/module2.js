/**
 * Module 2 — Vocabulary & Phrases Quiz
 * Supports AI-generated questions (Gemini) and static fallback.
 */

const Module2 = {

  currentIndex: 0,
  score: 0,
  answers: [],
  answered: false,
  questions: [],
  aiGenerated: false,

  render() {
    this.currentIndex = 0;
    this.score = 0;
    this.answers = [];
    this.answered = false;
    this.aiGenerated = false;
    this.questions = [];
    return `
      <div class="module-header">
        <h2>Module 2 — Vocabulary &amp; Phrases Quiz</h2>
        <p>Test your professional English knowledge in a Hungarian business context. Answer each question and receive immediate feedback with an explanation.</p>
      </div>
      <div class="quiz-container">
        <div id="quiz-progress-wrap">
          <div class="quiz-progress-bar-wrap">
            <div class="quiz-progress-bar" id="quiz-progress-bar" style="width:0%"></div>
          </div>
          <div class="quiz-progress-label" id="quiz-progress-label">Loading questions...</div>
        </div>
        <div id="quiz-card-area">
          <div class="ai-loading-card">
            <div class="ai-loading-spinner"></div>
            <p id="quiz-loading-msg">${API.hasKey()
              ? 'Generating new quiz questions with AI...'
              : 'Loading question bank...'}</p>
          </div>
        </div>
      </div>
    `;
  },

  async init() {
    if (API.hasKey()) {
      try {
        await this._generateAIQuestions();
      } catch (e) {
        this._loadStaticQuestions();
      }
    } else {
      this._loadStaticQuestions();
    }
    this.showQuestion(0);
  },

  _loadStaticQuestions() {
    this.questions = this._shuffle([...KB.module2.questions]).slice(0, 10);
    this.aiGenerated = false;
  },

  async _generateAIQuestions() {
    const systemPrompt = `You are a quiz generator for a Dutch Commercial Economics student learning professional English through Hungarian business culture.

Generate exactly 10 quiz questions as a valid JSON array. Output ONLY the raw JSON array — no markdown, no code blocks, no explanation.

Each question must use one of these exact formats:

Multiple choice:
{"type":"mc","topic":"TOPIC","question":"QUESTION","options":["A","B","C","D"],"correct":0,"explanation":"EXPLANATION"}

Fill in the blank:
{"type":"fill","topic":"TOPIC","question":"Complete: 'sentence with ___ here'","answer":"word","alternatives":["word","synonym"],"explanation":"EXPLANATION"}

Rules:
- Exactly 7 multiple choice and 3 fill-in-the-blank
- Topics: Hungarian business communication formality, meeting etiquette, negotiation tactics, Hofstede dimensions (Power Distance HU:46 NL:38, Uncertainty Avoidance HU:82 NL:53, Indulgence HU:31 NL:68, Long-term Orientation HU:58 NL:67), professional English phrases, do's and don'ts
- Test practical knowledge for a Dutch professional working with Hungarian partners
- "correct" must be a valid index (0-3) pointing to the correct option
- Explanations must reference Hungarian vs Dutch cultural differences
- Vary difficulty: mix straightforward and nuanced questions
- Make questions different each time — do not repeat the same topics twice in a row`;

    const raw = await API.call(
      [{ role: 'user', content: 'Generate the 10 quiz questions now.' }],
      systemPrompt,
      2500
    );

    // Strip markdown code blocks if present
    const cleaned = raw.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const parsed = JSON.parse(cleaned);

    if (!Array.isArray(parsed) || parsed.length < 5) {
      throw new Error('Invalid AI response format');
    }

    this.questions = parsed.slice(0, 10);
    this.aiGenerated = true;
  },

  showQuestion(index) {
    this.answered = false;
    const q = this.questions[index];
    const total = this.questions.length;
    const pct = Math.round((index / total) * 100);
    const aiTag = this.aiGenerated
      ? '<span class="ai-generated-tag">✨ AI Generated</span>'
      : '';

    document.getElementById('quiz-progress-bar').style.width = pct + '%';
    document.getElementById('quiz-progress-label').innerHTML =
      `Question ${index + 1} of ${total} ${aiTag}`;

    const area = document.getElementById('quiz-card-area');
    area.innerHTML = q.type === 'mc' ? this._renderMC(q) : this._renderFill(q);
  },

  _renderMC(q) {
    const options = q.options.map((opt, i) => `
      <button class="mc-option" onclick="Module2.selectMC(this, ${i})">${opt}</button>
    `).join('');
    return `
      <div class="quiz-card">
        <span class="quiz-type-badge badge-mc">Multiple Choice</span>
        <div class="quiz-question">${this._formatQuestion(q.question)}</div>
        <div class="mc-options" id="mc-options">${options}</div>
        <div id="quiz-feedback-area"></div>
      </div>
    `;
  },

  _renderFill(q) {
    return `
      <div class="quiz-card">
        <span class="quiz-type-badge badge-fill">Fill in the Blank</span>
        <div class="quiz-question">${this._formatQuestion(q.question)}</div>
        <div class="fill-input-wrap">
          <input type="text" class="fill-input" id="fill-input"
            placeholder="Type your answer here..."
            onkeydown="if(event.key==='Enter') Module2.submitFill()" />
        </div>
        <button class="quiz-submit-btn" id="fill-submit-btn" onclick="Module2.submitFill()">Check Answer</button>
        <div id="quiz-feedback-area"></div>
      </div>
    `;
  },

  _formatQuestion(text) {
    return text.replace(/_+/g, '<span class="blank">___</span>').replace(/\n/g, '<br>');
  },

  selectMC(btn, index) {
    if (this.answered) return;
    this.answered = true;

    const q = this.questions[this.currentIndex];
    const isCorrect = index === q.correct;

    document.querySelectorAll('.mc-option').forEach((opt, i) => {
      opt.disabled = true;
      if (i === q.correct) opt.classList.add('correct');
      if (i === index && !isCorrect) opt.classList.add('incorrect');
    });

    this._recordAnswer(q, q.options[index], isCorrect);
    this._showFeedback(isCorrect, q);
  },

  submitFill() {
    if (this.answered) return;
    const input = document.getElementById('fill-input');
    const userVal = input.value.trim().toLowerCase();
    if (!userVal) return;

    this.answered = true;

    const q = this.questions[this.currentIndex];
    const isCorrect = q.alternatives
      ? q.alternatives.some(a => a.toLowerCase() === userVal)
      : q.answer.toLowerCase() === userVal;

    input.disabled = true;
    input.classList.add(isCorrect ? 'correct' : 'incorrect');
    document.getElementById('fill-submit-btn').disabled = true;

    this._recordAnswer(q, input.value.trim(), isCorrect);
    this._showFeedback(isCorrect, q);
  },

  _recordAnswer(q, userAnswer, isCorrect) {
    if (isCorrect) this.score++;
    this.answers.push({
      question: q.question,
      topic: q.topic || 'General',
      userAnswer,
      correctAnswer: q.type === 'mc' ? q.options[q.correct] : q.answer,
      isCorrect
    });
  },

  _showFeedback(isCorrect, q) {
    const area = document.getElementById('quiz-feedback-area');
    const isLast = this.currentIndex === this.questions.length - 1;
    area.innerHTML = `
      <div class="quiz-feedback ${isCorrect ? 'correct-fb' : 'incorrect-fb'}">
        <strong>${isCorrect ? '✓ Correct!' : '✗ Not quite'}</strong>
        ${q.explanation}
      </div>
      <button class="quiz-next-btn" onclick="Module2.nextQuestion()">
        ${isLast ? 'See Results' : 'Next Question →'}
      </button>
    `;
  },

  nextQuestion() {
    this.currentIndex++;
    if (this.currentIndex >= this.questions.length) {
      this.showSummary();
    } else {
      this.showQuestion(this.currentIndex);
    }
  },

  showSummary() {
    const total = this.questions.length;
    const pct   = Math.round((this.score / total) * 100);
    const grade = pct >= 80 ? 'Excellent work!'
      : pct >= 60 ? 'Good effort — review the explanations.'
      : 'Keep practising — review Module 1 culture guides.';

    // Save progress
    const topicBreakdown = {};
    this.answers.forEach(a => {
      if (!topicBreakdown[a.topic]) topicBreakdown[a.topic] = { correct: 0, total: 0 };
      topicBreakdown[a.topic].total++;
      if (a.isCorrect) topicBreakdown[a.topic].correct++;
    });
    API.saveProgress('module2', {
      score: this.score, total, pct, topicBreakdown, aiGenerated: this.aiGenerated
    });

    document.getElementById('quiz-progress-bar').style.width = '100%';
    document.getElementById('quiz-progress-label').innerHTML =
      `Completed — ${this.score}/${total} correct`;

    const breakdown = this.answers.map((a, i) => `
      <div class="breakdown-item">
        <span class="breakdown-icon">${a.isCorrect ? '✅' : '❌'}</span>
        <div>
          <div class="breakdown-q">Q${i + 1}: ${a.topic}</div>
          <div class="breakdown-a">Your answer: "${a.userAnswer}"</div>
          ${!a.isCorrect ? `<div class="breakdown-correct-a">Correct: "${a.correctAnswer}"</div>` : ''}
        </div>
      </div>
    `).join('');

    document.getElementById('quiz-card-area').innerHTML = `
      <div class="quiz-summary">
        <div class="summary-score-ring">
          <span class="score-num">${this.score}</span>
          <span class="score-denom">/ ${total}</span>
        </div>
        <h3>${grade}</h3>
        <p>You scored ${pct}% — ${this.score} out of ${total} questions correct.</p>
        <div class="summary-breakdown">
          <h4>Question Breakdown</h4>
          ${breakdown}
        </div>
        <button class="restart-btn" onclick="Module2.restart()">New Quiz</button>
      </div>
    `;
  },

  restart() {
    const container = document.getElementById('module-container');
    container.innerHTML = this.render();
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
