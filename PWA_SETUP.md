# PWA Setup Instructions

## Icons

To complete the PWA setup, you need to add icon files to the `public` directory:

1. **icon-192x192.png** - 192x192 pixels
2. **icon-512x512.png** - 512x512 pixels          

You can generate these icons using:
- Online tools like [PWA Asset Generator](https://github.com/onderceylan/pwa-asset-generator)
- Or create them manually with your app logo

Place both icon files in the `public` directory.

## Testing PWA

1. Build the production version: `npm run build:web`
2. Serve the `web-build` directory using a local server
3. Open in Chrome and use "Add to Home Screen" to test PWA functionality

## Service Worker

The service worker is automatically generated during production builds using Workbox. It will cache:
- Static assets
- Images
- Fonts

The service worker is only generated in production mode to avoid caching issues during development.



