// Carrossel infinito de logos de moedas (estilo Stripe), com cripto.
// Logos coloridos via CDN (cryptocurrency-icons). Para deixar 100% offline,
// baixe os SVGs para /public e troque a função SRC.

import { useLang } from '../i18n/LanguageProvider.jsx'

// [ticker, nome, chave da categoria] — a categoria é traduzida em runtime.
const COINS = [
  ['btc', 'Bitcoin', 'crypto'],
  ['eth', 'Ethereum', 'network'],
  ['usdt', 'Tether', 'stable'],
  ['usdc', 'USD Coin', 'stable'],
  ['sol', 'Solana', 'network'],
  ['bnb', 'BNB', 'network'],
  ['xrp', 'XRP', 'payments'],
  ['ada', 'Cardano', 'network'],
  ['doge', 'Dogecoin', 'crypto'],
  ['ltc', 'Litecoin', 'crypto'],
  ['dot', 'Polkadot', 'network'],
  ['matic', 'Polygon', 'network'],
  ['link', 'Chainlink', 'infra'],
  ['trx', 'Tron', 'network'],
  ['avax', 'Avalanche', 'network'],
  ['xlm', 'Stellar', 'payments'],
]

const SRC = (ticker) =>
  `https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/color/${ticker}.svg`

export default function CryptoMarquee() {
  const { t } = useLang()
  const row = [...COINS, ...COINS]
  return (
    <section className="marquee-section" aria-label={t('marquee.aria')}>
      <div className="marquee">
        <ul className="marquee-track" aria-hidden="true">
          {row.map(([ticker, n, catKey], i) => (
            <li className="coin" key={i}>
              <img src={SRC(ticker)} alt={n} width="34" height="34" loading="lazy" decoding="async" />
              <span className="coin-text">
                <span className="coin-name">{n}</span>
                <span className="coin-cat">{t(`marquee.${catKey}`)}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
