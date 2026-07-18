import { lazy, Suspense, useEffect, useState } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import StatsBand from './components/StatsBand.jsx'
import PageBanner from './components/PageBanner.jsx'
import FloatingSupport from './components/FloatingSupport.jsx'

const AtTransfers  = lazy(() => import('./components/AtTransfers.jsx'))
const GlobalTransfers = lazy(() => import('./components/GlobalTransfers.jsx'))
const CryptoMarquee  = lazy(() => import('./components/CryptoMarquee.jsx'))
const FeaturesBento  = lazy(() => import('./components/FeaturesBento.jsx'))
const Transparency   = lazy(() => import('./components/Transparency.jsx'))
const Yields         = lazy(() => import('./components/Yields.jsx'))
const FAQ            = lazy(() => import('./components/FAQ.jsx'))
const FinalCTA       = lazy(() => import('./components/FinalCTA.jsx'))
const Blog           = lazy(() => import('./components/Blog.jsx'))
const BlogPage          = lazy(() => import('./components/BlogPage.jsx'))
const BlogArticlePage   = lazy(() => import('./components/BlogArticlePage.jsx'))
const Careers        = lazy(() => import('./components/Careers.jsx'))
const Footer         = lazy(() => import('./components/Footer.jsx'))
const TermosPage     = lazy(() => import('./components/TermosPage.jsx'))

function preloadSections() {
  void import('./components/AtTransfers.jsx')
  void import('./components/GlobalTransfers.jsx')
  void import('./components/CryptoMarquee.jsx')
  void import('./components/FeaturesBento.jsx')
  void import('./components/Transparency.jsx')
  void import('./components/Yields.jsx')
  void import('./components/FAQ.jsx')
  void import('./components/Blog.jsx')
  void import('./components/Careers.jsx')
  void import('./components/Footer.jsx')
}

function getRoute(hash) {
  if (hash.startsWith('#/termos/'))  return 'termos'
  if (hash.startsWith('#/blog/'))    return 'article'
  if (hash === '#/blog')             return 'blog'
  return 'home'
}

function getArticleId(hash) {
  const m = hash.match(/^#\/blog\/(\d+)$/)
  return m ? parseInt(m[1], 10) : null
}

export default function App() {
  const [route, setRoute] = useState(() => getRoute(window.location.hash))
  const [articleId, setArticleId] = useState(() => getArticleId(window.location.hash))

  useEffect(() => {
    const onHashChange = () => {
      const r = getRoute(window.location.hash)
      setRoute(r)
      setArticleId(getArticleId(window.location.hash))
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (route === 'home') {
      if ('requestIdleCallback' in window) {
        const id = requestIdleCallback(preloadSections, { timeout: 2500 })
        return () => cancelIdleCallback(id)
      }
      const t = setTimeout(preloadSections, 400)
      return () => clearTimeout(t)
    }
  }, [route])

  // ── Termos subpage ──
  if (route === 'termos') {
    return (
      <>
        <Navbar />
        <Suspense fallback={null}><TermosPage /></Suspense>
        <Suspense fallback={null}><Footer /></Suspense>
        <FloatingSupport />
        <SpeedInsights />
      </>
    )
  }

  // ── Blog subpage ──
  if (route === 'blog') {
    return (
      <>
        <Navbar />
        <Suspense fallback={null}><BlogPage /></Suspense>
        <Suspense fallback={null}><Footer /></Suspense>
        <FloatingSupport />
        <SpeedInsights />
      </>
    )
  }

  // ── Blog article ──
  if (route === 'article') {
    return (
      <>
        <Navbar />
        <Suspense fallback={null}><BlogArticlePage postId={articleId} /></Suspense>
        <Suspense fallback={null}><Footer /></Suspense>
        <FloatingSupport />
        <SpeedInsights />
      </>
    )
  }

  // ── Landing page ──
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBand />
        <Suspense fallback={null}><CryptoMarquee /></Suspense>
        <Suspense fallback={null}><GlobalTransfers /></Suspense>
        <Suspense fallback={null}><Transparency /></Suspense>
        <Suspense fallback={null}><AtTransfers /></Suspense>
        <Suspense fallback={null}><FeaturesBento /></Suspense>
        <Suspense fallback={null}><Yields /></Suspense>
        <PageBanner />
        <Suspense fallback={null}><FAQ /></Suspense>
        <Suspense fallback={null}><Blog /></Suspense>
        <Suspense fallback={null}><Careers /></Suspense>
      </main>
      <Suspense fallback={null}><Footer /></Suspense>
      <FloatingSupport />
      <SpeedInsights />
    </>
  )
}
