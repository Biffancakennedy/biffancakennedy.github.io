import { Footer, Header } from './components/Site'
import { ProjectDetail } from './components/Projects'
import { projectPath, projects } from './data/projects'
import { Home } from './pages/Home'

export function App({ path }: { path: string }) {
  const home = path === '/'
  const normalized = path.endsWith('/') ? path : path + '/'
  const project = projects.find(item => projectPath(item.slug) === normalized)
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <Header home={home} />
    {home ? <Home /> : project ? <ProjectDetail project={project} /> :
      <main id="main"><section id="home" className="wrap section"><h1>Page not found</h1><a href="/#projects" className="text-link">Browse projects</a></section></main>}
    <Footer />
  </>
}
