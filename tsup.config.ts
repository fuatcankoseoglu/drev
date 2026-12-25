import { readFileSync } from 'node:fs';
import { defineConfig } from 'tsup';

const { version } = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string };

export default defineConfig({
  entry: {
    cli: 'src/cli/index.ts',
  },
  format: ['esm'],
  target: 'node20',
  clean: true,
  define: { __DREV_VERSION__: JSON.stringify(version) },
  banner: { js: '#!/usr/bin/env node' },
});
