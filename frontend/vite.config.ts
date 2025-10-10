import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import type { UserConfig as VitestUserConfigInterface } from 'vitest/config';

const vitestConfig: VitestUserConfigInterface = {
  test: {
    globals: true,
    environment: 'jsdom',
  },
};

export default defineConfig({
  base: '/3to1films/',
  plugins: [react()],
  define: {
    'import.meta.env.VITE_BASE_NAME': '"/3to1films"',
  },
  ...vitestConfig,
});
