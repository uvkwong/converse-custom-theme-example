# 🎨 Converse.js Custom Theme Example

A complete example project demonstrating how to create custom themes for [Converse.js](https://conversejs.org/) using webpack aliases, without modifying the original source files.

## 📋 Table of Contents

- [Overview](#overview)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Creating a Custom Theme](#creating-a-custom-theme)
- [Customizing Templates](#customizing-templates)
- [Configuration](#configuration)
- [Troubleshooting](#troubleshooting)
- [License](#license)

## 🎯 Overview

This project shows you how to:

1. ✅ Set up a new project with Converse.js as a dependency
2. ✅ Create a custom theme using CSS variables
3. ✅ Override templates using webpack aliases
4. ✅ Compile and run your customized Converse.js

**Live Demo**: [View the example theme](https://github.com/conversejs/converse.js/tree/master/docs/source/theming.rst)

## 🚀 Quick Start

### Prerequisites

- Node.js 14+ and npm/yarn
- Basic knowledge of JavaScript and CSS
- An XMPP server (or use the public test server)

### Installation

```bash
# Clone this repository
git clone https://github.com/yourusername/converse-custom-theme-example.git
cd converse-custom-theme-example

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open http://localhost:9000 in your browser to see the custom pink theme in action!

### Build for Production

```bash
npm run build
```

The compiled files will be in the `dist/` directory.

## 📁 Project Structure

```
converse-custom-theme-example/
├── src/
│   ├── index.js              # Main entry point
│   ├── index.html            # HTML template
│   ├── styles/
│   │   ├── custom-theme.scss    # Custom theme CSS variables
│   │   └── custom-overrides.css # Additional CSS overrides
│   └── templates/
│       ├── custom-message.js      # Custom message template
│       └── custom-message-body.js # Custom message body template
├── dist/                     # Compiled output (generated)
├── package.json              # Project dependencies
├── webpack.config.js         # Webpack configuration with aliases
└── README.md                 # This file
```

## 🔧 How It Works

### 1. Webpack Aliases (The Key Technique)

In `webpack.config.js`, we define **aliases** that tell webpack to use our custom files instead of the original Converse.js files:

```javascript
resolve: {
  alias: {
    // When Converse imports './templates/message.js', it gets our version
    './templates/message.js': path.resolve(__dirname, 'src/templates/custom-message.js'),
    './message-body.js': path.resolve(__dirname, 'src/templates/custom-message-body.js'),
  },
}
```

This allows you to customize any part of Converse.js without touching the original source code!

### 2. CSS Variables for Theming

Converse.js uses CSS custom properties (variables) for theming. In `src/styles/custom-theme.scss`, we define a complete set of variables:

```scss
.conversejs.theme-custom-pink {
  --primary-color: #e91e63;
  --background-color: #fff0f5;
  --text-color: #4a4a4a;
  // ... more variables
}
```

### 3. Import and Initialize

In `src/index.js`, we import Converse.js along with our custom styles:

```javascript
import 'converse.js';
import './styles/custom-theme.scss';

converse.initialize({
  theme: 'custom-pink',
  // ... other config
});
```

## 🎨 Creating a Custom Theme

### Step 1: Define Your Theme Colors

Edit `src/styles/custom-theme.scss` and modify the CSS variables:

```scss
.conversejs.theme-your-theme-name {
  --primary-color: #your-brand-color;
  --background-color: #your-bg-color;
  // ... customize all variables
}
```

### Step 2: Set the Theme Name

In `src/index.js`, set the theme configuration:

```javascript
converse.initialize({
  theme: 'your-theme-name',  // Must match the CSS class name
  // ...
});
```

### Step 3: Add Custom CSS (Optional)

For styles that can't be done with CSS variables, add them to `src/styles/custom-overrides.css`.

## 📝 Customizing Templates

### Finding Template Paths

To override a template, you need to know its import path. Check the Converse.js source code:

1. Go to https://github.com/conversejs/converse.js/tree/master/src
2. Find the template you want to override (usually in `templates/` directories)
3. Note the import path used in the source file

### Creating a Custom Template

1. Create a new file in `src/templates/`
2. Copy the original template content as a starting point
3. Make your modifications
4. Add a webpack alias in `webpack.config.js`

Example:

```javascript
// webpack.config.js
alias: {
  './templates/chatview.js': path.resolve(__dirname, 'src/templates/my-chatview.js'),
}
```

### Template Example

See `src/templates/custom-message.js` for a complete example using lit-html:

```javascript
import { html } from 'lit-html';

export default (message, options) => {
  return html`
    <div class="my-custom-message">
      <!-- Your custom markup -->
    </div>
  `;
};
```

## ⚙️ Configuration

### Converse.js Configuration Options

Key configuration options for theming:

```javascript
converse.initialize({
  // Theme settings
  theme: 'custom-pink',           // Your custom theme name
  dark_theme: 'custom-pink-dark', // Optional: dark mode variant
  
  // Display settings
  view_mode: 'embedded',          // 'fullscreen' or 'embedded'
  show_controlbox_by_default: true,
  
  // Connection settings
  bosh_service_url: 'https://your-server/http-bind',
  websocket_url: 'wss://your-server/websocket',
  
  // User settings
  allow_user_defined_connection: true,
  auto_login: false,
  
  // Debug
  debug: true,
});
```

### Available CSS Variables

See `src/styles/custom-theme.scss` for a complete list of CSS variables you can customize. Key categories:

- `--primary-color*` - Brand colors
- `--background-color*` - Background colors
- `--text-color*` - Text colors
- `--border-color*` - Border colors
- `--button-*` - Button styles
- `--input-*` - Input field styles
- `--chat-*` - Chat-specific styles

## 🔍 Troubleshooting

### Theme Not Applied

1. Check that the theme name in `theme: 'your-name'` matches the CSS class `.theme-your-name`
2. Verify your SCSS file is imported in `src/index.js`
3. Check browser DevTools for CSS errors

### Templates Not Overriding

1. Verify the webpack alias path matches the import path exactly
2. Check webpack console for resolve errors
3. Ensure your template exports a default function

### Build Errors

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear webpack cache
npm run build -- --force
```

### CORS Issues

If connecting to an XMPP server, ensure it supports CORS or use a proxy.

## 📚 Additional Resources

- [Converse.js Documentation](https://conversejs.org/docs/html/index.html)
- [Converse.js Theming Guide](https://conversejs.org/docs/html/theming.html)
- [Webpack Aliases Documentation](https://webpack.js.org/configuration/resolve/#resolvealias)
- [lit-html Documentation](https://lit.dev/docs/libraries/standalone-templates/)

## 🤝 Contributing

Contributions are welcome! If you improve this example or add new features:

1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## 📄 License

This example project is released under the MIT License. See [LICENSE](LICENSE) for details.

Converse.js itself is licensed under the Mozilla Public License (MPL).

---

## 💡 Tips for Success

1. **Start Small**: Begin by just changing colors, then gradually customize more
2. **Use Browser DevTools**: Inspect elements to find the right CSS selectors
3. **Check Original Source**: Reference Converse.js source for template structure
4. **Test Thoroughly**: Test your theme with different chat states (online, away, etc.)
5. **Keep Variables Consistent**: Ensure your color palette is harmonious

Happy theming! 🎨
