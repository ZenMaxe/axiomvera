import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zenmaxe.github.io',
  base: '/axiomvera',
  trailingSlash: 'always',
  output: 'static',
  build: { inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
