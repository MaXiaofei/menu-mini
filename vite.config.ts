import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@dcloudio/uni-app': fileURLToPath(new URL('./src/test/uni-app-stub.ts', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
  },
})

