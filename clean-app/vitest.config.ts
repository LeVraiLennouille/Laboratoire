import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    environmentMatchGlobs: [['tests/unit/m9_3.test.ts', 'node']],
    include: ['tests/unit/**/*.test.{ts,tsx}']
  }
});
