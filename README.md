# nepobabiesruntheunderground

An experimental glitch-art portfolio by Dexter Young, created to learn web development and hosting.

## Features

- Layered landing-page collage with hover effects, parallax, and WebGL TV static.
- Interactive photo graph with pan, zoom, draggable images, image inspection, and simulation controls.
- Journal with posts loaded incrementally as you scroll.

**Visual warning:** the site contains flashing imagery and animation.

## Run locally

No npm install, frontend build, backend, or environment variables are required.
Use a modern JavaScript-enabled browser; the TV-static effect needs WebGL2.
With Python 3 installed, run from the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Stop the server with `Ctrl+C`.
Any static HTTP server can substitute for Python; use HTTP rather than opening HTML files directly, because the site fetches JSON and shaders and loads JavaScript modules.
Internet access is needed for D3 from jsDelivr and the journal's Bandcamp embed.
If local assets appear stale, unregister this localhost origin's service worker and clear its site cache in browser developer tools.

## Portfolio previews

In the `dextery.dev` project browser, a preview link opens its destination as the full page.
Clicking elsewhere in the preview opens the project's home page.
The embedding page can also use `https://www.dextery.dev` or HTTP on `localhost` or `127.0.0.1`.
Standalone pages and embeds without an allowed referrer keep their normal controls.

## Structure and design

- [index.html](index.html) combines layered images, CSS blending, and custom WebGL2 shaders under [assets/](assets/).
- [portfolio.html](portfolio.html) renders a D3 v7 force simulation on a 2D canvas, using [portfolioTable.json](portfolioTable.json) and numbered PNGs in [assets/images/portfolio/](assets/images/portfolio/).
- [me.html](me.html) loads [journal.json](journal.json) through [assets/js/blog.js](assets/js/blog.js). Post bodies are inserted as HTML, so keep this data author-controlled.
- Existing images and graph data are checked in. The Python image-analysis and Windows batch helpers are optional maintenance tools, not startup steps; the batch wrapper contains machine-specific paths.
