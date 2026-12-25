# Leon Tsuboi, personal site

A static Astro site with two pages: the homepage (`/`) and the longer research page (`/research/`).

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev       # live preview while editing, http://localhost:4321
npm run build     # writes the finished site to dist/
npm run preview   # serves dist/ exactly as it will be published
```

## Edit it

All the words and links are in **`src/content.ts`**. Change the text, save, and the pages update.

- **A project:** edit `serving`, `saros` or `c2c`. `summary`, `results` and `fine` appear on the homepage, `parts` on `/research/`, and `name`, `when`, `credit` and `links` on both. Keep a result's conditions beside its number, and name the authors of any method that isn't yours.
- **Your resume:** replace `public/leon-tsuboi-resume.pdf`, keeping the name. It is public, so leave out your phone number and anything unpublished.
- **Skills:** `skills`.
- **Your photo:** save it as `src/photo/photo.jpg` (or `.png`, `.webp`). It is cropped to 4:5, and location data in the file is not published.
- **LinkedIn and other logos:** paste the address into `profiles`. Delete a line to drop that logo.
- **Internship line:** the last entry of `intro`. Delete it once you've found one.
- **Scrolling feel:** `src/lib/scroll.ts`. It uses [Lenis](https://github.com/darkroomengineering/lenis) (MIT).
- **Other text:** `role` and `lead` (top of the homepage), `music`.
- **A new job:** add it to `experience`, present roles first. Degrees are in `education`.
- **The bio at the top:** `intro`. Write `[words](https://address)` for a link and `**words**` for bold; this works in `intro`, `credit`, `summary` and `text`.

Styles are in `src/styles/` (`base`, `home`, `research`). If your name or role changes, edit `scripts/og.mjs` and redraw the share image and touch icon with `node scripts/og.mjs <path to playwright/index.mjs>`.

## Publish it

The site is set up for GitHub Pages, in a repository named `leontsu.github.io`. Every push to `main` builds and publishes it (`.github/workflows/deploy.yml`). In the repository, Settings > Pages > Source must be "GitHub Actions".

To build the public version yourself, set the address, which link previews need:

```
SITE_URL=https://leontsu.github.io npm run build
```

Building with `SITE_URL` also leaves out any logo that has no link yet. For a custom domain, change `SITE_URL` in the workflow, and the addresses in `public/robots.txt` and `public/sitemap.xml`.

## Keep private

`private/` holds design notes and prototypes. It is git-ignored and never copied into `dist/`. Only `public/` and `src/` reach the site.

## Credits

Code is original. Brand logos are from Simple Icons (CC0). Type is Brygada 1918 and Commissioner, both under the SIL Open Font License (`public/fonts/OFL.txt`).
