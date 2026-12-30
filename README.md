# Art Gallery

Browse the Art Institute of Chicago's collection, search by artist or keyword, filter by type,
and keep your favourite artworks in My collection.
End-of-semester project, TypeScript & Angular, 2026–2027.

- **Live application:** _(to be added after Vercel deployment)_
- **API used:** [Art Institute of Chicago API](https://api.artic.edu/docs/) (free, no key, 60 requests per minute)

## Features

- Gallery of 12 artworks per page, with pagination
- Search by artist or keyword, combined with a filter by artwork type
- Search, filter and page kept in the URL: a shared link reopens the same results
- Detail page: image, artist, date, medium, dimensions, description
- My collection: add and remove artworks, saved in the browser (localStorage)
- Loading, error and "no results" messages; 404 page; works on phones

## Install and run

Requires Node.js 24.15 or newer (or 22.22.3 or newer) and Angular CLI 22.3.

```bash
git clone https://github.com/enzhioumbock05-alt/ART-GALLERY-Project.git
cd ART-GALLERY-Project
npm install
ng serve
```

Then open http://localhost:4200. Run the unit tests with `ng test --watch=false`.

## Project structure

```text
src/app/
├── api.ts          API address
├── artworks/       interfaces, service, gallery page, detail page
├── collection/     My collection: service and page
└── shared/         card, navbar, footer, loading, error message, 404 page
```

## Team and tasks

| Member | Role | Tasks |
| --- | --- | --- |
| TAKOU Charles | Data, services | Project, interfaces, artworks service, My collection, unit tests |
| durelmba46-oss | Navigation, pages | Routes, gallery, search, filters, pagination, detail, 404 page |
| MBOCK ENZO | Interface, deployment | Repository, shared components, layout, Vercel, README, reviews |

## Deployment

Planned deployment on Vercel from the `main` branch. `vercel.json` sends every URL to `index.html`, so a detail page such as `/artworks/27992` also opens directly and after F5.

Build command `ng build`, output folder `dist/art-gallery/browser`.
