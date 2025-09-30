import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { beforeEach, vi } from 'vitest'

beforeEach(() => {
  const html = readFileSync(resolve('./index.html'), 'utf-8')
  document.documentElement.innerHTML = html
  localStorage.clear()
  global.fetch = vi.fn(async () => ({
    ok: true,
    json: async () => ({ latest_photos: [] })
  }))
  // Limpia el módulo cache para que main.js se re-evalúe en cada test
  for (const k of Object.keys(import.meta._?.cache ?? {})) delete import.meta._.cache[k]
})
