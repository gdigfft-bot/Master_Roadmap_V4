import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const webRoot = path.resolve(here, '..')
const workspaceRoot = path.resolve(webRoot, '..')
const destinationRoot = path.join(webRoot, 'src', 'content', 'docs')
const excludedDirectories = new Set(['web', 'node_modules', '.git', 'site', 'dist', '.github'])

fs.rmSync(destinationRoot, { recursive: true, force: true })
fs.mkdirSync(destinationRoot, { recursive: true })

let copied = 0

function walk(current, relative = '') {
  for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (
        entry.name.toLowerCase() === 'archive'
        || excludedDirectories.has(entry.name)
        || entry.name.startsWith('.')
      ) continue
      walk(path.join(current, entry.name), path.join(relative, entry.name))
    } else if (path.extname(entry.name).toLowerCase() === '.md') {
      const source = path.join(current, entry.name)
      const target = path.join(destinationRoot, relative, entry.name)
      fs.mkdirSync(path.dirname(target), { recursive: true })
      fs.copyFileSync(source, target)
      copied += 1
    }
  }
}

walk(workspaceRoot)
console.log(`Synced ${copied} active Markdown files (Archive folders excluded)`)
