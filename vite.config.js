// https://vite.dev/config/
import { env } from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: env.GITHUB_REPOSITORY ? '/' + env.GITHUB_REPOSITORY.split('/')[1] + '/' : '/BK-studio/',
})