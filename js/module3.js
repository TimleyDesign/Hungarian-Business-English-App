/**
 * Module 3 — Simulate a Conversation
 * Supports Gemini AI mode (when API key is set) and scripted fallback mode.
 */

const Module3 = {

  activeScenario: null,
  exchangeIndex: 0,
  waitingForUser: false,
  conversationHistory: [],

  render() {
    this.activeScenario = null;
    this.exchangeIndex = 0;
    this.conversationHistory = [];
    return this._renderScenarioSelect();
  },

  _renderScenarioSelect() {
    const hasKey = API.hasKey();
    const modeNote = hasKey
      ? '<span style="color:#2d6a4f; font-weight:600;">&#10003; AI mode active — Gemini will respond dynamically.</span>'
      : '<span style="color:var(--muted);">Scripted mode — <a href="#" onclick="App.openApiModal(); return false;" style="color:var(--navy);">Add API key</a> for AI-powered conversations.</span>';

    const cards = KB.module3.scenarios.map(s => `
      <div class="scenario-card" onclick="Module3.startScenario('${s.id}')">
        <div class="scenario-icon">${s.icon}</div>
        <div class="scenario-title">${s.title}</div>
        <div class="scenario-desc">${s.description}</div>
      </div>
    `).join('');

    return `
      <div class="module-header">
        <h2>Module 3 — Simulate a Conversation</h2>
        <p>Choose a scenario and practise professional English in a realistic Hungarian business setting. ${modeNote}</p>
      </div>
      <div class="scenario-select">${cards}</div>
    `;
  },

  startScenario(scenarioId) {
    this.activeScenario = KB.module3.scenarios.find(s => s.id === scenarioId);
    this.exchangeIndex = 0;
    this.waitingForUser = false;
    this.conversationHistory = [];

    const container = document.getElementById('module-container');
    container.innerHTML = this._renderChat();

    setTimeout(() => this._showPartnerOpening(), 600);
  },

  _renderChat() {
    const s = this.activeScenario;
    const p = s.partner;
    const hasKey = API.hasKey();

    return `
      <div class="module-header">
        <h2>Module 3 — ${s.title}</h2>
        <p>${s.description}</p>
      </div>
      <div class="chat-wrapper">
        <div class="chat-panel">
          <div class="chat-panel-header">
            <div class="chat-avatar">${p.initials}</div>
            <div>
              <div class="chat-partner-name">${p.name}</div>
              <div class="chat-partner-title">${p.title}</div>
            </div>
            ${hasKey ? '<div class="ai-badge">&#10024; AI</div>' : ''}
            <button class="chat-back-btn" onclick="Module3.goBack()">&#8592; Scenarios</button>
          </div>

          <div class="chat-messages" id="chat-messages">
            <div style="text-align:center; color:var(--muted); font-size:0.85rem; padding:20px 0;">
              Starting conversation...
            </div>
          </div>

          <div class="suggestion-chips" id="suggestion-chips"></div>

          <div class="chat-input-area">
            <textarea
              class="chat-input"
              id="chat-input"
              placeholder="Type your professional response in English..."
              onkeydown="if(event.key==='Enter' && !event.shiftKey){ event.preventDefault(); Module3.sendMessage(); }"
              disabled
            ></textarea>
            <button class="chat-send-btn" id="chat-send-btn" onclick="Module3.sendMessage()" disabled>Send</button>
          </div>
        </div>

        <div class="feedback-panel">
          <div class="feedback-panel-header">
            <h4>Language Feedback</h4>
            <p>Feedback on your formality, grammar &amp; word choice.</p>
          </div>
          <div class="feedback-list" id="feedback-list">
            <div class="feedback-empty">Your language feedback will appear here after each message.</div>
          </div>
        </div>
      </div>
    `;
  },

  /* ============================================================
     OPENING — show first partner message
     ============================================================ */
  async _showPartnerOpening() {
    // Always use scripted opening to save API quota — AI kicks in from the first user reply
    const firstMsg    = this.activeScenario.exchanges[0].partnerMessage;
    const suggestions = this.activeScenario.exchanges[0].suggestions;
    this._appendPartnerMessage(firstMsg);
    this._enableInput(suggestions);
  },

  /* ============================================================
     SEND USER MESSAGE
     ============================================================ */
  async sendMessage() {
    if (!this.waitingForUser) return;

    const input = document.getElementById('chat-input');
    const userText = input.value.trim();
    if (!userText) return;

    this.waitingForUser = false;
    input.disabled = true;
    document.getElementById('chat-send-btn').disabled = true;
    document.getElementById('suggestion-chips').innerHTML = '';
    input.value = '';

    this._appendUserMessage(userText);

    if (API.hasKey()) {
      await this._handleAITurn(userText);
    } else {
      this._handleScriptedTurn(userText);
    }
  },

  /* ============================================================
     SCRIPTED MODE
     ============================================================ */
  _handleScriptedTurn(userText) {
    const feedback = this._analyseMessage(userText);
    this._showFeedback(feedback);

    this.exchangeIndex++;
    const exchanges = this.activeScenario.exchanges;

    if (this.exchangeIndex < exchanges.length) {
      setTimeout(() => {
        const next = exchanges[this.exchangeIndex];
        this._appendPartnerMessage(next.partnerMessage);
        this._enableInput(next.suggestions);
      }, 900);
    } else {
      setTimeout(() => this._endConversation(), 900);
    }
  },

  /* ============================================================
     AI MODE
     ============================================================ */
  async _handleAITurn(userText) {
    this.conversationHistory.push({ role: 'user', content: userText });

    const combinedSystem = this._buildSystemPrompt() + `

=== MANDATORY OUTPUT FORMAT ===
Your reply MUST have TWO parts separated by the exact marker below.

PART 1: Your in-character response as the Hungarian business partner (2-3 sentences, formal English only, directly responding to what the user just said).

PART 2: Start a new line with exactly the text FEEDBACK_JSON: then immediately a JSON object.

Example of the exact format you must use:
Thank you for your proposal. I would like to review the financial details before we proceed. Could you elaborate on the delivery timeline?
FEEDBACK_JSON:{"items":[{"type":"warning","label":"Avoid contractions","text":"You wrote \"don't\" — in Hungarian business communication always write \"do not\".","correction":"I do not believe this is feasible."},{"type":"good","label":"Formal register","text":"Your use of formal vocabulary is appropriate for this context.","correction":""}]}

Rules for FEEDBACK_JSON:
- "items" is an array of 1 to 3 objects
- "type" must be exactly "good", "tip", or "warning"
- "warning" = grammar error, contraction, or inappropriate formality
- "tip" = correct but could be more professional or more culturally appropriate for Hungary
- "good" = something genuinely well-phrased
- "correction" = the improved version of the user's sentence (required for warning/tip, empty string for good)
- Always reference Hungarian business culture in the "text" field where relevant`;

    this._showTypingIndicator();

    try {
      const rawReply = await this._callGemini(this.conversationHistory, combinedSystem);
      this._removeTypingIndicator();

      const feedbackMarker = 'FEEDBACK_JSON:';
      const markerIdx = rawReply.indexOf(feedbackMarker);

      let partnerReply = rawReply;
      let feedbackItems = [];

      if (markerIdx !== -1) {
        partnerReply = rawReply.slice(0, markerIdx).trim();
        try {
          const jsonStr = rawReply.slice(markerIdx + feedbackMarker.length).trim()
            .replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
          const start = jsonStr.indexOf('{');
          const end   = jsonStr.lastIndexOf('}');
          if (start !== -1 && end !== -1) {
            feedbackItems = JSON.parse(jsonStr.slice(start, end + 1)).items || [];
          }
        } catch (_) {
          feedbackItems = [{ type: 'good', label: 'Response sent', text: 'Your message was understood. Continue the conversation!', correction: '' }];
        }
      }

      if (!feedbackItems.length) {
        feedbackItems = this._analyseMessage(userText);
      }

      this.conversationHistory.push({ role: 'assistant', content: partnerReply });
      this._appendPartnerMessage(partnerReply);
      this._showFeedback(feedbackItems);

      this.exchangeIndex++;
      const shouldEnd = this.exchangeIndex >= 5 ||
        /thank you.*meeting|look forward.*collaboration|pleased to.*partnership|conversation.*complete/i.test(partnerReply);

      if (shouldEnd) {
        setTimeout(() => this._endConversation(), 800);
      } else {
        this._enableInput(null);
      }

    } catch (err) {
      this._removeTypingIndicator();
      // Show the actual error in the feedback panel
      const list = document.getElementById('feedback-list');
      if (list) {
        const placeholder = list.querySelector('.feedback-empty');
        if (placeholder) placeholder.remove();
        const is429 = err.message.includes('429') || err.message.toLowerCase().includes('quota');
        list.innerHTML += `
          <div class="feedback-item warning">
            <div class="feedback-item-label">AI Error — using scripted fallback</div>
            ${is429
              ? 'Gemini API quota reached. Tip: wait a minute and try again, or the daily limit (500 req) may be exceeded.'
              : err.message}
          </div>`;
        list.scrollTop = list.scrollHeight;
      }
      // Fall back to scripted responses
      this._handleScriptedTurn(userText);
    }
  },

  async _showAIMessage(systemPrompt, userInstruction, isOpening) {
    this._showTypingIndicator();
    const messages = document.getElementById('chat-messages');
    if (isOpening) messages.innerHTML = '';

    try {
      const reply = await this._callGemini(
        [{ role: 'user', content: userInstruction }],
        systemPrompt
      );
      this._removeTypingIndicator();
      this.conversationHistory.push({ role: 'assistant', content: reply });
      this._appendPartnerMessage(reply);
      this._enableInput(null);

    } catch (err) {
      this._removeTypingIndicator();
      const firstMsg = this.activeScenario.exchanges[0].partnerMessage;
      this._appendPartnerMessage(firstMsg);
      this._enableInput(this.activeScenario.exchanges[0].suggestions);
    }
  },

  /* ============================================================
     GEMINI API CALL (via shared api.js)
     ============================================================ */
  async _callGemini(messages, systemPrompt) {
    return await API.call(messages, systemPrompt, 600);
  },

  _buildSystemPrompt() {
    const s = this.activeScenario;
    const p = s.partner;
    return `You are ${p.name}, ${p.title}. You are in a real business conversation: "${s.title}".

YOUR CHARACTER:
- You are a senior Hungarian business professional communicating in formal English.
- You are formal, polite, hierarchical, detail-oriented, and relationship-focused.
- You respond DIRECTLY to what the other person just said — acknowledge their specific words.
- You use NO contractions, NO Hungarian words, NO casual language.
- Keep your reply to 2-3 sentences. Be realistic — sometimes press for details, sometimes show mild hesitation, sometimes agree with conditions.
- Never break character. Never mention you are an AI.

HUNGARIAN CULTURAL TRAITS TO REFLECT:
- High Uncertainty Avoidance (82): request precise timelines, written confirmations, detailed documentation
- Relationship-focused: reference trust, long-term partnership, mutual respect when appropriate
- Hierarchical: be formal until familiarity is explicitly established
- Indirect disagreement: never bluntly refuse — suggest alternatives or ask clarifying questions instead`;
  },

  /* ============================================================
     RULE-BASED FEEDBACK (scripted mode / fallback)
     ============================================================ */
  _analyseMessage(text) {
    const feedback = [];
    const lower = text.toLowerCase();
    const words = text.trim().split(/\s+/);

    // --- WARNINGS (highest priority) ---

    if (/\b(f+[a@]c*k|sh[i1]t|b[i1]tch|crap|damn)\b/.test(lower)) {
      return [{ type: 'warning', label: 'Inappropriate language',
        text: 'Profanity will immediately and permanently destroy your credibility in Hungarian business culture, which prizes formal restraint and professional composure (Hofstede Indulgence: HU 31).',
        correction: 'Please rephrase your message using formal, respectful language.' }];
    }

    if (/ i /.test(' ' + text + ' ') && !/\bI\b/.test(text.replace(/^I/, ''))) {
      feedback.push({ type: 'warning', label: 'Capitalise "I"',
        text: 'In written English, the pronoun "I" is always capitalised. This is a basic rule that affects your credibility.',
        correction: text.replace(/ i /g, ' I ').replace(/^i /, 'I ') });
    }

    const contractionMap = {
      "don't":"do not","doesn't":"does not","can't":"cannot","won't":"will not",
      "i'm":"I am","we're":"we are","it's":"it is","that's":"that is",
      "i've":"I have","i'll":"I will","we'll":"we will","isn't":"is not",
      "aren't":"are not","didn't":"did not","wouldn't":"would not","couldn't":"could not"
    };
    const foundContractions = Object.entries(contractionMap).filter(([c]) => lower.includes(c));
    if (foundContractions.length) {
      let fixed = text;
      foundContractions.forEach(([c, f]) => { fixed = fixed.replace(new RegExp(c, 'gi'), f); });
      feedback.push({ type: 'warning', label: 'Avoid contractions',
        text: `Hungarian business correspondence uses full written forms — contractions signal informality and lack of preparation. Replace: ${foundContractions.map(([c,f]) => `"${c}" → "${f}"`).join(', ')}.`,
        correction: fixed });
    }

    // --- TIPS ---

    const informalMap = {
      'yeah':   ['Yes / Certainly',             'Hungarian professionals expect formal affirmatives. "Yeah" signals disengagement.'],
      'okay':   ['Certainly / That is acceptable', 'Replace with a formal affirmative suited to the Hungarian business register.'],
      'sure':   ['Certainly / Of course',        '"Sure" is too casual — Hungarian culture values precise, formal language.'],
      'thanks': ['Thank you / I appreciate',     'In formal correspondence, always write "Thank you" in full — never "thanks".'],
      'gonna':  ['going to',                     'Slang forms are never acceptable in written or spoken business English.'],
      'wanna':  ['would like to',                '"Wanna" is slang — use "would like to" for a professional register.'],
      'i want': ['I would like to',              '"I want" sounds demanding. Hungarian culture favours indirect, polite requests — use "I would like to".'],
      'asap':   ['as soon as possible / by [date]', 'Abbreviations like "ASAP" are too informal. Hungarian professionals prefer specific dates.'],
      'no problem': ['Certainly / That is perfectly acceptable', '"No problem" is too casual for a formal Hungarian business context.'],
    };
    for (const [word, [replacement, reason]] of Object.entries(informalMap)) {
      if (lower.includes(word)) {
        const fixed = text.replace(new RegExp(word, 'gi'), replacement);
        feedback.push({ type: 'tip', label: 'Word choice',
          text: `${reason} Replace "${word}" with "${replacement}".`,
          correction: fixed });
        break;
      }
    }

    if (words.length < 8 && feedback.length === 0) {
      feedback.push({ type: 'tip', label: 'Response too short',
        text: 'In Hungarian business culture, brief responses signal disinterest or lack of preparation. A strong response has three parts: (1) acknowledge the partner\'s point, (2) state your position clearly, (3) propose a next step.',
        correction: 'Thank you for raising that point. I would like to [your position]. I propose we [next step] — I will follow up in writing today.' });
    }

    if (/\bargue\b|\bdisagree\b|\byou are wrong\b|\bthat.s wrong\b/.test(lower)) {
      feedback.push({ type: 'warning', label: 'Too confrontational',
        text: 'Direct confrontation is considered disrespectful in Hungarian business culture. Never argue or disagree bluntly — introduce an alternative view diplomatically, for example: "With respect, I would like to draw attention to a different perspective."',
        correction: text.replace(/\bargue\b/i, 'respectfully raise a concern').replace(/\bdisagree\b/i, 'see this differently') });
    }

    if (/\bsoon\b/.test(lower)) {
      feedback.push({ type: 'tip', label: 'Vague timeline',
        text: 'Hungarians have high Uncertainty Avoidance (score 82) — they strongly prefer precise timelines. Vague words like "soon" create distrust.',
        correction: text.replace(/\bsoon\b/i, 'within three business days') });
    }

    if (/\bi think\b/.test(lower)) {
      feedback.push({ type: 'tip', label: 'Avoid hedging',
        text: '"I think" weakens your position. Hungarian business culture respects confident, well-prepared speakers — state your position directly.',
        correction: text.replace(/\bi think\b/i, 'I am confident that') });
    }

    // --- GOOD (only if no warnings/tips found) ---

    if (!feedback.length) {
      const goodPatterns = [
        [/i would like to/i,              '"I would like to" is appropriately indirect and formal — well suited to the Hungarian professional register.'],
        [/certainly|that is acceptable/i, 'Strong formal affirmative — this signals respect and preparation to a Hungarian partner.'],
        [/i look forward to/i,            '"I look forward to" is a professional closing phrase — highly appropriate in Hungarian business correspondence.'],
        [/mutually beneficial/i,          'Framing outcomes as "mutually beneficial" resonates strongly in Hungarian long-term relationship-oriented business culture.'],
        [/provided that/i,                '"Provided that" is the correct formal structure for conditional proposals — culturally appropriate and precise.'],
        [/long.term (partnership|relationship)/i, 'Referencing long-term commitment appeals directly to Hungarian values of loyalty and relationship-building.'],
        [/i propose|i suggest/i,          '"I propose / I suggest" is measured and professional — it shows initiative without being aggressive.'],
        [/\bdear\b/i,                     '"Dear [Name]" is the correct and expected salutation in all Hungarian formal business correspondence.'],
        [/thank you for/i,                'Opening with thanks is a strong politeness marker — valued in the formal, relationship-focused Hungarian business culture.'],
      ];
      for (const [pattern, msg] of goodPatterns) {
        if (pattern.test(text)) { feedback.push({ type: 'good', label: 'Strong phrasing', text: msg, correction: '' }); break; }
      }
    }

    if (!feedback.length) {
      feedback.push({ type: 'good', label: 'Appropriate register',
        text: 'Your message uses a formal, professional register — this is exactly what Hungarian business culture expects. Well done.',
        correction: '' });
    }

    return feedback;
  },

  /* ============================================================
     UI HELPERS
     ============================================================ */
  _appendPartnerMessage(text) {
    const s = this.activeScenario;
    const messages = document.getElementById('chat-messages');
    const placeholder = messages.querySelector('div[style*="Starting"]');
    if (placeholder) placeholder.remove();

    messages.innerHTML += `
      <div class="msg partner-msg">
        <div>
          <div class="msg-sender">${s.partner.name}</div>
          <div class="msg-bubble">${this._escapeHtml(text)}</div>
        </div>
      </div>
    `;
    this._scrollMessages();
  },

  _appendUserMessage(text) {
    const messages = document.getElementById('chat-messages');
    messages.innerHTML += `
      <div class="msg user-msg">
        <div>
          <div class="msg-sender">You</div>
          <div class="msg-bubble">${this._escapeHtml(text)}</div>
        </div>
      </div>
    `;
    this._scrollMessages();
  },

  _showTypingIndicator() {
    const messages = document.getElementById('chat-messages');
    const s = this.activeScenario;
    messages.innerHTML += `
      <div class="msg partner-msg" id="typing-indicator">
        <div>
          <div class="msg-sender">${s.partner.name}</div>
          <div class="msg-bubble">
            <span class="typing-dots"><span></span><span></span><span></span></span>
          </div>
        </div>
      </div>
    `;
    this._scrollMessages();
  },

  _removeTypingIndicator() {
    const el = document.getElementById('typing-indicator');
    if (el) el.remove();
  },

  _enableInput(suggestions) {
    this.waitingForUser = true;
    const input = document.getElementById('chat-input');
    const btn   = document.getElementById('chat-send-btn');
    const chips = document.getElementById('suggestion-chips');

    input.disabled = false;
    btn.disabled   = false;
    input.focus();

    if (suggestions && suggestions.length) {
      chips.innerHTML = suggestions.map((s, i) => `
        <button class="suggestion-chip" onclick="Module3.useSuggestion(${i})" title="${s}">Suggestion ${i + 1}</button>
      `).join('');
      chips.dataset.suggestions = JSON.stringify(suggestions);
    } else {
      chips.innerHTML = '';
    }
  },

  useSuggestion(index) {
    const suggestions = JSON.parse(document.getElementById('suggestion-chips').dataset.suggestions || '[]');
    if (suggestions[index]) {
      document.getElementById('chat-input').value = suggestions[index];
      document.getElementById('chat-input').focus();
    }
  },

  _showFeedback(items) {
    const list = document.getElementById('feedback-list');
    if (!list) return;
    const placeholder = list.querySelector('.feedback-empty');
    if (placeholder) placeholder.remove();

    list.innerHTML += `<div style="font-size:0.72rem; font-weight:700; text-transform:uppercase; letter-spacing:0.07em; color:var(--muted); padding:8px 0 4px;">Message ${this.exchangeIndex + 1}</div>`;
    items.forEach(fb => {
      const correctionHtml = fb.correction
        ? `<div class="feedback-correction"><strong>Better:</strong> "${fb.correction}"</div>`
        : '';
      list.innerHTML += `
        <div class="feedback-item ${fb.type}">
          <div class="feedback-item-label">${fb.label}</div>
          ${fb.text}${correctionHtml}
        </div>
      `;
    });
    list.scrollTop = list.scrollHeight;
  },

  _endConversation() {
    // Save progress
    const allFeedback = document.querySelectorAll('#feedback-list .feedback-item');
    const warnings = [], tips = [], goods = [];
    allFeedback.forEach(el => {
      const label = el.querySelector('.feedback-item-label')?.textContent || '';
      if (el.classList.contains('warning')) warnings.push(label);
      else if (el.classList.contains('tip')) tips.push(label);
      else goods.push(label);
    });
    API.saveProgress('module3', {
      scenario: this.activeScenario.title,
      aiGenerated: API.hasKey(),
      warnings, tips, goods
    });

    const messages = document.getElementById('chat-messages');
    messages.innerHTML += `
      <div style="text-align:center; padding:20px 10px;">
        <div style="display:inline-block; background:var(--cream); border:1px solid var(--border); border-radius:10px; padding:16px 24px; font-size:0.9rem; color:var(--text);">
          <strong style="display:block; margin-bottom:6px; color:var(--green);">&#10003; Conversation Complete</strong>
          Review your language feedback in the panel on the right.
        </div>
      </div>
    `;
    document.getElementById('suggestion-chips').innerHTML = `
      <button class="suggestion-chip" onclick="Module3.goBack()" style="background:var(--navy); color:white; border-color:var(--navy);">&#8592; Choose Another Scenario</button>
    `;
    document.getElementById('chat-input').placeholder = 'Conversation ended.';
    this._scrollMessages();
  },

  goBack() {
    this.activeScenario = null;
    this.exchangeIndex = 0;
    this.conversationHistory = [];
    document.getElementById('module-container').innerHTML = this._renderScenarioSelect();
  },

  _scrollMessages() {
    const msgs = document.getElementById('chat-messages');
    if (msgs) msgs.scrollTop = msgs.scrollHeight;
  },

  _escapeHtml(str) {
    return (str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/\n/g,'<br>');
  }

};
