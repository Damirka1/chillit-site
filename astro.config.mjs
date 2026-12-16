import { defineConfig } from 'astro/config';

// The test address on GitHub Pages. With an own domain: site = the domain, base = '/'.
export default defineConfig({
  site: 'https://damirka1.github.io',
  base: '/chillit-site',
  devToolbar: { enabled: false },
  i18n: { defaultLocale: 'ru', locales: ['ru', 'en'], routing: { prefixDefaultLocale: false } },
});
