// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  // Для MVP используем static, позже переключим на 'hybrid' для API routes
  output: 'static',

  // Сайт (заменить на реальный домен)
  site: 'https://aicademia.ru',

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react()],

  // Vercel adapter для деплоя
  adapter: vercel(),

  // Prefetch для быстрой навигации
  prefetch: {
    prefetchAll: true,
  },
});