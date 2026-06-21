# Cloud Engineer Portfolio

A modern, creative portfolio website showcasing a software engineer's transition into cloud engineering.

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:3000`

## Project Structure

```
src/
├── app/              # Next.js app directory (pages)
├── components/       # React components
├── content/         # Content files (blog, projects)
├── lib/             # Utility functions
└── styles/          # Global CSS

public/             # Static assets
```

## Features

- ⚡ **Fast Performance** - Next.js SSR/SSG optimization
- 🌙 **Dark Mode** - Theme switcher with next-themes
- 🎨 **Responsive Design** - Mobile-first with Tailwind CSS
- 📝 **Blog System** - MDX support for blog posts
- 🔍 **SEO Optimized** - Meta tags, structured data
- 🚀 **Animations** - Framer Motion for smooth interactions
- 📊 **Diagram Support** - Mermaid for architecture diagrams

## Available Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## Technologies

- **Framework**: Next.js 14 + React 18
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Content**: MDX, Markdown
- **Theme**: next-themes
- **Type Safety**: TypeScript

## Customization

### Add Your Information

1. Update social links in `src/components/Footer.tsx`
2. Customize skills in `src/components/Skills.tsx`
3. Update project data in `src/components/Featured.tsx`
4. Modify colors in `tailwind.config.js`

### Add Blog Posts

Create `.mdx` files in `src/content/blog/` with frontmatter:

```mdx
---
title: "Your Post Title"
date: "2024-01-01"
tags: ["cloud", "kubernetes"]
---

Your content here...
```

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Docker

```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

## License

MIT - Feel free to use this template for your own portfolio!

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
