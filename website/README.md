# FLX Framework Website

Official website for the FLX v5 framework — built with FLX itself.

## 🚀 Live Site

Visit: [flx.dev](https://flx.dev) *(coming soon)*

## 📦 Tech Stack

- **Framework**: FLX (see `package.json` for the installed version)
- **Styling**: Tailwind CSS v4
- **Fonts**: Inter + JetBrains Mono (Google Fonts)
- **Deployment**: Vercel
- **React**: v19

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout (navbar + footer)
│   ├── page.tsx            # Landing page
│   ├── globals.css         # Tailwind + custom styles
│   ├── compare/
│   │   └── page.tsx        # Framework comparison
│   └── docs/
│       └── page.tsx        # Documentation
├── public/
│   ├── favicon.webp
│   └── tailwind.css        # Compiled Tailwind
├── server/
│   └── api/
│       └── hello.ts        # Example API route
├── flx.config.ts         # FLX configuration
├── vercel.json             # Vercel deployment config
└── package.json
```

## 🎨 Brand Colors

```css
--color-flx-deep: #0B1120   /* Deep navy background */
--color-flx-dark: #0F172A   /* Dark slate */
--color-flx-accent: #2563EB /* Blue accent */
--color-flx-cyan: #22D3EE   /* Cyan highlight */
--color-flx-glow: #38BDF8   /* Glow effect */
```

## 🌐 Deployment to Vercel

### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Option 2: GitHub Integration

1. Push this repo to GitHub
2. Import project in Vercel dashboard
3. Vercel will auto-detect settings from `vercel.json`
4. Deploy!

### Environment Variables

No environment variables required for basic deployment.

## 📝 Pages

- **`/`** — Landing page with hero, features, code examples, performance stats
- **`/compare`** — Detailed comparison with Next.js, Remix, and Astro
- **`/docs`** — Full documentation with sidebar navigation

## 🔧 Configuration

The site uses FLX's built-in Tailwind CSS plugin. Configuration is in:
- `flx.config.ts` — Framework settings
- `app/globals.css` — Tailwind theme and custom styles

## 📄 License

MIT © FLX Team
