const scriptFiles = import.meta.glob('../scripts/*.{js,md}', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const testFiles = import.meta.glob('../../test/*.{spec,bench}.js', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function toKebabCase(str) {
  return str
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()
}

function toTitle(str) {
  return str
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/^./, (c) => c.toUpperCase())
}

function normalizeId(rawBase) {
  const withoutImprove = rawBase.replace(/^improve/i, '')
  return withoutImprove.charAt(0).toLowerCase() + withoutImprove.slice(1)
}

/**
 * Loads all algorithm solutions, AI-improved versions, Markdown notes,
 * Vitest specs, and benchmarks statically at Vite build time.
 */
export function loadAlgorithms() {
  const byId = new Map()

  const ensureEntry = (id) => {
    if (!byId.has(id)) {
      byId.set(id, {
        id,
        slug: toKebabCase(id),
        title: toTitle(id),
        myCode: null,
        aiCode: null,
        myNotes: null,
        aiNotes: null,
        specCode: null,
        benchCode: null,
      })
    }
    return byId.get(id)
  }

  for (const [filePath, content] of Object.entries(scriptFiles)) {
    const fileName = filePath.split('/').pop() ?? ''
    const match = /^(.+)\.(js|md)$/.exec(fileName)
    if (!match) continue

    const [, rawBase, ext] = match
    const isAi = /^improve/i.test(rawBase)
    const id = isAi ? normalizeId(rawBase) : rawBase
    const entry = ensureEntry(id)

    if (ext === 'js') {
      if (isAi) entry.aiCode = content
      else entry.myCode = content
    } else if (ext === 'md') {
      if (isAi) entry.aiNotes = content
      else entry.myNotes = content
    }
  }

  for (const [filePath, content] of Object.entries(testFiles)) {
    const fileName = filePath.split('/').pop() ?? ''
    const match = /^(.+)\.(spec|bench)\.js$/.exec(fileName)
    if (!match) continue

    const [, rawBase, kind] = match
    const targetSlug = toKebabCase(rawBase.replace(/-counter$/, 'Counter'))
    const entry = Array.from(byId.values()).find(
      (item) =>
        item.slug === toKebabCase(rawBase) ||
        item.slug === targetSlug ||
        item.id.toLowerCase() === rawBase.replace(/-/g, '').toLowerCase()
    )
    if (!entry) continue

    if (kind === 'spec') entry.specCode = content
    else if (kind === 'bench') entry.benchCode = content
  }

  return Array.from(byId.values()).sort((a, b) => a.title.localeCompare(b.title))
}
