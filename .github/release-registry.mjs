import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const targets = [
  ['@ts-76/inertia-hono-jsx', JSON.parse(readFileSync('./package.json', 'utf8')).version],
]
const verify = process.argv[2] === 'verify'
const commit = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
const registry = 'https://registry.npmjs.org'
async function download(url) {
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(30000) })
  if (!response.ok) throw new Error(url + ' returned ' + response.status)
  return response
}

for (const [name, version] of targets) {
  const metadata = await (await download(registry + '/' + encodeURIComponent(name))).json()
  const tag = process.env.RELEASE_DIST_TAG || 'latest'
  const published = metadata['dist-tags'][tag]
  const expected = process.env.RELEASE_VERSION || version
  const record = metadata.versions[expected]
  console.log(
    JSON.stringify({ name, commit, version, tag, published, expected, exists: Boolean(record) }),
  )
  if (!verify) continue
  assert.equal(published, expected, name + ' dist-tag mismatch')
  assert.equal(record?.name, name)
  assert.equal(record.version, expected)
  const url = new URL(record.dist.tarball)
  assert.equal(url.origin, registry)
  const bytes = await (await download(url)).arrayBuffer()
  const integrity = 'sha512-' + createHash('sha512').update(new Uint8Array(bytes)).digest('base64')
  assert.equal(integrity, record.dist.integrity)
  if (process.env.RELEASE_INTEGRITY) {
    assert.equal(targets.length, 1, 'Use per-package integrity checks for multi-package releases')
    assert.equal(integrity, process.env.RELEASE_INTEGRITY)
  }
  console.log(
    JSON.stringify({
      name,
      integrity,
      gitHead: record.gitHead,
      attestations: record.dist.attestations?.url,
    }),
  )
}
