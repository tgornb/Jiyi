# JIYI — Product Requirements Document

## 1. Product overview

**Product:** JIYI (จี้อี้)  
**Current version:** v1.0.5

**Product type:** Thai-language, mobile-first Progressive Web App (PWA) for keeping personal and shared memories.

JIYI lets people collect photos and stories, organize them by date, category, location, tags, trips, and diaries, and revisit or share selected memories. The app is designed to work offline after its assets have been cached and stores user content locally in the browser.

## 2. Problem and product goals

Photos and meaningful moments are often scattered across devices and services, making them difficult to organize into a personal story. JIYI provides a lightweight, installable space to record and browse those moments without requiring an account or a hosted application backend.

### Goals

- Make it simple to create, find, and revisit memories.
- Provide useful organization and storytelling tools for personal collections.
- Keep core app use available offline after the app has been loaded and cached.
- Give users control of their locally stored data, including backup, restore, and optional protection.
- Support installation to a device home screen as a PWA on compatible browsers.

### Non-goals

- Cloud accounts, server-side storage, or automatic synchronization between devices.
- Replacing a general-purpose photo library or social network.
- Guaranteeing browser-managed push notifications or background synchronization.
- Guaranteeing recovery of data that has not been backed up by the user.

## 3. Target users and primary use cases

- **Memory keeper:** records personal or shared moments with photos, captions, dates, places, and tags.
- **Story organizer:** groups related moments into trips or curated diary books.
- **Returning user:** browses a visual grid or timeline, searches their collection, and revisits anniversaries.
- **Privacy-conscious user:** keeps data on their own device, optionally enables an app PIN, and creates a protected backup.

## 4. Core user journeys

1. **Start using the app:** review and accept the usage and privacy agreement, then enter the app. If configured, unlock it with a four-digit PIN.
2. **Capture a memory:** add up to five supported images, a required caption and date, and optional author, category, location, and tags.
3. **Explore memories:** browse the feed, photo grid, or timeline; filter by month or location; search captions, places, or tags; open a memory to view details.
4. **Build a collection:** create a trip from selected memories or a diary book with a title, preface, optional cover and sticker, and up to 20 memories.
5. **Protect and move data:** optionally enable a PIN and encryption, export a JSON backup (optionally password-protected), or import a backup.
6. **Install and revisit:** install from a supported browser when eligible, use the app offline after its assets are cached, and revisit anniversary memories in the app.

## 5. Functional requirements

### FR-1: Memory management

- Users can create, view, edit, archive, restore, and delete memory entries, including editing their details and adding or removing images.
- A memory supports a caption (up to 2,000 characters), date, author, category, location, tags, and up to five JPEG, PNG, WebP, or GIF images of up to 15 MB each.
- Location can be entered manually, derived from image EXIF where available, or looked up using device GPS with user permission.
- Memory details support likes and text diary entries/comments.
- Users can create additional categories.

### FR-2: Browsing and rediscovery

- The app provides a feed and a photo grid with timeline and trip views.
- Users can search captions, locations, and tags, and filter memories by month and location.
- Archived memories are excluded from normal browsing and anniversary surfaces until restored.
- The app surfaces anniversary memories and a random-memory throwback inside the app.

### FR-3: Trips and diary books

- Users can create, edit, view, and delete trips with a name, short note, and selected memories.
- Users can create, edit, view, and delete diary books with a title, preface, optional cover, optional decorative sticker, and selected memories.
- A diary book contains at least one and at most 20 memories.
- Users can search diary books by title or preface.

### FR-4: Sharing

- Users can generate a shareable PNG memory card with a selectable theme and optional sticker.
- Where supported by the browser/device, the generated card can be shared through the native share sheet; otherwise it can be downloaded.

### FR-5: Profile and storage

- Users can edit the displayed name, bio, and profile avatar.
- The app displays collection counts and local storage usage where available.

### FR-6: Privacy, security, and data portability

- User content is stored locally in browser storage (IndexedDB, with legacy local-storage migration/fallback behavior).
- Users can optionally configure a four-digit PIN. PIN verification uses PBKDF2; when enabled, stored app data is encrypted with AES-GCM.
- Users can export and import JSON backups. Backup encryption is optional and uses a user-supplied password.
- Users can review the usage/privacy agreement, see consent status/history, and withdraw consent.
- PIN protection and browser-local storage are not a substitute for backing up data or securing the device itself.

### FR-7: PWA and offline operation

- The page links to the web app manifest, which declares the app name, start URL, scope, standalone display mode, theme, and install icons.
- A service worker caches the app shell and icons, serves cached content when offline, and supports app updates.
- The interface provides installation guidance and an install prompt when the browser exposes one.
- Installation availability depends on the browser, platform, secure context (normally HTTPS), and browser installability criteria.

## 6. Data and integrations

- **Primary storage:** device/browser-local IndexedDB; local storage is also used for settings and compatibility/migration.
- **No application backend:** the product does not currently provide hosted user accounts or cloud synchronization.
- **External service:** reverse geocoding uses the OpenStreetMap Nominatim service when a user requests location lookup. The browser requests GPS access only after a user action.
- **Backup destination:** user-managed JSON file. The app offers a shortcut to Google Drive, but does not automatically upload or synchronize backups.
- **PWA assets:** `manifest.json`, `sw.js`, and app icon assets served from the same origin.

## 7. Quality requirements

- **Mobile-first:** the primary experience should remain usable on narrow touch-screen displays.
- **Offline resilience:** after successful initial loading and service-worker caching, the app shell and locally stored content should remain available without a network connection.
- **Data integrity:** importing a backup must validate/sanitize its structure before replacing or using application data.
- **Privacy by default:** do not require account creation; request device location only when the user explicitly invokes the location action.
- **Accessible interaction:** use semantic controls, visible labels, and clear confirmation for destructive actions.
- **Compatibility:** core app functionality should degrade gracefully when browser capabilities such as native sharing, GPS, or PWA installation are unavailable.

## 8. Success measures

- Users can create and reopen a memory without a network connection after the app shell has been cached.
- Users can find a memory using search and filters and organize memories into a trip or diary book.
- A valid backup can be exported and restored; encrypted backups require the correct password.
- On a supported browser and secure origin, the app meets browser installability checks and can be installed.
- Users can identify the running app version and receive service-worker updates.

## 9. Current release and known limitations

As of **v1.0.5**, JIYI includes memory capture and browsing, memory editing, search and filters, categories, trips, diary books, anniversary/throwback views, card sharing, profile settings, optional PIN/data encryption, JSON backup/restore, PWA metadata, offline caching, and an in-app version label.

- Data is tied to the browser/device unless the user exports and moves a backup.
- Clearing browser data, device loss, or storage eviction can remove unbacked-up content.
- GPS and reverse geocoding require permission and/or network access; reverse geocoding sends coordinates to Nominatim.
- Install prompts and offline behavior vary by browser and platform.
- Anniversary reminders are presented in the app; the product does not promise operating-system push notifications.

## 10. Product decisions to revisit

- Whether to provide optional cross-device synchronization and what privacy/security model it would require.
- Whether users need configurable export formats or automated backup reminders.
- Whether to add platform-specific install and offline diagnostics.
- How to evolve consent, data retention, and location disclosure as integrations change.
