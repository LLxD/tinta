# Contributing to tinta

Thanks for your interest in improving tinta! We welcome contributions of all kinds:

- **New themes.** Add a `.css` file under `themes/` and update `index.html` to display it.
- **Style fixes or additions.** `tinta.css` should remain class‑free and lightweight.
- **Documentation.** Clarify usage, theming, or examples.

## How to contribute

1. Fork the repository and create a branch for your work.
2. [x] Make your changes (add a theme file, update docs, etc.).
3. [x] Ensure `index.html` renders correctly with your theme.
4. [x] Submit a pull request with a clear description of your changes.

### Theme guidelines

- Use CSS custom properties; do not redefine element styles directly
environmentally scoped to the `.dark` class or a named theme class.
- Keep names descriptive and avoid duplicating existing themes.

### Code style

- Keep `tinta.css` readable and organized with comments separating sections.
- Avoid adding JavaScript except in the demo page.

We appreciate your help! If you have any questions, open an issue.
