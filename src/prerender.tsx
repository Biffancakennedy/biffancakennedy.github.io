import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { getPageMetadata } from './metadata'
import { profile } from './data/profile'
import { projectPath, projects } from './data/projects'

const template = await readFile('dist/index.html', 'utf8')
const paths = ['/', ...projects.map(project => projectPath(project.slug))]

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

for (const path of [...paths, '/404/']) {
  const { title, canonical, tags } = getPageMetadata(path)
  const structured = path === '/' ? {
    '@context': 'https://schema.org', '@type': 'Person', name: profile.name, url: profile.url,
    jobTitle: ['Data Analyst', 'Growth Operations Analyst'], sameAs: [profile.linkedin, profile.github],
  } : null
  const metadata = [
    path === '/404/' ? '<meta name="robots" content="noindex">' : '<link rel="canonical" href="' + escapeHtml(canonical) + '">',
    ...tags.map(([attr, key, value]) => '<meta ' + attr + '="' + key + '" content="' + escapeHtml(value) + '">'),
    structured ? '<script type="application/ld+json">' + JSON.stringify(structured).replaceAll('<', '\\u003c') + '</script>' : '',
  ].join('\n')
  const html = template.replace(/<title>.*?<\/title>/, '<title>' + escapeHtml(path === '/404/' ? 'Page not found | ' + profile.name : title) + '</title>')
    .replace('<!-- portfolio-meta -->', () => metadata)
    .replace('<div id="root"></div>', () => '<div id="root" data-path="' + path + '">' + renderToString(<App path={path} />) + '</div>')
  const destination = path === '/404/' ? 'dist/404.html' : join('dist', path.slice(1), 'index.html')
  await mkdir(dirname(destination), { recursive: true })
  await writeFile(destination, html)
}
await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  paths.map(path => '  <url><loc>' + escapeHtml(profile.url + path) + '</loc></url>').join('\n') + '\n</urlset>\n')
await writeFile('dist/.nojekyll', '')
await rm('dist/documents/.gitignore', { force: true })
