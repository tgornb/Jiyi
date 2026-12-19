# JIYI (จี้อี้)

JIYI is a Thai-language, mobile-first journal for keeping personal and shared memories. It is a static Progressive Web App (PWA): there is no account or application server, and memories are stored in the browser on the device.

## Features

- Create and edit memories with captions, dates, authors, categories, locations, tags, and up to five images.
- Browse memories in the feed, photo grid, or timeline; search and filter the collection.
- Organize memories into trips and diary books, and revisit archived or anniversary memories.
- Add diary entries to a memory and create shareable memory cards.
- Export and restore JSON backups, optionally encrypted with a password.
- Install as a PWA and continue using cached app assets offline.
- Optionally protect local data with a PIN. On supported secure contexts, the app uses PBKDF2 for PIN verification and AES-GCM encryption for stored data.

## Run locally

No build step or package installation is required. Serve the repository over HTTP:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). A local HTTP server is needed for service-worker and PWA behavior; features such as GPS and secure PIN encryption may also require browser permission or a secure context.

## Data and privacy

Memories and images are stored locally in the browser, primarily in IndexedDB. They are not automatically uploaded or synchronized. Clearing browser data or losing access to the device can remove memories, so export backups regularly and store them somewhere safe.

When PIN protection is enabled, forgetting the PIN can make encrypted data unrecoverable. The app can also use OpenStreetMap Nominatim to look up a place when requested; that lookup sends the coordinates to the service.

## Tests

Run the repository's tests with Node.js:

```sh
node --test
```

## Project files

- `index.html` — app UI and client-side application code
- `manifest.json` — PWA metadata and icons
- `sw.js` — service worker and offline app-shell caching
- `tests/` — automated checks
- `jiyi-prd.md` — product requirements and current product scope
- `RELEASE_NOTES.md` — release history
