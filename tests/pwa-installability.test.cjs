const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { describe, it } = require('node:test');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
const serviceWorker = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const releaseNotes = fs.readFileSync(path.join(root, 'RELEASE_NOTES.md'), 'utf8');

describe('PWA installability prerequisites', () => {
    it('links the page to its root manifest', () => {
        assert.match(html, /<link\s+rel=["']manifest["']\s+href=["'](?:\.\/)?manifest\.json["']/i);
    });

    it('declares the required app metadata and standalone display mode', () => {
        assert.ok(manifest.name);
        assert.ok(manifest.short_name);
        assert.ok(manifest.start_url);
        assert.ok(manifest.scope);
        assert.ok(['standalone', 'fullscreen', 'minimal-ui'].includes(manifest.display));
    });

    it('provides valid 192x192 and 512x512 PNG icons', () => {
        for (const size of [192, 512]) {
            const icon = manifest.icons.find(entry =>
                entry.type === 'image/png' && entry.sizes === `${size}x${size}`
            );
            assert.ok(icon, `manifest must declare a ${size}x${size} PNG icon`);

            const iconPath = path.resolve(root, icon.src);
            assert.ok(iconPath.startsWith(`${root}${path.sep}`), 'icon path must stay in the app root');
            const png = fs.readFileSync(iconPath);
            assert.deepEqual([...png.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
            assert.equal(png.readUInt32BE(16), size);
            assert.equal(png.readUInt32BE(20), size);
        }
    });

    it('registers a service worker and caches the install icons', () => {
        assert.match(html, /navigator\.serviceWorker\.register\(['"]\.\/sw\.js['"]\)/);
        assert.match(serviceWorker, /['"]\.\/icon-192\.png['"]/);
        assert.match(serviceWorker, /['"]\.\/icon-512\.png['"]/);
    });

    it('keeps the displayed version, service worker cache, and release notes in sync', () => {
        const displayedVersion = html.match(/id="app-version"[^>]*>JIYI v(\d+\.\d+\.\d+)</)?.[1];
        const cacheVersion = serviceWorker.match(/jiyi-cache-v(\d+\.\d+\.\d+)/)?.[1];

        assert.ok(displayedVersion, 'app must display its version');
        assert.equal(cacheVersion, displayedVersion);
        assert.ok(releaseNotes.includes(`## [v${displayedVersion}]`));
    });
});
