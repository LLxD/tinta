# tinta
### A minimalist, classless CSS collection with shadcn-like styling.

`tinta` styles your native HTML elements automatically. No complex classes needed, just semantic HTML.

## 🚀 Quick Start

The fastest way to use `tinta` is via **jsDelivr CDN**. No build tools required!

### Installation via CDN

Choose your preferred method:

#### Option 1: Default Theme (Recommended)
Get the core styles with the default Zinc theme that auto-detects dark mode:
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/tinta.css">
```

#### Option 2: Specific Theme
Import a theme directly. It **automatically includes core styles**, so one import is all you need:
```html
<!-- Ocean theme with core styles included -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/themes/ocean.css">

<!-- Or use: cyberpunk | nord | sunset | catppuccin | lavender | mint -->
```

#### Option 3: Add Utilities & Components
For class-based helpers (buttons, cards, grids, animations), add the extras bundle:
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/extras.css">
```

### Your First Page

Copy and paste this minimal example to get started:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tinta Demo</title>
  <!-- Import theme + core styles -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/tinta.css">
  <!-- Optional: Add utilities & components -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/extras.css">
</head>
<body>
  <main class="container">
    <h1>Welcome to Tinta</h1>
    <p>No classes needed for semantic elements—they style automatically!</p>
    
    <div class="card">
      <h2>Styled by Default</h2>
      <p>Headings, paragraphs, buttons, and forms all look great out of the box.</p>
      <button class="btn btn-primary">Try Click Me</button>
    </div>

    <h2>Form Example</h2>
    <form>
      <label>
        <span>Email</span>
        <input type="email" placeholder="you@example.com">
      </label>
      <button type="submit" class="btn btn-primary">Submit</button>
    </form>
  </main>
</body>
</html>
```

### Common Scenarios

**Minimal Setup (just semantic HTML):**
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/tinta.css">
```

**Full Featured (with utilities & animations):**
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/tinta.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/extras.css">
```

**Specific Theme + Extras:**
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/themes/ocean.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/extras.css">
```

---

## 🎨 Themes & Customization

All themes are self-contained. You can browse the [Home Page](index.html) to see them in action.


| Theme | Description |
|---|---|
| `zinc` (Default) | Standard shadcn-like look (Light/Dark auto) |
| `ocean` | Deep sea aesthetic with vibrant teal accents |
| `mint` | Fresh, clean minimalist green |
| `nord` | Arctic, north-bluish calm palette |
| `sunset` | Warm oranges and deep purples |
| `cyberpunk` | High-contrast neon futuristic look |
| `catppuccin` | Cozy, pastel-inspired mocha theme |
| `lavender` | Soft, elegant purple tones |

### Dark Mode
- **Automatic**: The default theme automatically follows your system settings.
- **Manual Toggle**: Add the `.dark` class to your `<html>` element to force dark mode.
- **Force Light**: Add the `.light` class to your `<html>` element to ignore system dark mode.

---

## 🛠️ Extras & Components

`styles/extras.css` includes everything you need for layout and interactions:
- **`utils.css`** — Layout helpers: `.container`, `.grid-2`, `.grid-3`, `.card`, `.section`
- **`forms.css`** — Button variants: `.btn`, `.btn-primary`, `.btn-outline`, `.btn-success`, `.btn-danger`
- **`typography.css`** — Text utilities: `.text-center`, `.text-sm`, `.font-bold`
- **`animations.css`** — Smooth effects: `.animate-up`, `.animate-loop`, `.animate-fade`

### Component Examples

**Grid Layout:**
```html
<div class="grid-3">
  <div class="card">
    <h3>Card 1</h3>
    <p>Responsive 3-column grid on desktop</p>
  </div>
  <div class="card">
    <h3>Card 2</h3>
    <p>Automatically adapts to mobile</p>
  </div>
  <div class="card">
    <h3>Card 3</h3>
    <p>No media queries needed</p>
  </div>
</div>
```

**Button Variants:**
```html
<button class="btn btn-primary">Primary</button>
<button class="btn btn-outline">Outline</button>
<button class="btn btn-success">Success</button>
<button class="btn btn-danger">Danger</button>
```

**Animated Card:**
```html
<div class="card animate-up">
  <h2>Smooth Animation</h2>
  <p>Appears with a subtle fade and slide effect.</p>
</div>
```

---

## 📖 Documentation & Examples

For a full list of components and utilities, check out the [Live Documentation](index.html).

### Complete Page Example

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Blog with Tinta</title>
  <!-- Core + Theme -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/themes/ocean.css">
  <!-- Utilities, components & animations -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/extras.css">
</head>
<body>
  <header>
    <nav class="container">
      <h1>My Blog</h1>
    </nav>
  </header>

  <main class="container">
    <article>
      <h1>Getting Started with Tinta</h1>
      <p><small>Published on <time>2026-02-21</time></small></p>
      
      <p>Tinta is a classless CSS framework that styles semantic HTML automatically.</p>
      
      <section class="card animate-up">
        <h2>Key Features</h2>
        <ul>
          <li>No utility classes required</li>
          <li>Multiple beautiful themes</li>
          <li>Built-in dark mode support</li>
          <li>Lightweight and fast</li>
        </ul>
      </section>
    </article>

    <aside class="grid-2">
      <div class="card">
        <h3>Tip</h3>
        <p>Mix semantic HTML with optional utility classes for maximum flexibility.</p>
      </div>
      <div class="card">
        <h3>Dark Mode</h3>
        <p>Add <code>.dark</code> to your <code>&lt;html&gt;</code> to force dark mode.</p>
      </div>
    </aside>

    <footer>
      <hr>
      <p class="text-center"><small>&copy; 2026 My Blog. Made with Tinta.</small></p>
    </footer>
  </main>
</body>
</html>
```

### Application Integration

If you're building a web application, here's how to integrate Tinta:

**React/Vue/Svelte:**
```html
<!-- In your index.html or main template -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/themes/cyberpunk.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/extras.css">
<div id="app"></div>
```

**Next.js/Nuxt:**
```javascript
// In your layout component
import 'https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/tinta.css'
import 'https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/extras.css'
```

**Custom CSS with Tinta:**
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/LLxD/tinta@main/styles/tinta.css">
<style>
  :root {
    --primary: #your-color;
    --background: #your-bg;
  }
  
  /* Your custom styles override Tinta defaults */
  h1 { font-size: 2.5rem; }
</style>
```

### Customizing Themes

`styles/tinta.css` defines CSS custom properties on `:root`. Override them in your own stylesheet:

```css
:root {
  --primary: #007bff;
  --background: #ffffff;
  --text: #000000;
}

/* Your overrides */
h1 { letter-spacing: 0.05em; }
```

You can find theme samples under [`styles/themes/`](./styles/themes).

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on adding new themes, improving styles, or fixing bugs. A demo page (`index.html`) is included and hosted via GitHub Pages so people can preview the available themes.
