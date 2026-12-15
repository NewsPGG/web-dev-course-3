import { defineConfig } from 'vite'
import { resolve } from 'node:path'

const project = process.cwd()

export default defineConfig({
    root: resolve(project, 'src'),
    build: {
        outDir: resolve(project, 'dist'),
        emptyOutDir: true,
        rollupOptions: {
            input: {
                login: resolve(project, 'src/index.html'),
                phone: resolve(project, 'src/bestform.html'),
            },
        },
    },
})