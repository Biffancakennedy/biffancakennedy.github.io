import { profile } from './data/profile'
import { projectPath, projects } from './data/projects'

export function getPageMetadata(path: string) {
  const normalized = path.endsWith('/') ? path : path + '/'
  const project = projects.find(item => projectPath(item.slug) === normalized)
  const title = project ? project.title + ' | Biffanca Allya Kenedy' : profile.name + ' | Data & Growth Operations Analyst'
  const description = project?.description ?? 'Portfolio of Biffanca Allya Kenedy, Data Analyst and Growth Operations Analyst. Explore case studies in business intelligence, data automation, and customer analytics.'
  const canonical = profile.url + (project ? normalized : '/')
  const image = profile.url + (project?.images?.length ? '/projects/taxi-cover.webp' : '/images/social-preview.png')
  const imageAlt = project?.images?.[0]?.alt ?? 'Biffanca Allya Kenedy, Data Analyst and Growth Operations Analyst'
  const tags = [
    ['name', 'description', description],
    ['property', 'og:type', project ? 'article' : 'website'],
    ['property', 'og:site_name', profile.name],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:url', canonical],
    ['property', 'og:image', image],
    ['property', 'og:image:alt', imageAlt],
    ['name', 'twitter:card', 'summary_large_image'],
  ]
  return { title, canonical, tags }
}

export function applyPageMetadata(path: string) {
  const { title, canonical, tags } = getPageMetadata(path)
  document.title = title
  for (const [attribute, key, value] of tags) {
    const element = document.createElement('meta')
    element.setAttribute(attribute, key)
    element.content = value
    document.head.append(element)
  }
  const link = document.createElement('link')
  link.rel = 'canonical'
  link.href = canonical
  document.head.append(link)
}
