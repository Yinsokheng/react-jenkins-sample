import { mkdir, copyFile } from 'node:fs/promises';
import * as esbuild from 'esbuild';

const serve = process.argv.includes('--serve');
await mkdir('dist', { recursive: true });
await copyFile('index.html', 'dist/index.html');
const options = {
  entryPoints: ['src/main.jsx'],
  bundle: true,
  outfile: 'dist/app.js',
  minify: !serve,
  define: { 'process.env.NODE_ENV': JSON.stringify(serve ? 'development' : 'production') },
};

if (serve) {
  const context = await esbuild.context(options);
  await context.watch();
  await context.serve({ servedir: 'dist', host: '127.0.0.1', port: 5173 });
  console.log('Open http://localhost:5173');
} else {
  await esbuild.build(options);
}
