import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const fileNames = {
  es: 'visual-controller-for-vue3.esm.mjs',
  cjs: 'visual-controller-for-vue3.cjs',
  umd: 'visual-controller-for-vue3.umd.js'
}

// `vite build`               → ESM, from src/main.js
// `vite build --mode legacy` → CommonJS + UMD, from src/legacy.js (see the note there)
export default defineConfig(({ mode }) => {
  const legacy = mode === 'legacy'

  return {
    plugins: [vue()],
    publicDir: false,
    build: {
      // The legacy build runs second and must keep the ESM file.
      emptyOutDir: !legacy,
      lib: {
        entry: legacy ? 'src/legacy.js' : 'src/main.js',
        name: 'VisualController',
        formats: legacy ? ['cjs', 'umd'] : ['es'],
        fileName: (format) => fileNames[format]
      },
      rollupOptions: {
        external: ['vue', 'ask-for-promise'],
        output: {
          dir: 'dist',
          globals: { vue: 'vue', 'ask-for-promise': 'askForPromise' }
        }
      }
    }
  }
})
