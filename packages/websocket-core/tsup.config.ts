import tsup from 'tsup';
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  minify: true,
  outDir: 'dist',
  target: 'es2020',
  shims: true, // 为浏览器环境提供必要的 polyfill
});