/**
 * App — Main controller
 */

const App = {

  currentModule: 1,

  init() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => this.loadModule(parseInt(btn.dataset.module, 10)));
    });

    this._updateApiDot();
    this.loadModule(1);
  },

  loadModule(num) {
    this.currentModule = num;

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('active', parseInt(btn.dataset.module, 10) === num);
    });

    const container = document.getElementById('module-container');

    switch (num) {
      case 1:
        container.innerHTML = Module1.render();
        break;
      case 2:
        container.innerHTML = Module2.render();
        Module2.init();
        break;
      case 3:
        container.innerHTML = Module3.render();
        break;
      case 4:
        container.innerHTML = Module4.render();
        Module4.init();
        break;
      case 5:
        container.innerHTML = Module5.render();
        break;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  /* --- API Key Modal --- */
  openApiModal() {
    const modal = document.getElementById('api-modal');
    const input = document.getElementById('api-key-input');
    const existing = localStorage.getItem('claude_api_key') || '';
    input.value = existing ? '••••••••••••••••' : '';
    modal.style.display = 'flex';
    input.focus();
  },

  closeApiModal() {
    document.getElementById('api-modal').style.display = 'none';
  },

  saveApiKey() {
    const val = document.getElementById('api-key-input').value.trim();
    if (!val || val.startsWith('•')) {
      this.closeApiModal();
      return;
    }
    if (!val.startsWith('AIza')) {
      alert('That does not look like a valid Gemini API key. It should start with "AIza".');
      return;
    }
    localStorage.setItem('claude_api_key', val);
    this.closeApiModal();
    this._updateApiDot();
    // Reload module 3 if currently active so AI mode shows
    if (this.currentModule === 3) this.loadModule(3);
  },

  _updateApiDot() {
    const dot = document.getElementById('api-status-dot');
    if (!dot) return;
    const hasKey = !!localStorage.getItem('claude_api_key');
    dot.className = 'api-dot ' + (hasKey ? 'api-dot-on' : 'api-dot-off');
  }

};

// Close modal on backdrop click
document.addEventListener('click', e => {
  const modal = document.getElementById('api-modal');
  if (e.target === modal) App.closeApiModal();
});

document.addEventListener('DOMContentLoaded', () => App.init());
