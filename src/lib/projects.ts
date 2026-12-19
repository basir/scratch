import fs from 'node:fs'
import path from 'node:path'

export interface Project {
  slug: string
  title: string
  description: string
  hashtags: string
  scratchId?: string
  thumbnail: string | null
  zip: string | null
  zipBytes: number | null
}

const IMAGE_EXTENSIONS = ['.webp', '.png', '.jpg', '.jpeg', '.gif', '.svg']
const projectsDir = path.resolve(process.cwd(), 'projects')
const publicDir = path.resolve(process.cwd(), 'public')
const manifestPath = path.resolve(process.cwd(), '.astro/synced-projects.json')

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const text = raw.replace(/^\uFEFF/, '')
  if (!text.startsWith('---')) return { data: {}, body: text }
  const end = text.indexOf('\n---', 3)
  if (end === -1) return { data: {}, body: text }
  const data: Record<string, string> = {}
  for (const line of text.slice(3, end).split('\n')) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (!match) continue
    let value = match[2].trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    data[match[1]] = value
  }
  return { data, body: text.slice(end + 4).replace(/^\r?\n/, '') }
}

function firstHeading(body: string): string | null {
  const match = body.match(/^#\s+(.+)$/m)
  return match?.[1]?.trim() ?? null
}

function firstParagraph(body: string): string | null {
  const paragraph = body
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .find((part) => part.length > 0 && !part.startsWith('#') && !part.startsWith('```'))
  return paragraph?.replace(/\s+/g, ' ') ?? null
}

function findFile(dir: string, extensions: string[]): string | null {
  const names = fs.readdirSync(dir)
  const match = names.find((name) => extensions.includes(path.extname(name).toLowerCase()))
  return match ?? null
}

export function getProjects(): Project[] {
  if (!fs.existsSync(projectsDir)) return []
  return fs
    .readdirSync(projectsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(projectsDir, entry.name, 'README.md')))
    .map((entry) => {
      const dir = path.join(projectsDir, entry.name)
      const readme = fs.readFileSync(path.join(dir, 'README.md'), 'utf8')
      const { data, body } = parseFrontmatter(readme)
      const zip = findFile(dir, ['.zip'])
      const thumbnail = findFile(dir, IMAGE_EXTENSIONS)
      const zipBytes = zip ? fs.statSync(path.join(dir, zip)).size : null
      return {
        slug: entry.name,
        title: data.title || firstHeading(body) || entry.name,
        description: data.description || firstParagraph(body) || '',
        hashtags: data.hashtags || '',
        scratchId: data.scratchId,
        thumbnail,
        zip,
        zipBytes,
      }
    })
    .sort((a, b) => a.title.localeCompare(b.title))
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/** Copy each project's thumbnail and zip into public/ so Pages can serve them. */
export function syncProjectAssets(): void {
  fs.mkdirSync(publicDir, { recursive: true })
  fs.writeFileSync(path.join(publicDir, '.nojekyll'), '')

  let previous: string[] = []
  if (fs.existsSync(manifestPath)) {
    previous = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as string[]
  }

  const slugs = new Set<string>()
  for (const project of getProjects()) {
    slugs.add(project.slug)
    const source = path.join(projectsDir, project.slug)
    const dest = path.join(publicDir, project.slug)
    fs.rmSync(dest, { recursive: true, force: true })
    fs.mkdirSync(dest, { recursive: true })
    for (const file of [project.thumbnail, project.zip]) {
      if (!file) continue
      fs.copyFileSync(path.join(source, file), path.join(dest, file))
    }
  }

  for (const slug of previous) {
    if (!slugs.has(slug)) fs.rmSync(path.join(publicDir, slug), { recursive: true, force: true })
  }

  fs.mkdirSync(path.dirname(manifestPath), { recursive: true })
  fs.writeFileSync(manifestPath, JSON.stringify([...slugs]))
}
