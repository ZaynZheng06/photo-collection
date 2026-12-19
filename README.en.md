# HAN — Film Through Time

[简体中文](./README.md) · **English**

**[View the live portfolio](https://photo-collection-2l3.pages.dev/)** · https://photo-collection-2l3.pages.dev/

HAN is a personal photography portfolio organized by date and place. Scroll or drag the curved filmstrip to move between albums. On a phone, swipe across the filmstrip. Select **进入影集** (Open album) to browse photographs, **完整构图** (Full frame) to see the entire image, and **返回** (Back) to return to the filmstrip. **全部影集** (All albums) opens the index.

## Run locally

The site uses Astro 7, Tailwind CSS 4, GSAP and sharp. Use Node.js 24 and pnpm as in CI. The repository includes generated images and album data, so you can preview the site without the original photographs.

~~~sh
pnpm install --frozen-lockfile
pnpm dev
~~~

Open the local URL printed by Astro. To check the production build, run these commands in order.

~~~sh
pnpm build
node scripts/check-release.mjs
pnpm preview
~~~

## Add an album

1. Use the complete local photo library. Keep the originals in `album/` unchanged. Name each new folder `YYYY.M.D 地点·主题` (date, place and theme), for example `2026.5.1 广州·街景`. For a trip spanning several days in the same month, use `YYYY.M.D-D2 地点·主题`.
2. Place the cover image in the folder as `封面.jpg`. Add optional metadata overrides in `albums.config.json`.
3. Run `pnpm sync`. The script in `scripts/sync.mjs` generates image sizes in `public/albums/` and updates `src/data/albums.generated.json`. Let the script manage this index.
4. Review the generated files and preview the album before committing the generated assets and data. Keep source photographs out of Git.

## Build and deployment

Astro exports the static site to `dist/`. GitHub Actions builds and checks the site for pull requests targeting `master` and pushes to that branch. CI uses the committed assets and skips photo processing.

Cloudflare Pages deploys pushes to `master` independently through its Git integration. The production job in [GitHub Actions](./.github/workflows/ci.yml) checks the Pages deployment for the same commit and requests the live homepage. A direct push can start deployment before CI finishes.
