import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://werkstattl.com',

  // PocketAloud still uses the NativeVoice URLs in installed apps.
  // Google Play and older versions also link to the original Englisay URLs.
  redirects: {
    '/legal/englisay-privacy': '/legal/nativevoice-privacy/',
    '/legal/englisay-terms-of-use': '/legal/nativevoice-terms-of-use/',
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sitemap({
      filter: (page) => !page.includes('/legal/englisay-'),
    }),
  ],
});