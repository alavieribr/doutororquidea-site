import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://doutororquidea.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // scripts como arquivos, para a política de segurança (CSP) não precisar liberar script embutido
  vite: { build: { assetsInlineLimit: 0 } },
});
