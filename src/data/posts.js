import { useLang } from '../i18n/LanguageProvider.jsx'

// Cores por categoria (chave estável, independente de idioma)
export const TAG_COLORS = {
  market:     { bg: 'rgba(0,195,166,0.12)',   color: 'var(--teal)' },
  education:  { bg: 'rgba(90,160,255,0.12)',  color: '#7bb3ff' },
  regulation: { bg: 'rgba(255,195,80,0.12)',  color: '#ffc34d' },
  defi:       { bg: 'rgba(200,130,255,0.12)', color: '#c882ff' },
  web3:       { bg: 'rgba(255,120,80,0.12)',  color: '#ff9070' },
}

// Rótulos de categoria por idioma
export const CATEGORY_LABELS = {
  pt: { all: 'Todos', market: 'Mercado', education: 'Educação', regulation: 'Regulação', defi: 'DeFi', web3: 'Web3' },
  en: { all: 'All',   market: 'Market',  education: 'Education', regulation: 'Regulation', defi: 'DeFi', web3: 'Web3' },
  es: { all: 'Todos', market: 'Mercado', education: 'Educación', regulation: 'Regulación', defi: 'DeFi', web3: 'Web3' },
}

export const CATEGORY_ORDER = ['all', 'market', 'education', 'regulation', 'defi', 'web3']

const p = (pt, en, es) => ({ pt, en, es })

// Cada campo textual é localizado: { pt, en, es }
const RAW = [
  {
    id: 1, featured: true, categoryKey: 'market',
    date: p('18 Jun 2025', 'Jun 18, 2025', '18 jun 2025'),
    readTime: '4 min', img: '/blog-bitcoin.jpg',
    imgAlt: p('Bitcoin dourado', 'Golden Bitcoin', 'Bitcoin dorado'),
    title: p(
      'Bitcoin ultrapassa US$ 100 mil e consolida novo patamar histórico',
      'Bitcoin tops US$100k and consolidates a new all-time high',
      'Bitcoin supera los US$100 mil y consolida un nuevo máximo histórico',
    ),
    excerpt: p(
      'Após meses de acumulação institucional e aprovação dos ETFs spot, o BTC confirma rompimento da barreira psicológica e analistas revisam projeções para o ciclo.',
      'After months of institutional accumulation and spot ETF approval, BTC breaks the psychological barrier and analysts revise their cycle projections.',
      'Tras meses de acumulación institucional y la aprobación de los ETF spot, el BTC rompe la barrera psicológica y los analistas revisan sus proyecciones del ciclo.',
    ),
    body: [
      { type: 'p', text: p(
        'O Bitcoin (BTC) superou a marca histórica de US$ 100.000 nesta semana, consolidando uma alta de mais de 60% desde o início de 2025 e marcando um novo capítulo na adoção global do ativo digital mais valioso do mundo. O rompimento foi acompanhado de volumes recordes em exchanges reguladas e de um fluxo expressivo de capital institucional via ETFs spot aprovados pela SEC.',
        'Bitcoin (BTC) surpassed the historic mark of US$100,000 this week, consolidating a gain of more than 60% since the start of 2025 and marking a new chapter in the global adoption of the world’s most valuable digital asset. The breakout came with record volumes on regulated exchanges and a strong flow of institutional capital via SEC-approved spot ETFs.',
        'Bitcoin (BTC) superó la marca histórica de US$100.000 esta semana, consolidando una subida de más del 60% desde inicios de 2025 y marcando un nuevo capítulo en la adopción global del activo digital más valioso del mundo. La ruptura vino acompañada de volúmenes récord en exchanges reguladas y de un fuerte flujo de capital institucional vía ETF spot aprobados por la SEC.',
      )},
      { type: 'h2', text: p(
        'O papel dos ETFs na consolidação do preço',
        'The role of ETFs in consolidating the price',
        'El papel de los ETF en la consolidación del precio',
      )},
      { type: 'p', text: p(
        'Desde a aprovação dos ETFs spot de Bitcoin nos Estados Unidos, em janeiro de 2024, o mercado passou por uma transformação estrutural. Fundos como o BlackRock iShares Bitcoin Trust (IBIT) e o Fidelity Wise Origin Bitcoin Fund (FBTC) acumularam juntos mais de US$ 60 bilhões em ativos sob gestão, tornando-se os maiores compradores marginais do ativo. Esse fluxo contínuo e previsível de capital criou uma nova camada de demanda que os ciclos anteriores não tinham.',
        'Since the approval of spot Bitcoin ETFs in the United States in January 2024, the market has undergone a structural transformation. Funds like the BlackRock iShares Bitcoin Trust (IBIT) and the Fidelity Wise Origin Bitcoin Fund (FBTC) together accumulated more than US$60 billion in assets under management, becoming the largest marginal buyers of the asset. This continuous, predictable flow of capital created a new layer of demand that previous cycles lacked.',
        'Desde la aprobación de los ETF spot de Bitcoin en Estados Unidos, en enero de 2024, el mercado vivió una transformación estructural. Fondos como el BlackRock iShares Bitcoin Trust (IBIT) y el Fidelity Wise Origin Bitcoin Fund (FBTC) acumularon juntos más de US$60 mil millones en activos bajo gestión, convirtiéndose en los mayores compradores marginales del activo. Ese flujo continuo y previsible de capital creó una nueva capa de demanda que los ciclos anteriores no tenían.',
      )},
      { type: 'h2', text: p(
        'Fundamentos macro favoráveis',
        'Favorable macro fundamentals',
        'Fundamentos macro favorables',
      )},
      { type: 'p', text: p(
        'Além da demanda institucional, o contexto macroeconômico contribuiu para o movimento. Com os bancos centrais iniciando ciclos de corte de juros e a inflação mostrando sinais de controle em economias desenvolvidas, o Bitcoin voltou a ser posicionado como reserva de valor e hedge contra a desvalorização do dólar. Analistas do JPMorgan e da Standard Chartered revisaram suas projeções para US$ 120.000 e US$ 150.000 até o fim do ano, respectivamente.',
        'Beyond institutional demand, the macroeconomic backdrop supported the move. With central banks starting rate-cut cycles and inflation showing signs of control in developed economies, Bitcoin was again positioned as a store of value and a hedge against dollar depreciation. Analysts at JPMorgan and Standard Chartered revised their projections to US$120,000 and US$150,000 by year-end, respectively.',
        'Además de la demanda institucional, el contexto macroeconómico impulsó el movimiento. Con los bancos centrales iniciando ciclos de recorte de tasas y la inflación mostrando señales de control en economías desarrolladas, el Bitcoin volvió a posicionarse como reserva de valor y cobertura ante la devaluación del dólar. Analistas de JPMorgan y Standard Chartered revisaron sus proyecciones a US$120.000 y US$150.000 para fin de año, respectivamente.',
      )},
      { type: 'h2', text: p(
        'O que esperar daqui pra frente?',
        'What to expect from here?',
        '¿Qué esperar de ahora en adelante?',
      )},
      { type: 'p', text: p(
        'Após romper a barreira de seis dígitos, o mercado debate os próximos níveis de resistência. Historicamente, rompimentos de máximas históricas tendem a ser seguidos por uma fase de consolidação antes de novas altas. O halving de abril de 2024, que reduziu a emissão de novos bitcoins à metade, continua exercendo pressão deflacionária sobre a oferta — um elemento que, combinado com a demanda crescente, pode sustentar preços elevados por tempo prolongado.',
        'After breaking the six-figure barrier, the market is debating the next resistance levels. Historically, breakouts of all-time highs tend to be followed by a consolidation phase before further gains. The April 2024 halving, which cut the issuance of new bitcoins in half, continues to exert deflationary pressure on supply — a factor that, combined with rising demand, could sustain elevated prices for an extended period.',
        'Tras romper la barrera de seis cifras, el mercado debate los próximos niveles de resistencia. Históricamente, las rupturas de máximos históricos suelen ir seguidas de una fase de consolidación antes de nuevas subidas. El halving de abril de 2024, que redujo a la mitad la emisión de nuevos bitcoins, sigue ejerciendo presión deflacionaria sobre la oferta — un factor que, combinado con la creciente demanda, puede sostener precios elevados durante un periodo prolongado.',
      )},
      { type: 'p', text: p(
        'Para investidores, o momento exige cautela. A volatilidade permanece alta e movimentos de 20–30% de correção são comuns mesmo em ciclos altistas. Diversificação, gestão de risco e horizonte de longo prazo continuam sendo os princípios mais sólidos para navegar o mercado de criptoativos.',
        'For investors, the moment calls for caution. Volatility remains high and 20–30% corrections are common even in bull cycles. Diversification, risk management and a long-term horizon remain the soundest principles for navigating the crypto-asset market.',
        'Para los inversores, el momento exige cautela. La volatilidad sigue alta y las correcciones del 20–30% son comunes incluso en ciclos alcistas. La diversificación, la gestión de riesgo y un horizonte de largo plazo siguen siendo los principios más sólidos para navegar el mercado de criptoactivos.',
      )},
    ],
  },
  {
    id: 2, categoryKey: 'education',
    date: p('12 Jun 2025', 'Jun 12, 2025', '12 jun 2025'),
    readTime: '6 min', img: '/blog-staking.png',
    imgAlt: p('Ilustração de staking', 'Staking illustration', 'Ilustración de staking'),
    title: p(
      'Staking: como fazer seu cripto trabalhar por você',
      'Staking: how to make your crypto work for you',
      'Staking: cómo hacer que tu cripto trabaje por ti',
    ),
    excerpt: p(
      'Entenda como o staking funciona, quais redes oferecem os melhores rendimentos e os riscos que você precisa conhecer antes de começar.',
      'Understand how staking works, which networks offer the best yields, and the risks you need to know before getting started.',
      'Entiende cómo funciona el staking, qué redes ofrecen los mejores rendimientos y los riesgos que debes conocer antes de empezar.',
    ),
    body: [
      { type: 'p', text: p(
        'O staking é uma das formas mais populares de gerar rendimentos passivos com criptoativos. Em redes que utilizam o mecanismo de consenso Proof of Stake (PoS), os detentores de tokens podem "travar" seus ativos como garantia para validar transações e, em troca, receber recompensas periódicas em forma de novos tokens. É uma alternativa mais sustentável à mineração e com menor barreira de entrada.',
        'Staking is one of the most popular ways to generate passive income with crypto-assets. On networks that use the Proof of Stake (PoS) consensus mechanism, token holders can "lock" their assets as collateral to validate transactions and, in return, receive periodic rewards in the form of new tokens. It’s a more sustainable alternative to mining with a lower barrier to entry.',
        'El staking es una de las formas más populares de generar ingresos pasivos con criptoactivos. En redes que usan el mecanismo de consenso Proof of Stake (PoS), los poseedores de tokens pueden "bloquear" sus activos como garantía para validar transacciones y, a cambio, recibir recompensas periódicas en forma de nuevos tokens. Es una alternativa más sostenible a la minería y con menor barrera de entrada.',
      )},
      { type: 'h2', text: p('Como o staking funciona na prática', 'How staking works in practice', 'Cómo funciona el staking en la práctica') },
      { type: 'p', text: p(
        'Quando você faz staking de um criptoativo, está essencialmente delegando seus tokens a um validador da rede — ou se tornando um validador você mesmo, dependendo do volume mínimo exigido. Esses validadores são responsáveis por confirmar blocos de transações e manter a integridade da blockchain. Em contrapartida, a rede distribui recompensas proporcionais ao valor em staking, geralmente expressas como APY (rendimento percentual anual).',
        'When you stake a crypto-asset, you are essentially delegating your tokens to a network validator — or becoming a validator yourself, depending on the minimum required. These validators are responsible for confirming blocks of transactions and maintaining the integrity of the blockchain. In return, the network distributes rewards proportional to the amount staked, usually expressed as APY (annual percentage yield).',
        'Cuando haces staking de un criptoactivo, esencialmente delegas tus tokens a un validador de la red — o te conviertes en validador tú mismo, según el mínimo exigido. Esos validadores se encargan de confirmar bloques de transacciones y mantener la integridad de la blockchain. A cambio, la red distribuye recompensas proporcionales al monto en staking, normalmente expresadas como APY (rendimiento porcentual anual).',
      )},
      { type: 'h2', text: p('Principais redes e rendimentos atuais', 'Main networks and current yields', 'Principales redes y rendimientos actuales') },
      { type: 'p', text: p(
        'Ethereum (ETH) oferece atualmente em torno de 4–5% ao ano em staking nativo. Solana (SOL) e Cardano (ADA) variam entre 5–7%. Polkadot (DOT) e Cosmos (ATOM) costumam oferecer taxas mais altas, entre 8–15%, refletindo um risco e volatilidade maiores. Plataformas de liquid staking como Lido permitem staking sem perder liquidez, emitindo um token derivado que pode ser usado em protocolos DeFi.',
        'Ethereum (ETH) currently offers around 4–5% per year in native staking. Solana (SOL) and Cardano (ADA) range between 5–7%. Polkadot (DOT) and Cosmos (ATOM) tend to offer higher rates, between 8–15%, reflecting greater risk and volatility. Liquid staking platforms like Lido allow staking without losing liquidity, issuing a derivative token that can be used in DeFi protocols.',
        'Ethereum (ETH) ofrece actualmente alrededor de 4–5% anual en staking nativo. Solana (SOL) y Cardano (ADA) varían entre 5–7%. Polkadot (DOT) y Cosmos (ATOM) suelen ofrecer tasas más altas, entre 8–15%, reflejando mayor riesgo y volatilidad. Plataformas de liquid staking como Lido permiten hacer staking sin perder liquidez, emitiendo un token derivado que puede usarse en protocolos DeFi.',
      )},
      { type: 'h2', text: p('Riscos que você precisa conhecer', 'Risks you need to know', 'Riesgos que debes conocer') },
      { type: 'p', text: p(
        'O staking não é isento de riscos. O principal é o slashing: se o validador que você escolheu agir de forma desonesta ou tiver problemas técnicos, parte dos tokens em staking pode ser confiscada pela rede como penalidade. Além disso, períodos de lock-up (bloqueio) podem impedir o acesso aos seus ativos durante quedas de preço, e os rendimentos são pagos no mesmo ativo em staking — sujeito à volatilidade do mercado.',
        'Staking is not risk-free. The main one is slashing: if the validator you chose acts dishonestly or has technical problems, part of the staked tokens can be confiscated by the network as a penalty. In addition, lock-up periods can prevent access to your assets during price drops, and rewards are paid in the same staked asset — subject to market volatility.',
        'El staking no está exento de riesgos. El principal es el slashing: si el validador que elegiste actúa de forma deshonesta o tiene problemas técnicos, parte de los tokens en staking puede ser confiscada por la red como penalización. Además, los periodos de bloqueo pueden impedir el acceso a tus activos durante caídas de precio, y las recompensas se pagan en el mismo activo en staking — sujeto a la volatilidad del mercado.',
      )},
      { type: 'p', text: p(
        'A GlobalDex oferece staking integrado com validadores auditados e seguros, permitindo que você acompanhe seus rendimentos em tempo real diretamente no aplicativo. Com suporte a múltiplas redes e sem taxas ocultas, é possível começar com qualquer valor disponível em sua conta.',
        'GlobalDex offers integrated staking with audited, secure validators, letting you track your rewards in real time directly in the app. With support for multiple networks and no hidden fees, you can start with any amount available in your account.',
        'GlobalDex ofrece staking integrado con validadores auditados y seguros, permitiéndote seguir tus rendimientos en tiempo real directamente en la app. Con soporte para múltiples redes y sin comisiones ocultas, puedes empezar con cualquier monto disponible en tu cuenta.',
      )},
    ],
  },
  {
    id: 3, categoryKey: 'regulation',
    date: p('5 Jun 2025', 'Jun 5, 2025', '5 jun 2025'),
    readTime: '5 min', img: '/blog-regulacao.jpg',
    imgAlt: p('Regulamentação cripto', 'Crypto regulation', 'Regulación cripto'),
    title: p(
      'O que muda com a regulação de criptoativos em 2025?',
      'What changes with crypto-asset regulation in 2025?',
      '¿Qué cambia con la regulación de criptoactivos en 2025?',
    ),
    excerpt: p(
      'Brasil, EUA e Europa avançam com marcos regulatórios. Veja o que isso significa para usuários, exchanges e o futuro do setor.',
      'Brazil, the US and Europe advance regulatory frameworks. See what it means for users, exchanges and the future of the sector.',
      'Brasil, EE. UU. y Europa avanzan con marcos regulatorios. Mira qué significa para usuarios, exchanges y el futuro del sector.',
    ),
    body: [
      { type: 'p', text: p(
        '2025 está sendo um ano decisivo para a regulação de criptoativos em todo o mundo. Após anos de incerteza jurídica, as principais economias globais estão consolidando seus marcos regulatórios — com implicações diretas para usuários, exchanges e o ecossistema cripto como um todo.',
        '2025 is proving to be a decisive year for crypto-asset regulation worldwide. After years of legal uncertainty, the major global economies are consolidating their regulatory frameworks — with direct implications for users, exchanges and the crypto ecosystem as a whole.',
        '2025 está siendo un año decisivo para la regulación de criptoactivos en todo el mundo. Tras años de incertidumbre jurídica, las principales economías globales están consolidando sus marcos regulatorios — con implicaciones directas para usuarios, exchanges y el ecosistema cripto en su conjunto.',
      )},
      { type: 'h2', text: p('Brasil: avanços do Banco Central', 'Brazil: Central Bank advances', 'Brasil: avances del Banco Central') },
      { type: 'p', text: p(
        'No Brasil, o Banco Central assumiu a supervisão das exchanges de criptoativos a partir de 2024, exigindo autorização prévia para operação e implementação de regras de KYC, PLD e relatórios de transações suspeitas. Em 2025, entram em vigor requisitos adicionais de segregação de patrimônio e auditoria independente. Para o usuário, isso significa maior proteção e mais segurança na escolha de uma plataforma regulada.',
        'In Brazil, the Central Bank took over supervision of crypto-asset exchanges from 2024, requiring prior authorization to operate and the implementation of KYC, AML rules and suspicious-transaction reporting. In 2025, additional requirements for asset segregation and independent auditing take effect. For users, this means greater protection and more security when choosing a regulated platform.',
        'En Brasil, el Banco Central asumió la supervisión de las exchanges de criptoactivos desde 2024, exigiendo autorización previa para operar e implementación de reglas de KYC, PLD e informes de transacciones sospechosas. En 2025 entran en vigor requisitos adicionales de segregación de patrimonio y auditoría independiente. Para el usuario, esto significa mayor protección y más seguridad al elegir una plataforma regulada.',
      )},
      { type: 'h2', text: p('Europa: MiCA em pleno vigor', 'Europe: MiCA in full force', 'Europa: MiCA en plena vigencia') },
      { type: 'p', text: p(
        'O regulamento europeu de criptoativos (MiCA) entrou em pleno vigor em dezembro de 2024, criando o primeiro framework regulatório abrangente para o setor no bloco. Exchanges e emissores de tokens precisam obter licença específica, publicar white papers padronizados e manter reservas comprovadas para stablecoins. O MiCA se tornou referência global e já influencia discussões regulatórias em outros países.',
        'The European crypto-asset regulation (MiCA) came into full force in December 2024, creating the first comprehensive regulatory framework for the sector in the bloc. Exchanges and token issuers must obtain a specific license, publish standardized white papers and maintain proven reserves for stablecoins. MiCA has become a global benchmark and already influences regulatory discussions in other countries.',
        'El reglamento europeo de criptoactivos (MiCA) entró en plena vigencia en diciembre de 2024, creando el primer marco regulatorio integral para el sector en el bloque. Las exchanges y los emisores de tokens deben obtener una licencia específica, publicar white papers estandarizados y mantener reservas comprobadas para las stablecoins. MiCA se convirtió en referencia global y ya influye en debates regulatorios de otros países.',
      )},
      { type: 'h2', text: p('EUA: clareza regulatória após anos de conflito', 'US: regulatory clarity after years of conflict', 'EE. UU.: claridad regulatoria tras años de conflicto') },
      { type: 'p', text: p(
        'Nos Estados Unidos, o Congresso aprovou em 2025 o Digital Asset Market Structure Act, que divide a supervisão entre a SEC (para tokens classificados como valores mobiliários) e a CFTC (para commodities digitais como Bitcoin e Ether). A clareza regulatória já impulsionou novos IPOs de empresas cripto e atraiu capital estrangeiro que antes evitava o mercado americano por receio de ações de enforcement.',
        'In the United States, Congress passed the Digital Asset Market Structure Act in 2025, splitting oversight between the SEC (for tokens classified as securities) and the CFTC (for digital commodities like Bitcoin and Ether). Regulatory clarity has already driven new IPOs of crypto companies and attracted foreign capital that previously avoided the US market for fear of enforcement actions.',
        'En Estados Unidos, el Congreso aprobó en 2025 la Digital Asset Market Structure Act, que divide la supervisión entre la SEC (para tokens clasificados como valores) y la CFTC (para commodities digitales como Bitcoin y Ether). La claridad regulatoria ya impulsó nuevas OPV de empresas cripto y atrajo capital extranjero que antes evitaba el mercado estadounidense por temor a acciones de enforcement.',
      )},
      { type: 'p', text: p(
        'Para usuários, o cenário regulatório mais claro é uma boa notícia: exchanges reguladas oferecem mais proteção, fundos de seguros e responsabilidade legal. Para o setor, significa custos de compliance mais altos, mas também legitimidade e acesso a mercados institucionais antes fechados.',
        'For users, a clearer regulatory landscape is good news: regulated exchanges offer more protection, insurance funds and legal accountability. For the sector, it means higher compliance costs, but also legitimacy and access to institutional markets that were previously closed.',
        'Para los usuarios, un panorama regulatorio más claro es una buena noticia: las exchanges reguladas ofrecen más protección, fondos de seguro y responsabilidad legal. Para el sector, significa costos de cumplimiento más altos, pero también legitimidad y acceso a mercados institucionales antes cerrados.',
      )},
    ],
  },
  {
    id: 4, categoryKey: 'defi',
    date: p('28 Mai 2025', 'May 28, 2025', '28 may 2025'),
    readTime: '7 min', img: '/blog-bitcoin.jpg',
    imgAlt: p('DeFi vs CeFi', 'DeFi vs CeFi', 'DeFi vs CeFi'),
    title: p(
      'DeFi vs CeFi: qual modelo faz mais sentido para você?',
      'DeFi vs CeFi: which model makes more sense for you?',
      'DeFi vs CeFi: ¿qué modelo tiene más sentido para ti?',
    ),
    excerpt: p(
      'Custódia própria, rendimentos descentralizados e riscos de smart contracts — comparamos os dois mundos para ajudar na sua decisão.',
      'Self-custody, decentralized yields and smart-contract risks — we compare both worlds to help you decide.',
      'Autocustodia, rendimientos descentralizados y riesgos de smart contracts — comparamos ambos mundos para ayudarte a decidir.',
    ),
    body: [
      { type: 'p', text: p(
        'A escolha entre finanças descentralizadas (DeFi) e finanças centralizadas (CeFi) é uma das decisões mais importantes para quem opera com criptoativos. Cada modelo tem vantagens e riscos distintos, e a melhor escolha depende do seu perfil, objetivos e nível de experiência técnica.',
        'The choice between decentralized finance (DeFi) and centralized finance (CeFi) is one of the most important decisions for anyone operating with crypto-assets. Each model has distinct advantages and risks, and the best choice depends on your profile, goals and level of technical experience.',
        'La elección entre finanzas descentralizadas (DeFi) y finanzas centralizadas (CeFi) es una de las decisiones más importantes para quien opera con criptoactivos. Cada modelo tiene ventajas y riesgos distintos, y la mejor opción depende de tu perfil, objetivos y nivel de experiencia técnica.',
      )},
      { type: 'h2', text: p('O que é CeFi?', 'What is CeFi?', '¿Qué es CeFi?') },
      { type: 'p', text: p(
        'CeFi (Centralized Finance) refere-se a plataformas e exchanges que operam como intermediários custodiais — elas detêm seus ativos em nome de você, assim como um banco tradicional. Em troca, oferecem interface amigável, suporte ao cliente, proteção contra erros e, frequentemente, rendimentos em produtos estruturados. O risco principal é a confiança na solvência e integridade da empresa.',
        'CeFi (Centralized Finance) refers to platforms and exchanges that act as custodial intermediaries — they hold your assets on your behalf, like a traditional bank. In return, they offer a friendly interface, customer support, protection against mistakes and, often, yields on structured products. The main risk is trusting the solvency and integrity of the company.',
        'CeFi (Centralized Finance) se refiere a plataformas y exchanges que operan como intermediarios custodios — mantienen tus activos en tu nombre, como un banco tradicional. A cambio, ofrecen una interfaz amigable, soporte al cliente, protección contra errores y, a menudo, rendimientos en productos estructurados. El riesgo principal es confiar en la solvencia e integridad de la empresa.',
      )},
      { type: 'h2', text: p('O que é DeFi?', 'What is DeFi?', '¿Qué es DeFi?') },
      { type: 'p', text: p(
        'DeFi (Decentralized Finance) são protocolos financeiros que rodam em blockchains públicas, sem intermediários. Você mantém a custódia dos seus ativos via carteira própria e interage diretamente com contratos inteligentes para trocar, emprestar ou fazer staking. A vantagem é a eliminação do risco de contraparte centralizada; o risco é a complexidade técnica, bugs em smart contracts e ausência de suporte humano.',
        'DeFi (Decentralized Finance) are financial protocols that run on public blockchains, without intermediaries. You keep custody of your assets via your own wallet and interact directly with smart contracts to swap, lend or stake. The advantage is eliminating centralized counterparty risk; the risk is technical complexity, smart-contract bugs and the absence of human support.',
        'DeFi (Decentralized Finance) son protocolos financieros que funcionan en blockchains públicas, sin intermediarios. Mantienes la custodia de tus activos mediante tu propia cartera e interactúas directamente con contratos inteligentes para intercambiar, prestar o hacer staking. La ventaja es eliminar el riesgo de contraparte centralizada; el riesgo es la complejidad técnica, los bugs en smart contracts y la ausencia de soporte humano.',
      )},
      { type: 'h2', text: p('Qual escolher?', 'Which to choose?', '¿Cuál elegir?') },
      { type: 'p', text: p(
        'Para iniciantes ou quem prioriza simplicidade e segurança operacional, CeFi regulado é a recomendação mais segura. Para usuários avançados que entendem os riscos e querem maximizar rendimentos e autonomia, DeFi oferece oportunidades únicas. Cada vez mais, plataformas híbridas oferecem o melhor dos dois mundos — custódia própria opcional com interface simplificada e acesso a protocolos DeFi auditados.',
        'For beginners or those who prioritize simplicity and operational security, regulated CeFi is the safest recommendation. For advanced users who understand the risks and want to maximize yields and autonomy, DeFi offers unique opportunities. Increasingly, hybrid platforms offer the best of both worlds — optional self-custody with a simplified interface and access to audited DeFi protocols.',
        'Para principiantes o quienes priorizan la simplicidad y la seguridad operativa, el CeFi regulado es la recomendación más segura. Para usuarios avanzados que entienden los riesgos y quieren maximizar rendimientos y autonomía, DeFi ofrece oportunidades únicas. Cada vez más, las plataformas híbridas ofrecen lo mejor de ambos mundos — autocustodia opcional con interfaz simplificada y acceso a protocolos DeFi auditados.',
      )},
    ],
  },
  {
    id: 5, categoryKey: 'market',
    date: p('20 Mai 2025', 'May 20, 2025', '20 may 2025'),
    readTime: '3 min', img: '/blog-regulacao.jpg',
    imgAlt: p('Ethereum mercado', 'Ethereum market', 'Mercado Ethereum'),
    title: p(
      'Ethereum supera máxima histórica após aprovação de ETFs na Europa',
      'Ethereum tops its all-time high after ETF approval in Europe',
      'Ethereum supera su máximo histórico tras la aprobación de ETF en Europa',
    ),
    excerpt: p(
      'O segundo maior criptoativo por capitalização de mercado atingiu novos patamares após decisão regulatória que abre portas para investidores institucionais europeus.',
      'The second-largest crypto-asset by market cap reached new highs after a regulatory decision that opens doors for European institutional investors.',
      'El segundo mayor criptoactivo por capitalización de mercado alcanzó nuevos máximos tras una decisión regulatoria que abre puertas a inversores institucionales europeos.',
    ),
    body: [
      { type: 'p', text: p(
        'O Ethereum (ETH) atingiu uma nova máxima histórica nesta semana, impulsionado pela aprovação de ETFs spot de ETH por reguladores europeus. A decisão abriu as portas para um novo fluxo de capital institucional no segundo maior criptoativo do mundo, repetindo o efeito observado no Bitcoin após a aprovação dos ETFs americanos.',
        'Ethereum (ETH) hit a new all-time high this week, driven by the approval of spot ETH ETFs by European regulators. The decision opened the doors to a new flow of institutional capital into the world’s second-largest crypto-asset, repeating the effect seen in Bitcoin after the US ETF approvals.',
        'Ethereum (ETH) alcanzó un nuevo máximo histórico esta semana, impulsado por la aprobación de ETF spot de ETH por reguladores europeos. La decisión abrió las puertas a un nuevo flujo de capital institucional en el segundo mayor criptoactivo del mundo, repitiendo el efecto visto en Bitcoin tras la aprobación de los ETF estadounidenses.',
      )},
      { type: 'h2', text: p('Impacto dos ETFs europeus', 'Impact of European ETFs', 'Impacto de los ETF europeos') },
      { type: 'p', text: p(
        'A aprovação ocorreu sob o framework MiCA e permitiu que gestoras como DWS, Amundi e BNP Paribas lançassem produtos de investimento regulados com exposição direta ao ETH. Nas primeiras duas semanas, os fundos captaram mais de €3 bilhões em ativos, com demanda expressiva de fundos de pensão escandinavos e seguradoras alemãs.',
        'The approval took place under the MiCA framework and allowed managers like DWS, Amundi and BNP Paribas to launch regulated investment products with direct exposure to ETH. In the first two weeks, the funds raised more than €3 billion in assets, with strong demand from Scandinavian pension funds and German insurers.',
        'La aprobación se dio bajo el marco MiCA y permitió que gestoras como DWS, Amundi y BNP Paribas lanzaran productos de inversión regulados con exposición directa al ETH. En las dos primeras semanas, los fondos captaron más de €3 mil millones en activos, con fuerte demanda de fondos de pensiones escandinavos y aseguradoras alemanas.',
      )},
      { type: 'p', text: p(
        'Analistas destacam que o Ethereum tem fundamentos adicionais ao Bitcoin: além de reserva de valor, o ETH é o combustível de um ecossistema de aplicações descentralizadas que processa mais de $100 bilhões em transações mensais. Essa utilidade estrutural pode sustentar demanda independentemente do ciclo de mercado.',
        'Analysts point out that Ethereum has fundamentals beyond Bitcoin: in addition to being a store of value, ETH is the fuel of an ecosystem of decentralized applications that processes more than $100 billion in monthly transactions. This structural utility can sustain demand regardless of the market cycle.',
        'Los analistas destacan que Ethereum tiene fundamentos adicionales a Bitcoin: además de reserva de valor, el ETH es el combustible de un ecosistema de aplicaciones descentralizadas que procesa más de $100 mil millones en transacciones mensuales. Esa utilidad estructural puede sostener la demanda independientemente del ciclo de mercado.',
      )},
    ],
  },
  {
    id: 6, categoryKey: 'education',
    date: p('14 Mai 2025', 'May 14, 2025', '14 may 2025'),
    readTime: '8 min', img: '/blog-staking.png',
    imgAlt: p('Segurança em exchanges', 'Exchange security', 'Seguridad en exchanges'),
    title: p(
      'Guia completo: como escolher uma exchange de criptoativos segura',
      'Complete guide: how to choose a secure crypto-asset exchange',
      'Guía completa: cómo elegir una exchange de criptoactivos segura',
    ),
    excerpt: p(
      'Liquidez, custódia, regulação e taxas — os critérios que realmente importam na hora de escolher onde guardar e operar seus ativos digitais.',
      'Liquidity, custody, regulation and fees — the criteria that really matter when choosing where to store and trade your digital assets.',
      'Liquidez, custodia, regulación y comisiones — los criterios que realmente importan al elegir dónde guardar y operar tus activos digitales.',
    ),
    body: [
      { type: 'p', text: p(
        'Escolher a exchange certa é uma das decisões mais importantes para quem investe em criptoativos. Com centenas de plataformas disponíveis e casos recentes de exchanges insolventes ou hackeadas, entender os critérios de segurança, liquidez e regulação é essencial para proteger seu patrimônio.',
        'Choosing the right exchange is one of the most important decisions for anyone investing in crypto-assets. With hundreds of platforms available and recent cases of insolvent or hacked exchanges, understanding the criteria of security, liquidity and regulation is essential to protect your assets.',
        'Elegir la exchange correcta es una de las decisiones más importantes para quien invierte en criptoactivos. Con cientos de plataformas disponibles y casos recientes de exchanges insolventes o hackeadas, entender los criterios de seguridad, liquidez y regulación es esencial para proteger tu patrimonio.',
      )},
      { type: 'h2', text: p('1. Regulação e licenciamento', '1. Regulation and licensing', '1. Regulación y licencias') },
      { type: 'p', text: p(
        'O primeiro critério deve ser a situação regulatória da plataforma. Exchanges reguladas por autoridades reconhecidas (Banco Central do Brasil, FCA no Reino Unido, BaFin na Alemanha) são obrigadas a manter reservas comprovadas, segregar patrimônio de clientes e cumprir regras de PLD. Isso não elimina todos os riscos, mas oferece um nível mínimo de proteção e accountability.',
        'The first criterion should be the platform’s regulatory status. Exchanges regulated by recognized authorities (Central Bank of Brazil, FCA in the UK, BaFin in Germany) are required to maintain proven reserves, segregate client assets and comply with AML rules. This doesn’t eliminate all risks, but it offers a minimum level of protection and accountability.',
        'El primer criterio debe ser la situación regulatoria de la plataforma. Las exchanges reguladas por autoridades reconocidas (Banco Central de Brasil, FCA en Reino Unido, BaFin en Alemania) están obligadas a mantener reservas comprobadas, segregar el patrimonio de clientes y cumplir reglas de PLD. Esto no elimina todos los riesgos, pero ofrece un nivel mínimo de protección y rendición de cuentas.',
      )},
      { type: 'h2', text: p('2. Prova de reservas', '2. Proof of reserves', '2. Prueba de reservas') },
      { type: 'p', text: p(
        'Após o colapso da FTX em 2022, a prova de reservas (Proof of Reserves) tornou-se um padrão esperado. Plataformas sérias publicam auditorias periódicas que provam criptograficamente que possuem os ativos declarados em custódia. Verifique se a exchange que você usa realiza e publica essas auditorias.',
        'After the collapse of FTX in 2022, Proof of Reserves became an expected standard. Serious platforms publish periodic audits that cryptographically prove they hold the declared assets in custody. Check whether the exchange you use performs and publishes these audits.',
        'Tras el colapso de FTX en 2022, la prueba de reservas (Proof of Reserves) se convirtió en un estándar esperado. Las plataformas serias publican auditorías periódicas que prueban criptográficamente que poseen los activos declarados en custodia. Verifica si la exchange que usas realiza y publica estas auditorías.',
      )},
      { type: 'h2', text: p('3. Segurança técnica', '3. Technical security', '3. Seguridad técnica') },
      { type: 'p', text: p(
        'Avalie se a exchange usa cold storage para a maior parte dos ativos, autenticação de dois fatores (2FA), criptografia end-to-end e possui histórico limpo de incidentes de segurança. Plataformas que oferecem seguro contra hacks e fundos de proteção ao usuário (como o SAFU da Binance) oferecem uma camada adicional de proteção.',
        'Assess whether the exchange uses cold storage for most assets, two-factor authentication (2FA), end-to-end encryption and has a clean record of security incidents. Platforms that offer insurance against hacks and user-protection funds (like Binance’s SAFU) provide an additional layer of protection.',
        'Evalúa si la exchange usa cold storage para la mayoría de los activos, autenticación de dos factores (2FA), cifrado de extremo a extremo y tiene un historial limpio de incidentes de seguridad. Las plataformas que ofrecen seguro contra hackeos y fondos de protección al usuario (como el SAFU de Binance) ofrecen una capa adicional de protección.',
      )},
      { type: 'h2', text: p('4. Liquidez e spread', '4. Liquidity and spread', '4. Liquidez y spread') },
      { type: 'p', text: p(
        'Alta liquidez significa que você consegue comprar e vender sem mover o preço significativamente. Compare os spreads (diferença entre preço de compra e venda) e as taxas de transação entre plataformas. Para volumes maiores, diferenças de 0,1% nas taxas podem representar milhares de reais ao longo do tempo.',
        'High liquidity means you can buy and sell without moving the price significantly. Compare spreads (the difference between buy and sell price) and transaction fees across platforms. For larger volumes, 0.1% fee differences can add up to thousands over time.',
        'Alta liquidez significa que puedes comprar y vender sin mover el precio significativamente. Compara los spreads (diferencia entre precio de compra y venta) y las comisiones de transacción entre plataformas. Para volúmenes mayores, diferencias del 0,1% en las comisiones pueden representar miles a lo largo del tiempo.',
      )},
    ],
  },
  {
    id: 7, categoryKey: 'web3',
    date: p('7 Mai 2025', 'May 7, 2025', '7 may 2025'),
    readTime: '5 min', img: '/blog-bitcoin.jpg',
    imgAlt: p('NFTs utilitários', 'Utility NFTs', 'NFT utilitarios'),
    title: p(
      'O que são NFTs utilitários e por que estão ganhando tração em 2025',
      'What are utility NFTs and why they’re gaining traction in 2025',
      'Qué son los NFT utilitarios y por qué ganan tracción en 2025',
    ),
    excerpt: p(
      'Diferente dos NFTs especulativos de 2021, os NFTs utilitários representam acesso, identidade e propriedade digital com casos de uso concretos.',
      'Unlike the speculative NFTs of 2021, utility NFTs represent access, identity and digital ownership with concrete use cases.',
      'A diferencia de los NFT especulativos de 2021, los NFT utilitarios representan acceso, identidad y propiedad digital con casos de uso concretos.',
    ),
    body: [
      { type: 'p', text: p(
        'Depois do boom especulativo de 2021 e da queda brutal de 2022, os NFTs ressurgiram em 2025 com um modelo completamente diferente: foco em utilidade real. Em vez de JPEGs milionários, a nova geração de NFTs representa acesso a eventos, identidade digital, propriedade de ativos do mundo real e certificados verificáveis em blockchain.',
        'After the speculative boom of 2021 and the brutal crash of 2022, NFTs re-emerged in 2025 with a completely different model: a focus on real utility. Instead of million-dollar JPEGs, the new generation of NFTs represents access to events, digital identity, ownership of real-world assets and verifiable certificates on the blockchain.',
        'Tras el boom especulativo de 2021 y la brutal caída de 2022, los NFT resurgieron en 2025 con un modelo completamente diferente: enfoque en utilidad real. En lugar de JPEG millonarios, la nueva generación de NFT representa acceso a eventos, identidad digital, propiedad de activos del mundo real y certificados verificables en blockchain.',
      )},
      { type: 'h2', text: p('Casos de uso concretos', 'Concrete use cases', 'Casos de uso concretos') },
      { type: 'p', text: p(
        'Ticketing: NFTs como ingressos para shows e eventos eliminam falsificações e permitem mercados secundários transparentes. Identidade: NFTs como documentos de identidade digital, diplomas e certificados — verificáveis por qualquer parte sem intermediários. Ativos do mundo real (RWA): imóveis, obras de arte e equipamentos tokenizados como NFTs, permitindo fracionamento e liquidez.',
        'Ticketing: NFTs as tickets for concerts and events eliminate counterfeiting and enable transparent secondary markets. Identity: NFTs as digital ID documents, diplomas and certificates — verifiable by any party without intermediaries. Real-world assets (RWA): real estate, artwork and equipment tokenized as NFTs, enabling fractionalization and liquidity.',
        'Ticketing: los NFT como entradas para conciertos y eventos eliminan las falsificaciones y permiten mercados secundarios transparentes. Identidad: NFT como documentos de identidad digital, diplomas y certificados — verificables por cualquier parte sin intermediarios. Activos del mundo real (RWA): inmuebles, obras de arte y equipos tokenizados como NFT, permitiendo fraccionamiento y liquidez.',
      )},
      { type: 'h2', text: p('Por que 2025 é diferente', 'Why 2025 is different', 'Por qué 2025 es diferente') },
      { type: 'p', text: p(
        'A maturidade das infraestruturas de Layer 2 (como Polygon, Arbitrum e Base) reduziu os custos de criação e transferência de NFTs a frações de centavo, tornando viável o uso em casos de baixo valor unitário. Empresas como Ticketmaster, Lufthansa e Nike já implementaram NFTs utilitários em seus produtos — sinalizando que a tecnologia chegou ao mainstream corporativo.',
        'The maturity of Layer 2 infrastructure (such as Polygon, Arbitrum and Base) reduced the cost of creating and transferring NFTs to fractions of a cent, making them viable for low-unit-value use cases. Companies like Ticketmaster, Lufthansa and Nike have already implemented utility NFTs in their products — signaling that the technology has reached the corporate mainstream.',
        'La madurez de las infraestructuras de Layer 2 (como Polygon, Arbitrum y Base) redujo los costos de creación y transferencia de NFT a fracciones de centavo, haciendo viable su uso en casos de bajo valor unitario. Empresas como Ticketmaster, Lufthansa y Nike ya implementaron NFT utilitarios en sus productos — señalando que la tecnología llegó al mainstream corporativo.',
      )},
    ],
  },
  {
    id: 8, categoryKey: 'defi',
    date: p('30 Abr 2025', 'Apr 30, 2025', '30 abr 2025'),
    readTime: '6 min', img: '/blog-staking.png',
    imgAlt: p('Liquid staking Ethereum', 'Ethereum liquid staking', 'Liquid staking de Ethereum'),
    title: p(
      'Liquid staking: o que é e como está mudando o ecossistema Ethereum',
      'Liquid staking: what it is and how it’s changing the Ethereum ecosystem',
      'Liquid staking: qué es y cómo está cambiando el ecosistema Ethereum',
    ),
    excerpt: p(
      'Protocolos como Lido e Rocket Pool permitem fazer staking sem perder liquidez. Entenda como funciona essa inovação e seus riscos.',
      'Protocols like Lido and Rocket Pool let you stake without losing liquidity. Understand how this innovation works and its risks.',
      'Protocolos como Lido y Rocket Pool permiten hacer staking sin perder liquidez. Entiende cómo funciona esta innovación y sus riesgos.',
    ),
    body: [
      { type: 'p', text: p(
        'O liquid staking resolve um dos principais problemas do staking tradicional: a falta de liquidez durante o período de lock-up. Com protocolos como Lido Finance e Rocket Pool, você pode fazer staking de ETH e receber em troca um token derivado (stETH ou rETH) que representa sua posição e pode ser usado livremente em outros protocolos DeFi — enquanto suas recompensas continuam acumulando.',
        'Liquid staking solves one of the main problems of traditional staking: the lack of liquidity during the lock-up period. With protocols like Lido Finance and Rocket Pool, you can stake ETH and receive in return a derivative token (stETH or rETH) that represents your position and can be used freely in other DeFi protocols — while your rewards keep accruing.',
        'El liquid staking resuelve uno de los principales problemas del staking tradicional: la falta de liquidez durante el periodo de bloqueo. Con protocolos como Lido Finance y Rocket Pool, puedes hacer staking de ETH y recibir a cambio un token derivado (stETH o rETH) que representa tu posición y puede usarse libremente en otros protocolos DeFi — mientras tus recompensas siguen acumulándose.',
      )},
      { type: 'h2', text: p('Como funciona na prática', 'How it works in practice', 'Cómo funciona en la práctica') },
      { type: 'p', text: p(
        'Você deposita ETH no protocolo de liquid staking e recebe tokens derivados em proporção de 1:1. Esses tokens replicam automaticamente o rendimento do staking via rebase (ajuste de saldo) ou apreciação de preço. Você pode então usar esses tokens como colateral em plataformas de empréstimo, fornecer liquidez em DEXs ou simplesmente guardar enquanto acumula rendimentos.',
        'You deposit ETH in the liquid staking protocol and receive derivative tokens at a 1:1 ratio. These tokens automatically replicate staking yield via rebase (balance adjustment) or price appreciation. You can then use these tokens as collateral on lending platforms, provide liquidity on DEXs or simply hold while accruing rewards.',
        'Depositas ETH en el protocolo de liquid staking y recibes tokens derivados en proporción 1:1. Esos tokens replican automáticamente el rendimiento del staking vía rebase (ajuste de saldo) o apreciación de precio. Luego puedes usar esos tokens como colateral en plataformas de préstamo, proveer liquidez en DEX o simplemente mantenerlos mientras acumulas rendimientos.',
      )},
      { type: 'h2', text: p('Riscos do liquid staking', 'Risks of liquid staking', 'Riesgos del liquid staking') },
      { type: 'p', text: p(
        'O principal risco é o smart contract risk — bugs no código podem levar à perda de fundos. Além disso, o token derivado pode negociar com desconto em relação ao ETH em momentos de stress de mercado (o chamado depeg). Risco de concentração também é relevante: Lido controla mais de 30% do ETH em staking, o que levanta preocupações sobre centralização da validação do Ethereum.',
        'The main risk is smart-contract risk — bugs in the code can lead to loss of funds. In addition, the derivative token can trade at a discount to ETH during market stress (the so-called depeg). Concentration risk is also relevant: Lido controls more than 30% of staked ETH, which raises concerns about centralization of Ethereum validation.',
        'El principal riesgo es el smart-contract risk — bugs en el código pueden llevar a la pérdida de fondos. Además, el token derivado puede negociarse con descuento frente al ETH en momentos de estrés de mercado (el llamado depeg). El riesgo de concentración también es relevante: Lido controla más del 30% del ETH en staking, lo que genera preocupaciones sobre la centralización de la validación de Ethereum.',
      )},
      { type: 'p', text: p(
        'Para a maioria dos usuários, liquid staking em protocolos auditados e com histórico sólido representa um risco calculado e aceitável em troca de maior flexibilidade. Como sempre em DeFi, invista apenas o que você está disposto a perder e diversifique entre protocolos.',
        'For most users, liquid staking in audited protocols with a solid track record represents a calculated and acceptable risk in exchange for greater flexibility. As always in DeFi, invest only what you’re willing to lose and diversify across protocols.',
        'Para la mayoría de los usuarios, el liquid staking en protocolos auditados y con historial sólido representa un riesgo calculado y aceptable a cambio de mayor flexibilidad. Como siempre en DeFi, invierte solo lo que estés dispuesto a perder y diversifica entre protocolos.',
      )},
    ],
  },
]

// Hook: devolve os posts já resolvidos no idioma atual.
export function usePosts() {
  const { lang } = useLang()
  const L = (o) => (o && (o[lang] ?? o.pt))
  return RAW.map((post) => ({
    id: post.id,
    featured: post.featured,
    categoryKey: post.categoryKey,
    category: CATEGORY_LABELS[lang]?.[post.categoryKey] ?? CATEGORY_LABELS.pt[post.categoryKey],
    date: L(post.date),
    readTime: post.readTime,
    img: post.img,
    imgAlt: L(post.imgAlt),
    title: L(post.title),
    excerpt: L(post.excerpt),
    body: post.body.map((b) => ({ type: b.type, text: L(b.text) })),
  }))
}
