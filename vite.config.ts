import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'Peng',
      fileName: 'peng',
    },
    rollupOptions: {
      external: ['src/**/*.test.ts'],
    }
  }
})
