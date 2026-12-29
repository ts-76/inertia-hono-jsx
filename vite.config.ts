import { defineConfig } from 'vite-plus'

export default defineConfig({
  lint: {
    ignorePatterns: [
      '**/dist/**',
      '**/node_modules/**',
      'types/**',
      'sample/**',
      'test-results/**',
      'playwright-report/**',
    ],
  },
  fmt: {
    singleQuote: true,
    semi: false,
    printWidth: 100,
    sortPackageJson: false,
    ignorePatterns: [
      '**/dist/**',
      '**/node_modules/**',
      'types/**',
      'sample/**',
      'test-results/**',
      'playwright-report/**',
      '**/*.md',
      '**/*.mdx',
      '**/*.yaml',
      '**/*.yml',
      '**/package-lock.json',
      '**/*.lock',
      '**/.beads/**',
    ],
  },
})
