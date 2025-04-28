import path from 'path';

import { lingui } from '@lingui/vite-plugin';
import react from '@vitejs/plugin-react';
import { componentTagger } from 'lovable-tagger';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: '::',
    port: 8080,
  },
  plugins: [
    react({
      babel: {
        plugins: ['@lingui/babel-plugin-lingui-macro'],
      },
    }),
    lingui(),
    mode === 'development'
    && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      '~assets': path.resolve(__dirname, './src/assets'),
      '~components': path.resolve(__dirname, './src/components'),
      '~common': path.resolve(__dirname, './src/common'),
      '~store': path.resolve(__dirname, './src/store'),
      '~hooks': path.resolve(__dirname, './src/hooks'),
      '~locales': path.resolve(__dirname, './src/locales'),
      '~pages': path.resolve(__dirname, './src/pages'),
      '~lib': path.resolve(__dirname, './src/lib'),
    },
  },
}));
