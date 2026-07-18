# GlobalDex — Landing Page

Landing page da **GlobalDex** — _cripto para a vida real_.
Estética editorial e cinematográfica em tema escuro quente: fundo espresso,
tipografia da marca, acento teal e fotografia em luz dourada.

## Stack

- **React 18** + **Vite 5**
- **Framer Motion** — reveals com blur no scroll, contadores, microinterações
- Tipografia da marca: **Unbounded** (títulos) + **Plus Jakarta Sans** (texto)
- Acento da marca: teal `#00c3a6` sobre fundo escuro quente (espresso)

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:5173
```

Build de produção:

```bash
npm run build
npm run preview
```

> Requer Node 18+.

## Estrutura

```
src/
├─ App.jsx                 # composição das seções
├─ index.css               # design system (tema escuro quente, tokens da marca)
├─ data/images.js          # URLs das imagens cinematográficas (fáceis de trocar)
├─ components/
│  ├─ Navbar.jsx           # pill flutuante em vidro
│  ├─ Hero.jsx             # hero cinematográfico full-bleed
│  ├─ AtTransfers.jsx      # transferências via @ (media card)
│  ├─ Statement.jsx        # frase editorial sobre imagem full-bleed
│  ├─ Security.jsx         # segurança em camadas (01·02·03)
│  ├─ Transparency.jsx     # transparência de taxas (no lugar de "planos")
│  ├─ StatsBand.jsx        # números da rede
│  ├─ Yields.jsx           # rendimentos & crédito
│  ├─ FinalCTA.jsx         # criar conta (cinematográfico)
│  ├─ Footer.jsx
│  └─ ui/                  # Logo, GlobeMark, Reveal, Counter, TiltCard, ícones
└─ assets/                 # SVGs oficiais da marca
```

## Fotografia

As imagens são **placeholders do Unsplash** (golden-hour, lifestyle e arquitetura),
alinhadas às diretrizes de foto do brand book (luz natural quente, nunca neon/cyberpunk).
Para usar as suas próprias fotos, edite as URLs em `src/data/images.js` ou aponte para
arquivos em `/public`.

## Notas de marca

- Voz objetiva, transparente e sem _hype_: sem FOMO, promessas de lucro ou "risco zero".
- Sem eyebrows (rótulos de seção) e sem comparações do tipo "não é X, é Y".
- Taxas e prazos sempre visíveis (valores na landing são ilustrativos).
- Respeita `prefers-reduced-motion`.

---

© 2026 GlobalDex.
