class TintaFooter extends HTMLElement {
  constructor() {
    super();
    this.pathPrefix = this.getAttribute('path-prefix') || '';
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.innerHTML = `
      <style>
        footer {
          margin-top: 4rem;
          padding: 2rem 0;
          border-top: 1px solid var(--border);
          background-color: var(--card);
        }
        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .footer-links {
          display: flex;
          gap: 1.5rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .footer-links a {
          text-decoration: none;
          color: var(--muted-foreground);
          font-size: 0.875rem;
          transition: color 0.2s;
        }
        .footer-links a:hover {
          color: var(--foreground);
        }
        .footer-info p {
          margin: 0;
          font-size: 0.875rem;
          color: var(--muted-foreground);
        }
      </style>
      <footer>
        <div class="container footer-content">
          <div class="footer-info">
            <p>&copy; 2026 <strong>tinta</strong>. Built with simplicity in mind.</p>
          </div>
          <ul class="footer-links">
            <li><a href="${this.pathPrefix}index.html">Home</a></li>
            <li><a href="${this.pathPrefix}examples/components.html">Components</a></li>
            <li><a href="${this.pathPrefix}examples/utils.html">Utils</a></li>
            <li><a href="https://github.com/LLxD/tinta" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          </ul>
        </div>
      </footer>
    `;
  }
}

customElements.define('tinta-footer', TintaFooter);
