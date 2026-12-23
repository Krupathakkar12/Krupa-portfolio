import * as esbuild from 'esbuild';
import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, 'Asset/dist');
await mkdir(outDir, { recursive: true });

const watch = process.argv.includes('--watch');

const options = {
  entryPoints: [resolve(root, 'src/app.jsx')],
  bundle: true,
  minify: !watch,
  sourcemap: watch,
  target: ['es2020'],
  format: 'iife',
  outfile: resolve(outDir, 'app.js'),
  loader: {
    '.jsx': 'jsx',
    '.js': 'js',
    '.css': 'css',
    '.svg': 'text',
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify(watch ? 'development' : 'production'),
  },
  jsx: 'automatic',
  logLevel: 'info',
};

if (watch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  console.log('Watching krupa-portfolio...');
} else {
  await esbuild.build(options);
  console.log('Built Asset/dist/app.js and Asset/dist/app.css');
}
