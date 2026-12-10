# Digital Portfolio

A personal portfolio website for Riley Van Heukelum, combining software development, motion design, graphic design, and interactive interface work in a custom cassette-futurist visual system.

**Live site:** [rileyvanheukelum.com](https://www.rileyvanheukelum.com)

## Features

- Responsive CRT-inspired navigation and visual layouts
- Demo reel playback with an interactive monitor lightbox
- Portfolio gallery for motion, illustration, and graphic design projects
- Detailed project process pages with process images and descriptions
- Web development project directory with expandable technical notes
- About page with profile, self portrait, and additional portfolio information
- Formspree-powered contact form
- GitHub Pages deployment with SPA routing support
- Custom SVG assets and locally hosted media

## Technology

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- React Router
- Formspree React
- Oxlint
- GitHub Actions
- GitHub Pages

## Pages

- `/` — Demo reel and opening monitor experience
- `/portfolio` — Motion and design portfolio
- `/webdev` — Web development projects and technical case studies
- `/about` — Personal profile and background
- `/contact` — Contact form and communication links

## Getting Started

### Prerequisites

- Node.js 22 or later
- npm

### Installation

```bash
git clone https://github.com/rileyvanheukelum/DigitalPortfolio.git
cd DigitalPortfolio
npm ci
```

### Development

```bash
npm run dev
```

Vite will print the local development URL, typically `http://localhost:5173`.

### Production Build

```bash
npm run build
```

The generated site is written to `dist/`.

### Preview the Build

```bash
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Preview the production build locally |

## Deployment

The repository includes a GitHub Actions workflow that automatically builds and deploys the project to GitHub Pages whenever changes are pushed to `main`.

The workflow:

1. Installs dependencies with `npm ci`
2. Runs `npm run build`
3. Creates `dist/404.html` from `dist/index.html` for client-side route support
4. Uploads and deploys the `dist` directory

## Project Structure

```text
.github/workflows/   GitHub Pages deployment workflow
public/
  media/
    images/         Portfolio images and project screenshots
    thumbnails/     Gallery thumbnails
    videos/         Demo reel and project videos
src/
  assets/           SVG frames, typography, and local images
  components/
    layout/         Header and footer
    ui/             Reusable monitors, cards, lightboxes, and controls
  pages/            Main application routes
  App.tsx           Route configuration
  main.tsx          React entry point
```

## Contact

- Website: [rileyvanheukelum.com](https://www.rileyvanheukelum.com)
- GitHub: [@rileyvanheukelum](https://github.com/rileyvanheukelum)
- Email: [riley@rileyvanheukelum.com](mailto:riley@rileyvanheukelum.com)

## Repository

[Asc3nded05/DigitalPortfolio](https://github.com/rileyvanheukelum/DigitalPortfolio)