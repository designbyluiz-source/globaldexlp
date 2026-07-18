import { useState, useCallback, lazy, Suspense } from 'react'
import { IconApple, IconGooglePlay } from './icons.jsx'
import { useLang } from '../../i18n/LanguageProvider.jsx'

const StoreModal = lazy(() => import('../StoreModal.jsx'))

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.bandex&hl=pt_BR'

// Desktop = ponteiro fino (mouse) e tela larga. Em toque/mobile abrimos o
// link direto, já que escanear o QR no próprio aparelho não faz sentido.
const isDesktop = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: fine)').matches &&
  window.matchMedia('(min-width: 768px)').matches

// Botões de loja no estilo chainless (badge em vidro escuro).
export default function StoreButtons({ className = '' }) {
  const { t } = useLang()
  const [storeModal, setStoreModal] = useState(null) // { url, storeLabel } | null

  // No desktop, abre o modal com QR; no mobile/toque, deixa o link seguir.
  const handleStoreClick = useCallback((e, url, storeLabel) => {
    if (isDesktop()) {
      e.preventDefault()
      setStoreModal({ url, storeLabel })
    }
  }, [])

  return (
    <div className={`store-buttons ${className}`}>
      {/* Apple Store — em breve */}
      <div className="store-btn store-btn--disabled" aria-label={`App Store — ${t('store.soon')}`} aria-disabled="true">
        <IconApple className="si" width={23} height={23} />
        <span className="st-text">
          <span className="st-top">{t('store.soonTop')}</span>
          <span className="st-main">{t('store.appStore')}</span>
        </span>
        <span className="store-btn-soon">{t('store.soon')}</span>
      </div>

      {/* Google Play */}
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="store-btn"
        aria-label="Baixar no Google Play"
        aria-haspopup="dialog"
        onClick={(e) => handleStoreClick(e, PLAY_STORE_URL, 'Google Play')}
      >
        <IconGooglePlay className="si" width={22} height={22} />
        <span className="st-text">
          <span className="st-top">{t('store.availTop')}</span>
          <span className="st-main">{t('store.googlePlay')}</span>
        </span>
      </a>

      {storeModal && (
        <Suspense fallback={null}>
          <StoreModal
            url={storeModal.url}
            storeLabel={storeModal.storeLabel}
            onClose={() => setStoreModal(null)}
          />
        </Suspense>
      )}
    </div>
  )
}
