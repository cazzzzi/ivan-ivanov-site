import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://cazzzzi.github.io',
  base: '/ivan-ivanov-site',
  output: 'static',
  integrations: [tailwind({ applyBaseStyles: false })],
});
