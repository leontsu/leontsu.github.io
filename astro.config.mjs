import { defineConfig } from 'astro/config';

// Set SITE_URL (for example https://example.com) when building for the public site.
// It is needed for the canonical link and for share previews to work.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  output: 'static',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
});
