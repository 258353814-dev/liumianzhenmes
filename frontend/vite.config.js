import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: './', // 关键：相对路径
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  },
  build: {
    outDir: 'dist', // 输出目录
    assetsDir: 'assets', // 资源目录
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: undefined // 确保打包成一个或几个大块，而不是碎片
      }
    }
  }
})