import { mkdirSync, copyFileSync, writeFileSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
copyFileSync('src/index.js', 'dist/index.js');
writeFileSync(
  'dist/build-info.json',
  JSON.stringify(
    {
      commit: process.env.GITHUB_SHA ?? 'local',
      builtAt: new Date().toISOString(),
      node: process.version
    },
    null,
    2
  )
);
console.log('Build OK -> dist/');
