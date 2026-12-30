# Eyasir Ahamed, personal site

My projects, startup, contests and research on one route map: <https://eyasir329.github.io/profile/>

It is plain HTML, CSS and a little JavaScript. No framework, no server, no database, no trackers.

## Change something

1. Edit `content.mjs`. Every word about my work is there.
2. Run `node build.mjs` (Node 18 or newer, nothing to install). It writes `index.html`, `404.html`, `sitemap.xml` and one page per stop in `work/`.
3. Commit and push to `gh-pages`. GitHub Pages publishes the files as they are.

To look at it first, run `python3 -m http.server` in the folder above this one and open `http://localhost:8000/profile/`.

| File | What it holds |
|---|---|
| `content.mjs` | the content: stops, contests, study, certificates, skills, smaller works |
| `build.mjs` | the templates and the map |
| `assets/style.css` | colours, type and layout, light and dark |
| `assets/app.js` | the theme switch, the sign under the map, the lit stop |
| `files/` | the resume. This public copy has no phone number |

The generated pages are committed too, so don't edit them by hand.

## Earlier version

The Next.js portfolio with its planning documents is on the branch `claude/charming-lovelace-7ncnij`.

## Credits

The typeface is [Anek](https://github.com/EkType/Anek) by Ek Type, under the SIL Open Font License 1.1.
