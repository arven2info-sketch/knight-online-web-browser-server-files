import { createHash } from 'node:crypto'
import { copyFile, cp, readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = path.dirname(fileURLToPath(import.meta.url))
const version = process.env.VITE_BUILD_VERSION || new Date().toISOString().replace(/[-:.TZ]/g, '').slice(0, 14)
const pages = ['index.html', 'launcher.html', 'oyun.html', 'envanter.html', 'magaza.html']

async function listFiles(directory, prefix = '') {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const relative = path.posix.join(prefix, entry.name)
    const absolute = path.join(directory, entry.name)
    if (entry.isDirectory()) files.push(...await listFiles(absolute, relative))
    else if (entry.isFile()) files.push([relative, absolute])
  }
  return files
}

function staticGameFiles() {
  return {
    name: 'static-game-files',
    apply: 'build',
    async closeBundle() {
      const output = path.join(root, 'dist')
      for (const directory of ['assets', 'k2d', 'vendor', 'js']) {
        await cp(path.join(root, directory), path.join(output, directory), { recursive: true, force: true })
      }
      for (const file of ['sw.js', 'client.css', 'panel.css']) {
        await copyFile(path.join(root, file), path.join(output, file))
      }

      const files = {}
      for (const directory of ['assets', 'js', 'vendor']) {
        for (const [relative, absolute] of await listFiles(path.join(output, directory), directory)) {
          const contents = await readFile(absolute)
          files[relative] = [contents.byteLength, createHash('md5').update(contents).digest('hex').slice(0, 12)]
        }
      }
      for (const file of ['client.css', 'panel.css']) {
        const contents = await readFile(path.join(output, file))
        files[file] = [contents.byteLength, createHash('md5').update(contents).digest('hex').slice(0, 12)]
      }
      await writeFile(path.join(output, 'ko-manifest.json'), JSON.stringify({ v: version, files }))
    },
  }
}

export default defineConfig({
  root,
  publicDir: false,
  plugins: [
    {
      name: 'build-version',
      transformIndexHtml(html) {
        return html.replaceAll('mw83hhfw', version)
      },
    },
    staticGameFiles(),
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets',
    rollupOptions: {
      input: Object.fromEntries(pages.map((page) => [path.basename(page, '.html'), path.join(root, page)])),
      output: {
        entryFileNames: 'js/build-[name]-[hash].js',
        chunkFileNames: 'js/chunks/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
})
