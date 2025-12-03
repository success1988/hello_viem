import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // 监听所有网络接口，允许从 Windows 访问
    port: 5173,
    strictPort: false,
  },
  optimizeDeps: {
    esbuildOptions: {
      // 忽略 source map 相关错误
      legalComments: 'none',
    },
    // 排除有问题的包，让 Vite 不预构建它们
    exclude: ['@walletconnect/utils'],
  },
})

