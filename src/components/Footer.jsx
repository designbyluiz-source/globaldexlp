import GlobeMark from './ui/GlobeMark.jsx'
import { useLang } from '../i18n/LanguageProvider.jsx'

const Social = ({ d, label }) => (
  <a href="#" aria-label={label}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d={d} />
    </svg>
  </a>
)

export default function Footer() {
  const { t } = useLang()
  const COLS = [
    {
      title: t('footer.colProduct'),
      links: [
        [t('footer.lkComoFunciona'), '#transferencias'],
        [t('footer.lkFeatures'), '#features'],
        [t('footer.lkTransparencia'), '#transparencia'],
        [t('footer.lkFaq'), '#faq'],
      ],
    },
    {
      title: t('footer.colCompany'),
      links: [
        [t('footer.lkCarreiras'), '#carreiras'],
        [t('footer.lkContato'), 'mailto:contato@globaldex.io'],
      ],
    },
    {
      title: t('footer.colLegal'),
      links: [
        [t('footer.lkTermos'), '#/termos/termos-de-uso'],
        [t('footer.lkPrivacidade'), '#/termos/privacidade'],
        [t('footer.lkCookies'), '#/termos/cookies'],
        [t('footer.lkCompliance'), '#/termos/pld'],
      ],
    },
  ]
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#top" className="logo" aria-label="GlobalDex">
              <GlobeMark className="logo-mark" />
              <span>
                Global<span style={{ color: 'var(--teal)' }}>Dex</span>
              </span>
            </a>
            <p>
              {t('footer.brand')}
            </p>
            <div className="socials" style={{ marginTop: 22 }}>
              <Social
                label="X"
                d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
              />
              <Social
                label="Instagram"
                d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s0-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2zm0 3.65A6.15 6.15 0 1 0 18.15 12 6.15 6.15 0 0 0 12 5.85zm0 10.15A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm6.4-10.55a1.44 1.44 0 1 1-1.44-1.44 1.44 1.44 0 0 1 1.44 1.44z"
              />
              <Social
                label="LinkedIn"
                d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.38-1.86c3.61 0 4.28 2.38 4.28 5.47v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.8 0 0 .78 0 1.74v20.52C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.74V1.74C24 .78 23.2 0 22.22 0z"
              />
            </div>
          </div>

          {COLS.map((col) => (
            <div className="footer-col" key={col.title}>
              <h3>{col.title}</h3>
              {col.links.map(([label, href]) => (
                <a key={label} href={href}>
                  {label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>{t('footer.copyright')}</span>
          <span style={{ maxWidth: 440 }}>
            {t('footer.risk')}
          </span>
        </div>

        <div className="footer-legal">
          <span>
            <a href="tel:+59895448350">+598 95 448-350</a>
            {' · '}
            <a href="mailto:contato@globaldex.io">contato@globaldex.io</a>
          </span>
          <span>{t('footer.operatedBy')}</span>
        </div>
      </div>
    </footer>
  )
}
