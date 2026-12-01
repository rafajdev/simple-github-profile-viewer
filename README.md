# Simple Github Profile Viewer

A small app for looking up public GitHub profiles. Enter a username to see profile details, stats, and repositories.

Built with React, TypeScript, Vite, and Tailwind CSS. The interface is in Brazilian Portuguese.

[Open the live app](https://rafajdev.github.io/simple-github-profile-viewer/).

## Features

- View profile details, follower counts, and public repositories.
- Filter repositories by name, description, or language, and sort by stars, name, or recent updates.
- Load more repositories as you browse.
- Switch between light and dark themes. Your choice is saved in the browser.

## Run locally

Requires Node.js 22.13+ (22.x) or 24+, and npm.

```sh
git clone https://github.com/rafajdev/simple-github-profile-viewer.git
cd simple-github-profile-viewer
npm ci
npm run dev
```

Open the local URL printed in your terminal, then search for a username such as `octocat`.

## Scripts

- `npm run dev` — start the development server.
- `npm run lint` — check the code with ESLint.
- `npm run build` — check TypeScript and create a production build in `dist/`.
- `npm run preview` — serve the production build locally.

## A few things to know

No account or API token is needed. Searches go directly to the [GitHub API](https://docs.github.com/en/rest) and are subject to its rate limits.

The featured project is the most starred repository among those loaded so far. The activity tab shows repository update dates, not contribution history.

Work happens on `development`; ready changes go to `main`. Local mockups, tool files, and build output are ignored by Git.

Inter fonts are served locally under the [SIL Open Font License](public/fonts/OFL.txt).
