# Polybius Studios Website

The personal website of Puskas Adam Daniel, also known as Polybius Studios.

The site presents an introduction, work experience, technical expertise, and a contact form in a responsive single-page layout. It includes system-aware light and dark themes, smooth section navigation, and theme-responsive social links.

## Getting Started

### Prerequisites

- Node.js 26 or later
- npm

### Installation

```bash
npm ci
```

### Development

```bash
npm run dev
```

Vite opens the local development server in your default browser.

### Production Build

```bash
npm run build
```

The compiled site is written to `dist/`.

To build and run a local preview:

```bash
npm run build
npm run preview
```

## Scripts

| Command                  | Description                                            |
| ------------------------ | ------------------------------------------------------ |
| `npm run dev`            | Start the Vite development server                      |
| `npm run build`          | Create a production build                              |
| `npm run build:check`    | Run the TypeScript build and create a production build |
| `npm run type:check`     | Run TypeScript without emitting files                  |
| `npm run lint`           | Check the source with ESLint                           |
| `npm run lint:fix`       | Apply ESLint fixes                                     |
| `npm run format:check`   | Check Prettier and ESLint formatting                   |
| `npm run format`         | Format files and apply ESLint fixes                    |
| `npm run prettier`       | Format files with Prettier                             |
| `npm run prettier:check` | Check Prettier formatting                              |
| `npm run prune:check`    | Check for unused exported TypeScript symbols           |
| `npm run test`           | Run the Vitest suite                                   |
| `npm run preview`        | Preview the production build locally                   |

## Project Structure

```text
src/
  api/                 # React Query API mutations
  components/          # Shared layout, navigation, footer, and UI components
  constants/           # Portfolio content and section data
  features/            # About, experience, expertise, and contact sections
  routes/              # TanStack Router route definitions
  app.tsx              # Main application composition
  fonts.css            # Local font declarations
  main.tsx             # Application providers and rendering entry point
  theme.ts             # Chakra UI and semantic theme configuration

public/
  icons8-github-100.png
  icons8-linkedin-100.png
  __forms.html         # Netlify contact form detection
```

## Contact Form

The contact form submits to Netlify Forms through `public/__forms.html`.

## Deployment

The repository is configured as a Vite application and is currently deployed on Netlify.

## Continuous Integration

GitHub Actions run build, formatting, type-checking, unit-test, and unused-export checks for pull requests targeting `main` or `develop`.

The workflow configuration is in `.github/workflows/code-check.yml`.
