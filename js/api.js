/**
 * Shared API utility — Gemini + Progress Tracking
 */
const API = {

  /* ============================================================
     GEMINI API
     ============================================================ */

  async detectModel(apiKey) {
    const CACHE_VERSION = '3'; // increment when preferred list changes
    const cached  = localStorage.getItem('gemini_model');
    const version = localStorage.getItem('gemini_model_v');
    if (cached && version === CACHE_VERSION) return cached;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
    );
    if (!res.ok) throw new Error('Could not fetch available models.');

    const data = await res.json();
    const available = (data.models || [])
      .filter(m => m.supportedGenerationMethods?.includes('generateContent'))
      .map(m => m.name.replace('models/', ''));

    // Ordered by free-tier quota (highest first)
    const preferred = [
      'gemini-2.0-flash-lite',
      'gemini-2.0-flash',
      'gemini-1.5-flash',
      'gemini-1.5-flash-latest',
      'gemini-1.5-flash-8b',
      'gemini-2.5-flash',
      'gemini-1.5-pro',
      'gemini-pro',
      'gemini-1.0-pro'
    ];
    const best = preferred.find(p => available.includes(p)) || available[0];
    if (!best) throw new Error('No compatible Gemini model found.');

    localStorage.setItem('gemini_model', best);
    localStorage.setItem('gemini_model_v', CACHE_VERSION);
    return best;
  },

  async call(messages, systemPrompt, maxTokens = 2000) {
    const apiKey = localStorage.getItem('claude_api_key');
    if (!apiKey) throw new Error('No API key configured.');

    const geminiMessages = messages.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    const body = JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: geminiMessages,
      generationConfig: { maxOutputTokens: maxTokens }
    });

    // Try up to 3 different models, moving to the next on quota/model errors
    const modelsToTry = await this._getCandidateModels(apiKey);

    for (let i = 0; i < modelsToTry.length; i++) {
      const model = modelsToTry[i];
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        { method: 'POST', headers: { 'Content-Type': 'application/json' }, body }
      );

      if (response.ok) {
        // Cache the working model
        localStorage.setItem('gemini_model', model);
        localStorage.setItem('gemini_model_v', '3');
        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) throw new Error('Empty or blocked response from Gemini API.');
        return text;
      }

      const status = response.status;
      // On quota (429) or model-not-found (404/400), try next model
      if (status === 429 || status === 404 || status === 400) {
        localStorage.removeItem('gemini_model');
        localStorage.removeItem('gemini_model_v');
        continue;
      }

      // Other errors (401 auth, 500 server) — no point retrying
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error?.message || `API error ${status}`);
    }

    throw new Error('All available Gemini models returned quota errors (429). Please try again tomorrow or create a new API project.');
  },

  async _getCandidateModels(apiKey) {
    // If we have a cached working model, try it first
    const cached  = localStorage.getItem('gemini_model');
    const version = localStorage.getItem('gemini_model_v');
    const preferred = [
      'gemini-2.0-flash-lite',
      'gemini-2.0-flash',
      'gemini-1.5-flash',
      'gemini-1.5-flash-8b',
      'gemini-2.5-flash',
      'gemini-1.5-pro',
    ];
    if (cached && version === '3') {
      // Put cached model first, then the rest as fallbacks
      return [cached, ...preferred.filter(m => m !== cached)];
    }
    // No valid cache — return full preferred list
    return preferred;
  },

  hasKey() {
    return !!localStorage.getItem('claude_api_key');
  },

  /* ============================================================
     PROGRESS TRACKING
     ============================================================ */

  _load() {
    try {
      return JSON.parse(
        localStorage.getItem('hbec_progress') ||
        '{"module2":[],"module3":[],"module4":[]}'
      );
    } catch {
      return { module2: [], module3: [], module4: [] };
    }
  },

  saveProgress(module, data) {
    const progress = this._load();
    if (!progress[module]) progress[module] = [];
    progress[module].push({ ...data, date: new Date().toISOString() });
    // Keep last 50 sessions per module
    if (progress[module].length > 50) {
      progress[module] = progress[module].slice(-50);
    }
    localStorage.setItem('hbec_progress', JSON.stringify(progress));
  },

  loadProgress() {
    return this._load();
  },

  clearProgress() {
    localStorage.removeItem('hbec_progress');
  }

};
