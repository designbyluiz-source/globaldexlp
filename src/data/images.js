// Imagens cinematográficas (placeholders Unsplash, golden-hour / lifestyle / arquitetura).
// Alinhadas às diretrizes de foto da marca: luz natural quente, urbano/lifestyle,
// nunca neon/cyberpunk. Troque pelos seus próprios assets de marca quando quiser —
// basta substituir as URLs abaixo (ou apontar para arquivos em /public).

const u = (id, w = 1600, q = 75) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`

export const IMG = {
  // Hero — pôr do sol sobre a cidade, aspiracional e calmo
  hero: u('1780934592761-9e1782f4107e', 2000, 78),
  // Statement — fachada urbana em luz dourada (clima "global / soberano")
  statement: u('1771544232893-40130d4a0350', 1800),
  // Transferências via @ — laptop + café à luz da janela (cotidiano)
  transfers: u('1534430071631-854ff55eec78', 1400),
  // Segurança — textura de concreto, suave (duotone quente aplicado via CSS)
  security: u('1579724175242-0204ecac28cb', 1400),
  // CTA final — edifício com céu turquesa (amarra com o teal da marca)
  cta: u('1584259098377-91581b4f6edd', 1800),
}
