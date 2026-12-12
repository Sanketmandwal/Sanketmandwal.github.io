# PokéFolio — A Developer’s Adventure

[Visit smcodes.me](https://smcodes.me/)

Sanket Mandwal’s developer portfolio turns a moonlit Pokémon-inspired adventure into a tour of his work. Start with the four-scene introduction or skip straight to the portfolio. The navigation bar and Rotom Dex both offer shortcuts to individual entries.

## Explore the portfolio

| Stop | What you’ll find |
| --- | --- |
| [Trainer Profile](https://smcodes.me/#about) | A two-sided identification card, selectable trainer avatars and a six-member party |
| [Project Pokédex](https://smcodes.me/#projects) | Project search, technology stacks, screenshots and case studies |
| [Developer Move Set](https://smcodes.me/#skills) | Skills, related concepts and links to projects |
| [Gym Badges](https://smcodes.me/#achievements) | Original SVG badges for academic, programming, research, career and open-source milestones |
| [Evolution Journey](https://smcodes.me/#journey) | Academic results and a timeline linked to the badge case |
| [Pokémon Center](https://smcodes.me/#contact) | Professional profiles, email and a public résumé |

## Living Rotom Dex

Rotom wanders, reacts to the current section and can be dragged with a mouse or touch. Visitors can pause, hide or restore the companion. Try “StudyForge architecture”, “ICPC rank” or “Computer Networks”.

The guide matches questions against the same local records that populate the portfolio. It can follow up on a selected project and suggest a destination. Navigation always requires a click or keyboard activation. The conversation stays in browser memory. No chat service, credentials or environment variables are needed.

## Architecture

React and JavaScript run in the browser. Vite builds static files, Tailwind CSS 4 provides design tokens, Motion animates transitions, and Lucide supplies interface icons. The portfolio loads separately from the introduction. Large animations and project galleries load as visitors approach them.

- `src/components/` contains the introduction, sections, layout, companions and reusable controls.
- `src/data/` holds the public portfolio records and sprite references.
- `src/services/rotomService.js` handles local retrieval. `shared/rotomActions.js` validates destinations.
- `public/` holds site metadata, the favicon and the custom domain declaration.
- `tests/` covers search, verified records and navigation actions.

Responsive layouts support touch and keyboard navigation. The interface includes skip links, focus indicators, accessible dialogs and reduced-motion alternatives to animated sprites. Section hashes and query parameters support direct links such as [the Competitive Badge](https://smcodes.me/?badge=icpc-asia#achievements).

## Local development

Use Node.js 24 and npm from the repository root.

```sh
npm ci
npm run dev
```

### Check and preview a production build

```sh
npm test
npm run lint
npm run build
npm run preview
```

The production entry point is `dist/index.html`. Keep generated output, personal documents and credentials out of version control. Review any replacement public résumé for sensitive information before publishing it.

## GitHub Pages

[The Pages workflow](.github/workflows/deploy.yml) runs on pushes to `main` and supports manual dispatch from that branch. It installs locked dependencies, tests, lints and builds the site, then publishes only the contents of `dist/` through the `github-pages` environment. The build uses the root path `/`.

In **Settings → Pages**, the publishing source is **GitHub Actions** and the custom domain is **smcodes.me**. Keep HTTPS enforcement enabled. The domain setting is managed in GitHub Pages independently of `public/CNAME`.

## Credits and rights

Portfolio design and development by Sanket Mandwal. The project uses Pokémon character sprites, trainer artwork and a forest backdrop supplied for this portfolio. Pokémon names, characters and related trademarks belong to their respective owners. React and Vite marks belong to their respective projects. Fonts are Space Grotesk, Inter and Press Start 2P, served locally through Fontsource.

This is an unofficial fan portfolio, unaffiliated with Nintendo, Game Freak or The Pokémon Company. This notice grants no permission to reuse third-party artwork. Check the relevant rights and licenses before redistribution.
