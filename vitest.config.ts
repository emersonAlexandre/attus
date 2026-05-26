import { defineConfig } from 'vitest/config';
import angular from '@analogjs/vite-plugin-angular';

/**
 * Configuração do Vitest para testes unitários Angular.
 *
 * - environment: 'jsdom' → simula o ambiente de browser
 * - globals: true → permite usar describe/it/expect sem importar
 * - setupFiles → inicializa o TestBed do Angular antes dos testes
 * - coverage → relatório de cobertura (meta: >60%)
 */
export default defineConfig({
  plugins: [angular()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test-setup.ts'],
    include: ['src/**/*.spec.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/app/**/*.ts'],
      exclude: [
        'src/app/**/*.spec.ts',
        'src/app/**/*.model.ts',
        'src/main.ts',
        'src/app/app.routes.ts',
      ],
      thresholds: {
        lines: 60,
        functions: 60,
        branches: 60,
        statements: 60,
      },
    },
  },
});
