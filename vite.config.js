import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  build: isSsrBuild ? { copyPublicDir: false, target: 'node22' } : {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        resume: fileURLToPath(new URL('./resume.html', import.meta.url)),
        evidencelab: fileURLToPath(new URL('./evidencelab.html', import.meta.url))
      }
    }
  }
}));
