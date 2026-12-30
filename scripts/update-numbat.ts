// Replaces the committed Numbat engine in numbat-wasm-pkg/ with the current
// build from numbat.dev. The build does not run this: see the README.
import { createHash } from 'crypto'
import { existsSync, readFileSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const root   = join(dirname(fileURLToPath(import.meta.url)), '..')
const pkgDir = join(root, 'numbat-wasm-pkg')

const base  = 'https://numbat.dev/pkg'
const files = ['numbat_wasm.js', 'numbat_wasm.d.ts', 'numbat_wasm_bg.wasm']

const sha256 = (data: Buffer): string => createHash('sha256').update(data).digest('hex')

// The JS and the WASM must come from the same build, so write nothing until
// all the files are here
const downloads = await Promise.all(files.map(async file => {
  const res = await fetch(`${base}/${file}`, { cache: 'no-store' })
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${file}`)
  return { file, data: Buffer.from(await res.arrayBuffer()) }
}))

const changed = downloads.filter(({ file, data }) => {
  const path = join(pkgDir, file)
  return !existsSync(path) || sha256(readFileSync(path)) !== sha256(data)
})

if (changed.length === 0) {
  console.log('Numbat is already the current numbat.dev build.')
} else {
  for (const { file, data } of downloads) writeFileSync(join(pkgDir, file), data)
  const source = {
    source: base,
    retrieved: new Date().toISOString().slice(0, 10),
    sha256: Object.fromEntries(downloads.map(({ file, data }) => [file, sha256(data)])),
  }
  writeFileSync(join(pkgDir, 'source.json'), JSON.stringify(source, null, 2) + '\n')
  console.log(`Numbat updated: ${changed.map(({ file }) => file).join(', ')}. Run the tests before you commit.`)
}
