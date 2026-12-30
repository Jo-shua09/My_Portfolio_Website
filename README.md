# Joshua Onyeka, portfolio

My portfolio: [joshwebfolio.vercel.app](https://joshwebfolio.vercel.app)

The idea behind it is that everything on the site has a width, and the width can change. The window on the home page can be pulled from laptop to phone, the letters widen and narrow with it, and each project page can run the real site inside the same window.

## How it is built

- React 18, TypeScript and Vite, with one hand-written stylesheet (`src/index.css`)
- Every page is rendered to HTML at build time (`scripts/prerender.mjs`), then taken over by React
- Type: [Anybody](https://fonts.google.com/specimen/Anybody) for headings and [Atkinson Hyperlegible Next](https://fonts.google.com/specimen/Atkinson+Hyperlegible+Next) for text, both open source and served from `public/fonts`

## Where things are

- `src/assets/data/projects.ts` holds every project. Add one there and it gets a card, its own page and a sitemap entry.
- `src/components/Frame.tsx` is the resizable window.
- `src/pages` has one file per page.

## Getting started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Jo-shua09/My_Portfolio_Website.git
cd My_Portfolio_Website
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:8080](http://localhost:8080) in your browser.

### Build for Production

```bash
npm run build
```

## Deployment

This project is configured for deployment on Vercel. The live version is available at [https://joshwebfolio.vercel.app](https://joshwebfolio.vercel.app).

## Contact

- **Email**: [joshuaonyeka2020@gmail.com](mailto:joshuaonyeka2020@gmail.com)
- **LinkedIn**: [https://www.linkedin.com/in/joshua-onyeka/](https://www.linkedin.com/in/joshua-onyeka/)
- **GitHub**: [https://github.com/Jo-shua09](https://github.com/Jo-shua09)
- **Portfolio**: [https://joshwebfolio.vercel.app](https://joshwebfolio.vercel.app)

