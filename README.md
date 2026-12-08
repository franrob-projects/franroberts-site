# franroberts.site

Francis Roberts's portfolio for technical writing and developer relations, served at <https://franroberts.site>.

It started as a copy of [franrob-projects/portfolio](https://github.com/franrob-projects/portfolio) (the Franrob Design site at franrob.design), which is unchanged and still live.

## What is where

| Page | Source |
| --- | --- |
| Home | `src/pages/index.tsx` |
| Writing portfolio (`/docs`) | `docs/` |
| Video (`/video`) | `src/pages/video.tsx`, episodes in `src/data/videos.ts` |
| Open source (`/projects`) | `src/pages/projects.tsx` |
| Blog | `blog/` |
| Web design, hobby (`/work`) | `src/pages/work/`, case studies in `src/data/work.ts` |
| Contact details and job history | `src/data/profile.ts` |

To add a video, add an entry to the top of `EPISODES` in `src/data/videos.ts`. Only the YouTube video ID is needed to embed it.

## Run it

```bash
npm ci
```

```bash
npm start
```

```bash
npm run build
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. The custom domain is set in `static/CNAME`.
