import PostImage from './ui/PostImage.jsx'
import { usePosts, TAG_COLORS } from '../data/posts.js'
import { useLang } from '../i18n/LanguageProvider.jsx'

function Tag({ post }) {
  const s = TAG_COLORS[post.categoryKey] ?? { bg: 'rgba(255,255,255,0.07)', color: 'var(--ink-soft)' }
  return <span className="blog-tag" style={{ background: s.bg, color: s.color }}>{post.category}</span>
}

function RelatedCard({ post, t }) {
  return (
    <a href={`#/blog/${post.id}`} className="ba-related-card"
      onClick={() => window.scrollTo(0, 0)}>
      <div className="ba-related-img">
        <PostImage post={post} loading="lazy" />
      </div>
      <div className="ba-related-body">
        <Tag post={post} />
        <h4 className="ba-related-title">{post.title}</h4>
        <span className="ba-related-meta">{post.date} · {post.readTime} {t('blog.readSuffix')}</span>
      </div>
    </a>
  )
}

export default function BlogArticlePage({ postId }) {
  const { t } = useLang()
  const posts = usePosts()
  const post = posts.find(p => p.id === postId)

  if (!post) {
    return (
      <div className="ba-page">
        <div className="ba-not-found fg-section">
          <p className="ba-back-link-wrap">
            <a href="#/blog" className="ba-back">{t('blog.backToBlog')}</a>
          </p>
          <h1>{t('blog.notFound')}</h1>
        </div>
      </div>
    )
  }

  const related = posts.filter(p => p.id !== post.id && p.categoryKey === post.categoryKey).slice(0, 3)
  const others  = related.length < 3
    ? [...related, ...posts.filter(p => p.id !== post.id && p.categoryKey !== post.categoryKey)]
        .slice(0, 3)
    : related

  return (
    <div className="ba-page">

      {/* ── Hero image ── */}
      <div className="ba-hero-img">
        <PostImage post={post} />
        <div className="ba-hero-overlay" />
      </div>

      {/* ── Article ── */}
      <div className="ba-container fg-section">

        {/* Back navigation */}
        <div className="ba-nav">
          <a href="#/blog" className="ba-back ba-back--primary">{t('blog.backToBlog')}</a>
          <a href="#top" className="ba-back">{t('blog.homeShort')}</a>
        </div>

        {/* Header */}
        <header className="ba-header">
          <div className="ba-header-meta">
            <Tag post={post} />
            <span className="ba-date">{post.date}</span>
            <span className="ba-dot">·</span>
            <span className="ba-read">{post.readTime} {t('blog.readSuffix')}</span>
          </div>
          <h1 className="ba-title">{post.title}</h1>
          <p className="ba-excerpt">{post.excerpt}</p>
        </header>

        {/* Divider */}
        <div className="ba-divider" />

        {/* Body */}
        <article className="ba-body">
          {post.body.map((block, i) => {
            if (block.type === 'h2') return <h2 key={i} className="ba-h2">{block.text}</h2>
            if (block.type === 'p')  return <p  key={i} className="ba-p">{block.text}</p>
            return null
          })}
        </article>

        {/* Divider */}
        <div className="ba-divider" />

        {/* Related */}
        {others.length > 0 && (
          <section className="ba-related">
            <p className="ba-related-label">{t('blog.continueReading')}</p>
            <div className="ba-related-grid">
              {others.map(p => <RelatedCard key={p.id} post={p} t={t} />)}
            </div>
          </section>
        )}

      </div>
    </div>
  )
}
