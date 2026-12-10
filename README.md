# Urja Kohli · Research and projects

Urja Kohli's research and projects site. Built with Vite, React and React Router as a static site. There is no backend.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm run preview    # serve dist/ locally
```

## How it is organized

| Path | What it is |
| --- | --- |
| `src/data/projects.ts` | **All project content.** The home grid and every project page render from this one array. |
| `src/data/profile.ts` | Home page intro and contact links. |
| `src/pages/ProjectPage.tsx` | The single template every project page uses (`/projects/:slug`). |
| `src/pages/Home.tsx` | Intro and the project grid. |
| `src/pages/NotFound.tsx` | 404 page for unknown routes and slugs. |
| `public/projects/<slug>/` | Each project's videos, posters, images and PDFs. |

### Add a project

1. Put its media in `public/projects/<new-slug>/`.
2. Add one object to the `projects` array in `src/data/projects.ts`. Only `slug`, `title` and `tagline` are required. Empty sections are hidden.
3. Any text that starts with `TODO:` shows up on the page as a highlighted placeholder.

Order in the array = order on the home page and in the previous/next navigation.

### Videos

Videos use native `<video controls preload="metadata">` with a poster image. To make a poster from a frame:

```bash
ffmpeg -ss 5 -i public/projects/<slug>/clip.mp4 -frames:v 1 -vf "scale='min(1280,iw)':-2" -q:v 3 public/projects/<slug>/clip.jpg
```

Keep each video under about 50 MB. To compress a large one:

```bash
ffmpeg -i input.mp4 -c:v libx264 -preset veryfast -crf 26 -vf "scale='min(1280,iw)':-2" -c:a aac -b:a 128k -movflags +faststart output.mp4
```

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site and publishes `dist/` on every push to `main`.

1. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions** (one-time).
2. Push to `main`. The site goes live at https://urja14kohli.github.io/repo/.

The workflow sets the base path from the repo name, so links and media work under `/repo/`. If the repo is renamed to `urja14kohli.github.io`, the site moves to https://urja14kohli.github.io with no code changes.

`npm run build` also copies `index.html` to `404.html`, so a direct link or a refresh on a project URL like `/projects/bionic-hand` still loads the app on GitHub Pages.
