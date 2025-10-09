import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: false, // 暂时禁用dts生成
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom']
});