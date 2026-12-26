# nidish — portfolio + blog

Desktop portfolio with a terminal, photo wallpapers and light and dark themes. Site URL
<https://portfolio.nidish.xyz/>.

| Path         | What                                         | Serves at |
| ------------ | -------------------------------------------- | --------- |
| `portfolio/` | React + Vite + TypeScript app (lucide icons) | `/`       |
| `blog/`      | [Zensical](https://zensical.org) static blog | `/blog/`  |

The homepage opens the welcome window and terminal. On a phone, choose an app from the dock. The first visit plays a skippable boot animation. Type `reboot` to replay it or `legacy` to open the original React site.

Direct links include `/about/`, `/projects/`, `/experience/`, `/skills/`, `/photos/`, `/recruiter/` and `/resume/`. Vite generates the static app pages from `portfolio/apps.ts`. Edit `portfolio/src/profile.ts` for shared work history and skills.

## Development

```bash
# portfolio (http://localhost:5173)
cd portfolio && npm install && npm run dev

# blog (http://localhost:8000)
cd blog && pip install zensical && python3 catalog.py && zensical serve
```

Write public posts in `blog/docs/posts/<slug>.md` with a level-one title and the date and category format in `hello-world.md`. Run `python3 blog/catalog.py` after edits during local development. Deployment regenerates the explorer, terminal index and RSS automatically. The index includes full Markdown, so keep drafts outside this directory. Add a link in `blog/docs/index.md` for readers without JavaScript.

## Build

`build.sh` builds both apps and assembles the final site into `dist/`
(portfolio at the root, blog under `/blog/`). Requires Node 22+ and
Python 3.10+.

## Deployment

- **GitHub Pages** — `.github/workflows/deploy.yml` runs `build.sh` and
  publishes `dist/` on every push to `main` (Pages must be set to
  "GitHub Actions" as the build source).
- **Netlify** — `netlify.toml` runs the same `build.sh` and publishes `dist/`.
