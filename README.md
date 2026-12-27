# Portfolio

Personal portfolio site built with [Astro](https://astro.build), deployed on GitHub Pages.

**Live site:** https://daphneshu.github.io

## Editing content

Everything shown on the site lives in `src/data/site.ts`. Edit it, commit, and push; GitHub redeploys it automatically.

- Project images: put them in `public/projects/` and set `image: "/projects/your-image.jpg"`

- Gallery (`/gallery`): put photos in `public/gallery/` and set `src: "/gallery/your-photo.jpg"` on an entry in `gallery`.
- Gallery sections: they come from `galleryTags`; each photo's `tag` picks its section.
- Description: the paragraphs at the top of the home page are `about`.

## The receipt home page

The home page (`src/pages/index.astro`) is one long receipt on full-width paper. Its price column, photo-booth strips and photo picks are in `src/data/receipt.ts`. After adding or changing a project photo, run `npm run prints` to make its black-dot print.

The gallery (`src/pages/gallery.astro`) and the essay (`src/pages/writing/`) use the same paper and printer. The shared shell is `src/layouts/Receipt.astro` and the styles are in `src/styles/receipt.css`.

## Running locally

```sh
npm install
npm run dev
```
