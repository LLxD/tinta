class TintaHeader extends HTMLElement {
  constructor() {
    super();
    this.pathPrefix = this.getAttribute('path-prefix') || '';
    this.title = this.getAttribute('title') || 'tinta';
    this.subtitle = this.getAttribute('subtitle') || 'A minimalist, classless CSS collection';
  }

  connectedCallback() {
    this.render();
    this.setupLogic();
  }

  render() {
    this.innerHTML = `
      <style>
        #dark-mode-toggle {
          width: 38px;
          height: 38px;
          padding: 0;
          margin: 0;
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        #dark-mode-toggle svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          fill: none;
          stroke-width: 2;
          display: block;
        }
        /* Keep select height consistent with button */
        .controls select {
          height: 38px;
          padding-top: 0;
          padding-bottom: 0;
          margin: 0;
          min-width: 120px;
          vertical-align: middle;
        }
        .controls {
          display: flex;
          align-items: center;
        }
        .controls .flex {
          align-items: center;
        }
      </style>
      <header>
        <div class="flex">
          <h1><a href="${this.pathPrefix}index.html">${this.title}</a></h1>
          <p>${this.subtitle}</p>
        </div>
        
        <nav>
          <ul class="nav-links">
            <li><a href="${this.pathPrefix}index.html">Home</a></li>
            <li><a href="${this.pathPrefix}examples/forms.html">Forms</a></li>
            <li><a href="${this.pathPrefix}examples/utils.html">Utils</a></li>
            <li><a href="${this.pathPrefix}examples/animations.html">Animations</a></li>
          </ul>
        </nav>

        <div class="controls flex gap-4">
          <button id="dark-mode-toggle" class="btn btn-outline rounded" title="Toggle Dark Mode">
            <span id="dark-mode-icon">
              <!-- State set by JS -->
              <svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            </span>
          </button>
          
          <div class="flex gap-2">
            <label for="theme-select" class="m-0">Theme</label>
            <select id="theme-select">
              <option value="default">Default</option>
              <option value="ocean">Ocean</option>
              <option value="mint">Mint</option>
              <option value="nord">Nord</option>
              <option value="sunset">Sunset</option>
              <option value="cyberpunk">Cyberpunk</option>
              <option value="catppuccin">Catppuccin</option>
              <option value="lavender">Lavender</option>
            </select>
          </div>
          
          <div class="flex gap-2">
            <label for="font-select" class="m-0">Font</label>
            <select id="font-select">
              <option value="default">Default</option>
              <option value="inter">Inter</option>
              <option value="fira">Fira</option>
              <option value="poppins">Poppins</option>
              <option value="space">Space</option>
              <option value="outfit">Outfit</option>
              <option value="raleway">Raleway</option>
              <option value="ibm">IBM Plex</option>
              <option value="atkinson">Atkinson</option>
              <option value="crimson">Crimson</option>
            </select>
          </div>
        </div>
      </header>
    `;
  }

  setupLogic() {
    const themeSelect = this.querySelector('#theme-select');
    const fontSelect = this.querySelector('#font-select');
    const tintaThemeLink = document.getElementById('tinta-theme');
    const darkModeToggle = this.querySelector('#dark-mode-toggle');
    const darkModeIcon = this.querySelector('#dark-mode-icon');

    const savedTheme = localStorage.getItem('tinta-theme') || 'default';
    const savedFont = localStorage.getItem('tinta-font') || 'default';
    const savedDarkMode = localStorage.getItem('tinta-dark-mode');
    
    let isDarkMode = savedDarkMode === 'true';
    if (savedDarkMode === null) {
      isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    
    themeSelect.value = savedTheme;
    fontSelect.value = savedFont;
    
    // Initial application
    this.applyTheme(savedTheme, tintaThemeLink, themeSelect);
    this.applyFont(savedFont);
    this.setDarkMode(isDarkMode, darkModeIcon);
    
    themeSelect.addEventListener('change', () => {
      this.applyTheme(themeSelect.value, tintaThemeLink, themeSelect);
    });
    
    fontSelect.addEventListener('change', () => {
      this.applyFont(fontSelect.value);
    });

    darkModeToggle.addEventListener('click', () => {
      const currentIsDark = document.documentElement.classList.contains('dark');
      this.setDarkMode(!currentIsDark, darkModeIcon);
    });
  }

  setDarkMode(isDark, darkModeIcon) {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      if (darkModeIcon) {
        darkModeIcon.innerHTML = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
      }
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      if (darkModeIcon) {
        darkModeIcon.innerHTML = `<svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
      }
    }
    localStorage.setItem('tinta-dark-mode', isDark);
  }

  applyTheme(theme, tintaThemeLink, themeSelect) {
    const themeClasses = ['ocean', 'mint', 'nord', 'sunset', 'cyberpunk', 'catppuccin', 'lavender'];
    document.documentElement.classList.remove(...themeClasses);
    
    if (tintaThemeLink) {
      if (theme === 'default') {
        tintaThemeLink.href = `${this.pathPrefix}styles/tinta.css`;
      } else {
        tintaThemeLink.href = `${this.pathPrefix}styles/themes/${theme}.css`;
      }
    }
    
    if (theme !== 'default') {
      document.documentElement.classList.add(theme);
    }
    
    localStorage.setItem('tinta-theme', theme);
  }

  applyFont(font) {
    const fontClasses = ['font-inter', 'font-fira', 'font-poppins', 'font-space', 'font-outfit', 'font-raleway', 'font-ibm', 'font-atkinson', 'font-crimson'];
    document.documentElement.classList.remove(...fontClasses);
    if (font !== 'default') {
      document.documentElement.classList.add(`font-${font}`);
    }
    localStorage.setItem('tinta-font', font);
  }
}

customElements.define('tinta-header', TintaHeader);
