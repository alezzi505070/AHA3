import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './components/pages/Home';
import { About } from './components/pages/About';
import { Services } from './components/pages/Services';
import { Contact } from './components/pages/Contact';
import { NotFound } from './components/pages/NotFound';
import { NOT_FOUND, SITE_URL, findRoute, href, toPath } from './lib/routes';

const renderPage = (path: string) => {
  switch (path) {
    case '/':
      return <Home />;
    case '/about/':
      return <About />;
    case '/services/':
      return <Services />;
    case '/contact/':
      return <Contact />;
    default:
      return <NotFound />;
  }
};

function App({ initialPath }: { initialPath: string }) {
  const [path, setPath] = useState(initialPath);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      autoRaf: true,
      anchors: true,
    });

    // Open the site's own pages without reloading the whole site.
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = (event.target as Element).closest('a');
      if (!link || link.target || !link.href.startsWith(window.location.origin + href('/'))) return;

      const url = new URL(link.href);
      // A link to a section of this page: the browser scrolls to it.
      if (url.hash && url.pathname === window.location.pathname) return;

      event.preventDefault();
      if (url.href !== window.location.href) window.history.pushState(null, '', url);
      setPath(toPath(url.pathname));
      lenis.scrollTo(0);
    };
    const handleBack = () => setPath(toPath(window.location.pathname));

    document.addEventListener('click', handleClick);
    window.addEventListener('popstate', handleBack);

    return () => {
      document.removeEventListener('click', handleClick);
      window.removeEventListener('popstate', handleBack);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const route = findRoute(path);
    document.title = route.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', route.description);
    if (route !== NOT_FOUND) {
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + route.path);
    }
  }, [path]);

  return (
    <div className="font-sans min-h-screen bg-background text-foreground selection:bg-accent/30 relative" dir="rtl">
      <div className="fixed inset-0 z-[9999] pointer-events-none bg-noise" />
      <Navbar path={path} />
      <main>{renderPage(path)}</main>
      <Footer />
    </div>
  );
}

export default App;
