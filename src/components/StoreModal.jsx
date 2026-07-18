import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { QRCodeSVG } from 'qrcode.react'
import { useLang } from '../i18n/LanguageProvider.jsx'

// Modal (desktop) com QR Code do link da loja + botão para abrir direto.
// Carregado sob demanda (lazy) — só baixa a lib de QR quando o usuário clica.
export default function StoreModal({ url, storeLabel = 'a loja', onClose }) {
  const { t } = useLang()
  // Fecha com ESC e trava o scroll do body enquanto aberto
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  // Portal no body: garante position:fixed relativo à viewport (centralizado),
  // sem ser afetado por ancestrais com transform/animação (ex: a hero).
  return createPortal(
    <div
      className="store-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Baixar o app em ${storeLabel}`}
      onClick={onClose}
    >
      <div className="store-modal" onClick={(e) => e.stopPropagation()}>
        <button className="store-modal-close" aria-label="Fechar" onClick={onClose}>×</button>

        <h3 className="store-modal-title">{t('store.modalTitle')}</h3>
        <p className="store-modal-sub">
          {t('store.modalSub')}
        </p>

        <div className="store-modal-qr">
          <QRCodeSVG
            value={url}
            size={188}
            level="M"
            marginSize={2}
            bgColor="#ffffff"
            fgColor="#0c0a07"
          />
        </div>

        <div className="store-modal-or"><span>{t('store.or')}</span></div>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary store-modal-link"
          onClick={onClose}
        >
          {t('store.openIn')} {storeLabel}
        </a>
      </div>
    </div>,
    document.body
  )
}
