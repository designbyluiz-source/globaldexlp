import Reveal from './ui/Reveal.jsx'
import PostImage from './ui/PostImage.jsx'
import { usePosts, TAG_COLORS } from '../data/posts.js'
import { useLang } from '../i18n/LanguageProvider.jsx'

function Tag({ post }) {
  const s = TAG_COLORS[post.categoryKey] ?? { bg: 'rgba(255,255,255,0.07)', color: 'var(--ink-soft)' }
  return <span className="blog-tag" style={{ background: s.bg, color: s.color }}>{post.category}</span>
}

function BlogCard({ post, delay, readMore }) {
  return (
    <Reveal y={24} delay={delay} className="blog-col">
      <a href={`#/blog/${post.id}`} className="blog-card">
        <div className="blog-card-img">
          <PostImage post={post} loading="lazy" />
        </div>
        <div className="blog-card-body">
          <div className="blog-card-tags">
            <Tag post={post} />
          </div>
          <h3 className="blog-card-title">{post.title}</h3>
          <p className="blog-card-excerpt">{post.excerpt}</p>
          <span className="blog-card-cta">{readMore}</span>
        </div>
      </a>
    </Reveal>
  )
}

export default function Blog() {
  const { t } = useLang()
  const posts = usePosts()
  const PREVIEW = posts.slice(0, 3)

  return (
    <section id="blog" className="fg-section blog-section">
      <div className="blog-header">
        <Reveal>
          <p className="blog-eyebrow">{t('blog.eyebrow')}</p>
          <h2 className="h2">
            {t('blog.homeTitleA')}<br />
            <span className="teal">{t('blog.homeTitleB')}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.06}>
          <a href="#/blog" className="blog-all-link">{t('blog.seeAll')}</a>
        </Reveal>
      </div>

      <div className="blog-grid">
        {PREVIEW.map((post, i) => (
          <BlogCard key={post.id} post={post} delay={0.05 + i * 0.07} readMore={t('blog.readMore')} />
        ))}
      </div>
    </section>
  )
}
