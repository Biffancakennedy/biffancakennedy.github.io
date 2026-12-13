import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { applyPageMetadata } from './metadata'
import './styles.css'

const container = document.getElementById('root')!
const path = window.location.pathname
const page = <App path={path} />
if (container.hasChildNodes() && container.dataset.path === (path.endsWith('/') ? path : path + '/')) {
  hydrateRoot(container, page)
} else {
  createRoot(container).render(page)
  applyPageMetadata(path)
}
