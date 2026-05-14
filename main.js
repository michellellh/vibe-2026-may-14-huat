/**
 * Theme Toggle Web Component
 */
class ThemeToggle extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        const button = document.createElement('button');
        button.setAttribute('aria-label', 'Toggle Dark Mode');
        
        const style = document.createElement('style');
        style.textContent = `
            button {
                position: fixed;
                top: 25px;
                right: 25px;
                background: var(--card-bg);
                border: 2px solid var(--accent-color);
                color: var(--text-color);
                padding: 12px;
                border-radius: 50%;
                width: 60px;
                height: 60px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.8rem;
                box-shadow: var(--card-shadow);
                transition: transform 0.2s ease, background-color 0.3s ease;
                z-index: 1000;
            }
            button:hover {
                transform: scale(1.1);
            }
        `;

        shadow.appendChild(style);
        shadow.appendChild(button);
        this.updateIcon(button);

        button.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            this.updateIcon(button);
        });
    }

    updateIcon(button) {
        const theme = document.documentElement.getAttribute('data-theme') || 'light';
        button.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}
customElements.define('theme-toggle', ThemeToggle);

// Theme Initialization
(function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', initialTheme);
})();

class LottoGenerator extends HTMLElement {
  constructor() {
    super();
    this.currentNumbers = [];
    const shadow = this.attachShadow({ mode: 'open' });

    const wrapper = document.createElement('div');
    wrapper.setAttribute('class', 'lotto-generator');

    const luckySymbol = document.createElement('div');
    luckySymbol.setAttribute('class', 'lucky-symbol');
    luckySymbol.textContent = '福';

    const title = document.createElement('h2');
    title.textContent = 'Prosperity Toto (Huat Ah!)';

    const numbersContainer = document.createElement('div');
    numbersContainer.setAttribute('class', 'numbers');

    const controls = document.createElement('div');
    controls.setAttribute('class', 'controls');

    const huatButton = document.createElement('button');
    huatButton.setAttribute('class', 'huat-button');
    huatButton.textContent = 'Huat Ah! (Generate)';
    huatButton.addEventListener('click', () => this.generateNumbers(numbersContainer));

    const audioControls = document.createElement('div');
    audioControls.setAttribute('class', 'audio-controls');

    const langSelect = document.createElement('select');
    langSelect.setAttribute('aria-label', 'Select Language');
    const languages = [
        { value: 'zh-CN', label: 'Mandarin (普通话)' },
        { value: 'zh-nan', label: 'Teochew (潮州话)' },
        { value: 'en', label: 'English' }
    ];
    languages.forEach(lang => {
        const option = document.createElement('option');
        option.value = lang.value;
        option.textContent = lang.label;
        langSelect.appendChild(option);
    });
    langSelect.value = localStorage.getItem('tts-lang') || 'zh-CN';
    langSelect.addEventListener('change', () => {
        localStorage.setItem('tts-lang', langSelect.value);
    });

    const speakButton = document.createElement('button');
    speakButton.setAttribute('class', 'secondary-button');
    speakButton.textContent = '🔊 Listen to Luck';
    speakButton.addEventListener('click', () => this.speakNumbers(langSelect.value));

    audioControls.appendChild(langSelect);
    audioControls.appendChild(speakButton);

    controls.appendChild(huatButton);
    controls.appendChild(audioControls);

    wrapper.appendChild(luckySymbol);
    wrapper.appendChild(title);
    wrapper.appendChild(numbersContainer);
    wrapper.appendChild(controls);

    const style = document.createElement('style');
    style.textContent = `
      .lotto-generator {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 50px;
        background-color: var(--card-bg);
        border: 25px solid transparent;
        border-image-source: var(--flower-border);
        border-image-slice: 40;
        border-image-repeat: round;
        border-radius: 30px;
        box-shadow: var(--card-shadow);
        transition: all 0.3s ease;
        max-width: 550px;
        width: 100%;
        box-sizing: border-box;
      }
      .lucky-symbol {
        font-size: 4rem;
        color: var(--primary-color);
        margin-bottom: 10px;
        font-weight: bold;
        text-shadow: 0 0 10px var(--accent-color);
      }
      h2 {
        margin: 0 0 40px 0;
        font-size: 2rem;
        font-weight: 800;
        text-align: center;
        color: var(--primary-color);
      }
      .numbers {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 20px;
        margin-bottom: 40px;
      }
      .number {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 70px;
        height: 70px;
        border-radius: 50%;
        background-color: var(--primary-color);
        color: #fff;
        font-size: 2rem;
        font-weight: 900;
        box-shadow: 0 5px 15px oklch(0.5 0.2 25 / 0.3);
        border: 4px solid var(--accent-color);
        animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) backwards;
      }
      @keyframes popIn {
        0% { transform: scale(0) rotate(-180deg); opacity: 0; }
        100% { transform: scale(1) rotate(0); opacity: 1; }
      }
      .controls {
        display: flex;
        flex-direction: column;
        gap: 20px;
        width: 100%;
      }
      .audio-controls {
        display: flex;
        flex-direction: column;
        gap: 15px;
        width: 100%;
      }
      select {
        padding: 15px;
        font-size: 1.2rem;
        border-radius: 15px;
        border: 3px solid var(--accent-color);
        background: var(--card-bg);
        color: var(--text-color);
        font-weight: bold;
        cursor: pointer;
      }
      button {
        padding: 20px;
        border: none;
        border-radius: 20px;
        background-color: var(--primary-color);
        color: #fff;
        cursor: pointer;
        font-size: 1.5rem;
        font-weight: 900;
        box-shadow: 0 8px 20px oklch(0 0 0 / 0.2);
        transition: all 0.2s ease;
      }
      .huat-button {
        background: linear-gradient(135deg, var(--primary-color), oklch(0.4 0.2 25));
        border-bottom: 6px solid oklch(0.3 0.2 25);
      }
      button.secondary-button {
        background-color: var(--card-bg);
        color: var(--primary-color);
        border: 4px solid var(--primary-color);
      }
      button:hover {
        transform: translateY(-4px);
        filter: brightness(1.1);
      }
      button:active {
        transform: translateY(2px);
        box-shadow: 0 4px 10px oklch(0 0 0 / 0.2);
      }
    `;

    shadow.appendChild(style);
    shadow.appendChild(wrapper);
    this.generateNumbers(numbersContainer);
  }

  generateNumbers(container) {
    container.innerHTML = '';
    const numbers = new Set();
    while (numbers.size < 6) {
      numbers.add(Math.floor(Math.random() * 49) + 1);
    }
    this.currentNumbers = [...numbers].sort((a, b) => a - b);
    
    this.currentNumbers.forEach((number, index) => {
      const numberEl = document.createElement('div');
      numberEl.setAttribute('class', 'number');
      numberEl.style.animationDelay = `${index * 0.15}s`;
      numberEl.textContent = number;
      container.appendChild(numberEl);
    });
  }

  speakNumbers(lang) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    
    let text = "";
    let utteranceLang = lang;

    if (lang === 'en') {
        text = `Wishing you good luck! Your prosperity numbers are: ${this.currentNumbers.join(', ')}`;
    } else if (lang === 'zh-CN') {
        text = `祝您大吉大利！您的开奖号码是：${this.currentNumbers.join('，')}`;
    } else if (lang === 'zh-nan') {
        text = `祝你大吉大利！号数是：${this.currentNumbers.join('，')}`;
        utteranceLang = 'zh-TW'; 
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = utteranceLang;
    utterance.rate = 0.65; // Slower for older ears

    const voices = window.speechSynthesis.getVoices();
    if (lang === 'zh-nan') {
        const bestVoice = voices.find(v => v.lang === 'zh-TW' || v.lang === 'zh-nan') || 
                          voices.find(v => v.lang.includes('zh-TW')) ||
                          voices.find(v => v.lang.includes('zh-CN'));
        if (bestVoice) utterance.voice = bestVoice;
    } else {
        const bestVoice = voices.find(v => v.lang.startsWith(lang));
        if (bestVoice) utterance.voice = bestVoice;
    }

    window.speechSynthesis.speak(utterance);
  }
}

customElements.define('lotto-generator', LottoGenerator);
