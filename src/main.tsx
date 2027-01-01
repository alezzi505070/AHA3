import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.tsx'
import { href, toPath } from './lib/routes'
import './index.css'

// Links shared before the pages had their own addresses ("/#/about").
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', href(toPath(window.location.hash.slice(1))))
}

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App initialPath={toPath(window.location.pathname)} />
  </StrictMode>
)

// The built pages already contain their text, for search engines and slow
// connections. An old link opens the home page file, so draw that one afresh.
if (root.dataset.path === toPath(window.location.pathname)) {
  hydrateRoot(root, app)
} else {
  root.replaceChildren()
  createRoot(root).render(app)
}
