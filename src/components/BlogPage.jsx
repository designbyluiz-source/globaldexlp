import { useState } from 'react'
import PostImage from './ui/PostImage.jsx'
import { usePosts, TAG_COLORS, CATEGORY_LABELS, CATEGORY_ORDER } from '../data/posts.js'
import { useLang } from '../i18n/LanguageProvider.jsx'

function Tag({ post }) {
  const s = TAG_COLORS[post.categoryKey] ?? { bg: 'rgba(255,255,255,0.07)', color: 'var(--ink-soft)' }
  return <span className="blog-tag" style={{ background: s.bg, color: s.color }}>{post.category}</span>
}

function FeaturedCard({ post, t }) {
  return (
    <a href={`#/blog/${post.id}`} className="bp-featured">
      <div className="bp-featured-text">
        <Tag post={post} />
        <h2 className="bp-featured-title">{post.title}</h2>
        <p className="bp-featured-excerpt">{post.excerpt}</p>
        <div className="bp-featured-meta">
          <span className="bp-date">{post.date}</span>
          <span className="bp-dot">·</span>
          <span className="bp-read">{post.readTime} {t('blog.readSuffix')}</span>
        </div>
        <span className="bp-featured-cta">{t('blog.readFull')}</span>
      </div>
      <div className="bp-featured-img">
        <PostImage post={post} loading="eager" />
      </div>
    </a>
  )
}

function SmallCard({ post, t }) {
  return (
    <a href={`#/blog/${post.id}`} className="bp-card">
      <div className="bp-card-img">
        <PostImage post={post} loading="lazy" />
      </div>
      <div className="bp-card-body">
        <div className="bp-card-meta">
          <Tag post={post} />
          <span className="bp-date">{post.date} · {post.readTime}</span>
        </div>
        <h3 className="bp-card-title">{post.title}</h3>
        <p className="bp-card-excerpt">{post.excerpt}</p>
        <span className="bp-card-cta">{t('blog.readMore')}</span>
      </div>
    </a>
  )
}

export default function BlogPage() {
  const { t, lang } = useLang()
  const posts = usePosts()
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')

  const featured = posts.find(p => p.featured)
  const filtered = posts.filter(p => {
    const matchCat = activeCategory === 'all' || p.categoryKey === activeCategory
    const matchSearch = search === '' ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch && !p.featured
  }).slice(0, 3)

  const labels = CATEGORY_LABELS[lang] ?? CATEGORY_LABELS.pt

  return (
    <div className="bp-page">

      {/* ── Hero ── */}
      <div className="bp-hero">
        <div className="bp-hero-inner fg-section">
          <div className="bp-hero-left">
            <a href="#top" className="ba-back" style={{ marginBottom: 20 }}>{t('blog.home')}</a>
            <p className="blog-eyebrow">{t('blog.eyebrow')}</p>
            <h1 className="bp-h1">
              {t('blog.pageTitleA')}<br />
              <span className="teal">{t('blog.pageTitleB')}</span>
            </h1>
            <p className="bp-hero-sub">
              {t('blog.pageSub')}
            </p>
          </div>
          <div className="bp-hero-right">
            <div className="bp-search-wrap">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="bp-search-icon">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                className="bp-search"
                type="text"
                placeholder={t('blog.searchPlaceholder')}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="bp-topic-pills">
              {t('blog.topics').map(topic => (
                <button key={topic} className="bp-topic-pill"
                  onClick={() => { setSearch(topic); setActiveCategory('all') }}>
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="bp-body fg-section">

        <div className="bp-cats">
          {CATEGORY_ORDER.map(key => (
            <button
              key={key}
              className={`bp-cat${activeCategory === key ? ' bp-cat--active' : ''}`}
              onClick={() => setActiveCategory(key)}
            >
              {labels[key]}
            </button>
          ))}
        </div>

        {activeCategory === 'all' && search === '' && featured && (
          <div className="bp-featured-wrap">
            <p className="bp-section-label">{t('blog.featured')}</p>
            <FeaturedCard post={featured} t={t} />
          </div>
        )}

        {filtered.length > 0 ? (
          <div className="bp-grid">
            {filtered.map(post => <SmallCard key={post.id} post={post} t={t} />)}
          </div>
        ) : (
          <div className="bp-empty">
            <p>{t('blog.emptyA')} "<strong>{search || labels[activeCategory]}</strong>".</p>
          </div>
        )}

      </div>
    </div>
  )
}
