# DataQuor Marketing Site

A modern, high-performance marketing website for DataQuor — a data-driven AI design & development studio.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Components:** shadcn/ui patterns + custom components
- **Animations:** Framer Motion
- **SEO:** next-seo, next-sitemap
- **Deployment:** Vercel-ready

## Features

- ⚡ Lighthouse 95+ scores (Performance, Accessibility, Best Practices)
- 🎨 Modern glassmorphism design with animated backgrounds
- 🌓 Dark mode support (system preference + toggle)
- ♿ Fully accessible (keyboard navigation, ARIA, skip-to-content)
- 📱 Responsive mobile-first design
- 🔍 SEO optimized with Open Graph tags
- 🎬 Smooth animations with reduced-motion support
- 📊 Ready for analytics integration

## Getting Started

### Prerequisites

- Node.js 18.17+
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/dataquor/dataquor-site.git
cd dataquor-site

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Project Structure

```
dataquor-site/
├── public/
│   ├── images/          # Static images
│   ├── icons/           # App icons and favicons
│   └── ...
├── src/
│   ├── app/             # Next.js App Router pages
│   │   ├── page.tsx     # Home page
│   │   ├── case-studies/
│   │   ├── blog/
│   │   ├── contact/
│   │   └── tools/[slug]/
│   ├── components/
│   │   ├── ui/          # UI components (Navbar, Footer, Cards, etc.)
│   │   ├── visuals/     # Animated visual components
│   │   └── providers/   # Context providers
│   ├── content/         # Content and image prompts
│   ├── lib/             # Utilities, data, copy, SEO config
│   └── styles/          # Global CSS
├── tailwind.config.ts
├── next.config.js
└── ...
```

## Content Management

All marketing copy is centralized in:
- `src/lib/copy.ts` - Marketing copy and text content
- `src/lib/data.ts` - Structured data (tools, case studies, blog posts)
- `src/content/` - Image prompts and content guidelines

## Design System

### Colors

| Name | Hex | Usage |
|------|-----|-------|
| Data Blue | `#0F62FE` | Primary brand color |
| Teal | `#00B3A4` | Accent color |
| Ink | `#0F172A` | Text color |
| Surface Dark | `#0B1220` | Dark backgrounds |
| Surface Light | `#F1F5F9` | Light backgrounds |

### Typography

- **UI Text:** Inter
- **Headings:** IBM Plex Sans

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### Other Platforms

The site is a standard Next.js application and can be deployed to any platform that supports Node.js:
- AWS Amplify
- Netlify
- Railway
- Docker

## SEO & Analytics

### Sitemap & Robots

Sitemap is auto-generated on build via `next-sitemap`. Configure in `next-sitemap.config.js`.

### Analytics

Add your analytics ID to `.env.local`:
```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

The analytics hook is pre-configured in `src/app/layout.tsx`.

## Accessibility

- Skip-to-content link
- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- `prefers-reduced-motion` support for animations
- Focus visible indicators

## License

Proprietary - DataQuor © 2026

---

Built with ❤️ by the DataQuor team

