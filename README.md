# tinta
## Usage

Prefer loading styles directly from the repository via jsDelivr (no cloning required).

Core stylesheet — recommended:

```html
<!-- from a branch, tag or specific release -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/llxd/tinta@main/styles/tinta.css">

<!-- request a minified copy by inserting .min before the extension -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/llxd/tinta@main/styles/tinta.min.css">
```

Utilities and themes work the same way:

```html
<!-- Extras bundle (includes utils, forms, typography and layout components) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/llxd/tinta@main/styles/extras.css">

<!-- Or load individual modules -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/llxd/tinta@main/styles/utils.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/llxd/tinta@main/styles/themes/ocean.css">
```

If you prefer, you can still copy the files into your project and import them locally instead of using the CDN.


### Extras & Modular Styles

`styles/extras.css` is an all-in-one bundle that imports:
- **`utils.css`** — Core utility classes for layouts, spacing, and shadows.
- **`forms.css`** — Form card layouts, form groups, and button variants (`.btn-primary`, `.btn-secondary`, `.btn-outline`).
- **`components.css`** — Extra UI components like headers, navigation links, and demo helpers.
- **`typography.css`** — Theme-specific font mappings and typography utility classes.
- **`animations.css`** — A set of modern, subtle animations (`.animate-up`, `.animate-scale`, etc.). Now supports natural pauses between loops (use `.animate-loop`).

### Typical classes included in Extras:

- **Cards** — `.card`, `.card-sm`, `.card-lg`, `.form-card`
- **Grids** — `.grid-2`, `.grid-3`, `.grid-4`, `.form-row`
- **Flexbox** — `.flex`, `.flex-col`, `.flex-between`, `.button-group`
- **Spacing** — `.p-4`, `.m-2`, `.mt-6`, etc.
- **Text** — `.text-center`, `.text-muted`, `.text-lg`, `.font-bold`, etc.
- **Buttons** — `.btn-primary`, `.btn-secondary`, `.btn-outline`
- **Animations** — `.animate`, `.animate-fade-in`, `.animate-up`, `.delay-1`, `.animate-spin`, `.animate-loop`, `.animate-spin-linear`
- **Other** — shadows, borders, rounded corners, visibility, overflow, and more

### Theming

`styles/tinta.css` defines a set of CSS custom properties on `:root`. Override them in your own stylesheet or add a theme class to switch themes.

```css
:root {
  --primary: rebeccapurple;
}

/* dark mode toggle */
/* overrides in styles/themes/dark.css */
``` 

You can find sample themes under [`styles/themes/`](./styles/themes).

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on adding new themes, improving styles, or fixing bugs. A demo page (`index.html`) is included and hosted via GitHub Pages so people can preview the available themes.
