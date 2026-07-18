import { useLang } from './LanguageProvider.jsx'
import { termsUsoDoc } from './termsUso.js'

// Documentos legais localizados (PT / EN / ES).
// AVISO: as versões EN/ES são traduções de conveniência; a versão em
// português é a oficial e prevalece em caso de divergência.

const p = (pt, en, es) => ({ pt, en, es })

const UPDATED = p('24 de outubro de 2025', 'October 24, 2025', '24 de octubre de 2025')

const DOCS_RAW = [
  {
    id: 'termos-de-uso',
    label: p('Termos de Uso', 'Terms of Use', 'Términos de Uso'),
    lastUpdate: UPDATED,
    sections: [
      { n: '1', title: p('Aceitação dos Termos', 'Acceptance of Terms', 'Aceptación de los Términos'),
        body: p(
          'Ao acessar ou utilizar a plataforma GlobalDex, operada pela Quantum Tech Ventures, S.A. de C.V. ("GlobalDex", "nós" ou "a Empresa"), com sede em San Salvador, El Salvador, você ("Usuário") declara ter lido, compreendido e concordado integralmente com estes Termos de Uso. Caso não concorde com qualquer disposição, você deve cessar imediatamente o uso da plataforma.',
          'By accessing or using the GlobalDex platform, operated by Quantum Tech Ventures, S.A. de C.V. ("GlobalDex", "we" or "the Company"), headquartered in San Salvador, El Salvador, you ("User") declare that you have read, understood and fully agreed to these Terms of Use. If you do not agree with any provision, you must immediately cease using the platform.',
          'Al acceder o utilizar la plataforma GlobalDex, operada por Quantum Tech Ventures, S.A. de C.V. ("GlobalDex", "nosotros" o "la Empresa"), con sede en San Salvador, El Salvador, usted ("Usuario") declara haber leído, comprendido y aceptado íntegramente estos Términos de Uso. Si no está de acuerdo con alguna disposición, debe cesar de inmediato el uso de la plataforma.',
        ) },
      { n: '2', title: p('Elegibilidade e Cadastro', 'Eligibility and Registration', 'Elegibilidad y Registro'),
        body: p(
          'O uso da plataforma é restrito a pessoas físicas maiores de 18 anos com plena capacidade civil e pessoas jurídicas devidamente constituídas. O Usuário é responsável por fornecer informações verídicas, completas e atualizadas no momento do cadastro e durante toda a vigência da conta. A GlobalDex reserva-se o direito de recusar, suspender ou encerrar contas que apresentem informações falsas ou incompletas.',
          'Use of the platform is restricted to individuals over 18 years old with full legal capacity and duly constituted legal entities. The User is responsible for providing truthful, complete and up-to-date information at registration and throughout the life of the account. GlobalDex reserves the right to refuse, suspend or close accounts that present false or incomplete information.',
          'El uso de la plataforma está restringido a personas físicas mayores de 18 años con plena capacidad civil y personas jurídicas debidamente constituidas. El Usuario es responsable de proporcionar información veraz, completa y actualizada en el momento del registro y durante toda la vigencia de la cuenta. GlobalDex se reserva el derecho de rechazar, suspender o cerrar cuentas que presenten información falsa o incompleta.',
        ) },
      { n: '3', title: p('Serviços Oferecidos', 'Services Offered', 'Servicios Ofrecidos'),
        body: p(
          'A GlobalDex disponibiliza serviços de custódia, compra, venda, envio e recebimento de criptoativos, além de ferramentas de staking, conversão (swap) e acompanhamento de portfólio. Os serviços podem ser alterados, expandidos ou descontinuados a qualquer momento mediante aviso prévio razoável. Criptoativos não são moeda de curso legal nem investimento garantido.',
          'GlobalDex provides custody, purchase, sale, sending and receiving of crypto-assets, as well as staking, conversion (swap) and portfolio tracking tools. Services may be changed, expanded or discontinued at any time upon reasonable prior notice. Crypto-assets are not legal tender nor a guaranteed investment.',
          'GlobalDex ofrece servicios de custodia, compra, venta, envío y recepción de criptoactivos, además de herramientas de staking, conversión (swap) y seguimiento de portafolio. Los servicios pueden modificarse, ampliarse o descontinuarse en cualquier momento mediante aviso previo razonable. Los criptoactivos no son moneda de curso legal ni una inversión garantizada.',
        ) },
      { n: '4', title: p('Segurança da Conta', 'Account Security', 'Seguridad de la Cuenta'),
        body: p(
          'O Usuário é o único responsável pela confidencialidade de suas credenciais de acesso, incluindo senha e chave de autenticação de dois fatores (2FA). A GlobalDex não solicita senhas por e-mail, telefone ou qualquer outro canal. Em caso de suspeita de comprometimento da conta, o Usuário deve notificar imediatamente o suporte e alterar suas credenciais.',
          'The User is solely responsible for the confidentiality of their access credentials, including password and two-factor authentication (2FA) key. GlobalDex does not request passwords by email, phone or any other channel. If account compromise is suspected, the User must immediately notify support and change their credentials.',
          'El Usuario es el único responsable de la confidencialidad de sus credenciales de acceso, incluyendo contraseña y clave de autenticación de dos factores (2FA). GlobalDex no solicita contraseñas por correo, teléfono ni ningún otro canal. En caso de sospecha de compromiso de la cuenta, el Usuario debe notificar de inmediato al soporte y cambiar sus credenciales.',
        ) },
      { n: '5', title: p('Taxas e Encargos', 'Fees and Charges', 'Comisiones y Cargos'),
        body: p(
          'A utilização de determinados serviços está sujeita ao pagamento de taxas de transação, câmbio e rede (gas fees), conforme tabela vigente disponível na plataforma. As taxas podem ser alteradas com aviso prévio de 7 (sete) dias corridos. Operações já iniciadas serão cobradas pela tabela vigente no momento da execução.',
          'The use of certain services is subject to transaction, exchange and network (gas) fees, according to the current schedule available on the platform. Fees may be changed with 7 (seven) calendar days’ prior notice. Operations already initiated will be charged at the schedule in force at the time of execution.',
          'El uso de determinados servicios está sujeto al pago de comisiones de transacción, cambio y red (gas fees), según la tabla vigente disponible en la plataforma. Las comisiones pueden modificarse con un aviso previo de 7 (siete) días corridos. Las operaciones ya iniciadas se cobrarán según la tabla vigente en el momento de la ejecución.',
        ) },
      { n: '6', title: p('Conformidade Regulatória', 'Regulatory Compliance', 'Cumplimiento Regulatorio'),
        body: p(
          'O Usuário declara que utilizará os serviços da GlobalDex em conformidade com todas as leis aplicáveis em sua jurisdição, incluindo, mas não se limitando a, legislação tributária, cambial e de combate à lavagem de dinheiro. É de responsabilidade exclusiva do Usuário apurar e recolher os tributos incidentes sobre suas operações com criptoativos.',
          'The User declares that they will use GlobalDex services in compliance with all applicable laws in their jurisdiction, including but not limited to tax, foreign-exchange and anti-money-laundering legislation. It is the User’s sole responsibility to assess and pay the taxes due on their crypto-asset operations.',
          'El Usuario declara que utilizará los servicios de GlobalDex en cumplimiento de todas las leyes aplicables en su jurisdicción, incluyendo, entre otras, la legislación tributaria, cambiaria y de combate al lavado de dinero. Es responsabilidad exclusiva del Usuario calcular y pagar los tributos correspondientes a sus operaciones con criptoactivos.',
        ) },
      { n: '7', title: p('Limitação de Responsabilidade', 'Limitation of Liability', 'Limitación de Responsabilidad'),
        body: p(
          'A GlobalDex não se responsabiliza por perdas decorrentes de flutuações de mercado, falhas de conectividade, ataques cibernéticos fora de seu controle, erros de endereçamento de criptoativos pelo Usuário ou por caso fortuito e força maior. A responsabilidade máxima da Empresa, em qualquer hipótese, estará limitada ao valor das taxas pagas pelo Usuário nos últimos 30 (trinta) dias.',
          'GlobalDex is not liable for losses arising from market fluctuations, connectivity failures, cyberattacks beyond its control, crypto-asset addressing errors by the User, or acts of God and force majeure. The Company’s maximum liability, in any event, shall be limited to the amount of fees paid by the User in the last 30 (thirty) days.',
          'GlobalDex no se responsabiliza por pérdidas derivadas de fluctuaciones del mercado, fallas de conectividad, ciberataques fuera de su control, errores de direccionamiento de criptoactivos por parte del Usuario o caso fortuito y fuerza mayor. La responsabilidad máxima de la Empresa, en cualquier caso, se limitará al valor de las comisiones pagadas por el Usuario en los últimos 30 (treinta) días.',
        ) },
      { n: '8', title: p('Propriedade Intelectual', 'Intellectual Property', 'Propiedad Intelectual'),
        body: p(
          'Todo o conteúdo da plataforma GlobalDex, incluindo marca, logotipo, código-fonte, design, textos e funcionalidades, é de propriedade exclusiva da Quantum Tech Ventures, S.A. de C.V. e protegido pelas leis de propriedade intelectual aplicáveis. É vedada qualquer reprodução, distribuição ou engenharia reversa sem autorização expressa e por escrito da Empresa.',
          'All content on the GlobalDex platform, including brand, logo, source code, design, texts and features, is the exclusive property of Quantum Tech Ventures, S.A. de C.V. and protected by applicable intellectual property laws. Any reproduction, distribution or reverse engineering without the Company’s express written authorization is prohibited.',
          'Todo el contenido de la plataforma GlobalDex, incluyendo marca, logotipo, código fuente, diseño, textos y funcionalidades, es propiedad exclusiva de Quantum Tech Ventures, S.A. de C.V. y está protegido por las leyes de propiedad intelectual aplicables. Queda prohibida cualquier reproducción, distribución o ingeniería inversa sin autorización expresa y por escrito de la Empresa.',
        ) },
      { n: '9', title: p('Rescisão e Suspensão', 'Termination and Suspension', 'Rescisión y Suspensión'),
        body: p(
          'A GlobalDex poderá suspender ou encerrar a conta do Usuário, a qualquer tempo, sem aviso prévio, em caso de violação destes Termos, atividade suspeita, determinação judicial ou requisição de autoridade competente. O Usuário poderá encerrar sua conta a qualquer momento mediante solicitação ao suporte, desde que não existam pendências operacionais ou financeiras.',
          'GlobalDex may suspend or close the User’s account at any time, without prior notice, in the event of violation of these Terms, suspicious activity, court order or request from a competent authority. The User may close their account at any time by requesting support, provided there are no operational or financial pending items.',
          'GlobalDex podrá suspender o cerrar la cuenta del Usuario, en cualquier momento, sin aviso previo, en caso de violación de estos Términos, actividad sospechosa, orden judicial o requerimiento de autoridad competente. El Usuario podrá cerrar su cuenta en cualquier momento mediante solicitud al soporte, siempre que no existan pendientes operativos o financieros.',
        ) },
      { n: '10', title: p('Legislação e Foro', 'Governing Law and Jurisdiction', 'Legislación y Jurisdicción'),
        body: p(
          'Estes Termos de Uso são regidos pelas leis da República de El Salvador. Quaisquer controvérsias decorrentes do uso da plataforma serão submetidas ao foro da Cidade de San Salvador, com renúncia expressa a qualquer outro, por mais privilegiado que seja. Em relação a usuários brasileiros, aplica-se subsidiariamente o Código de Defesa do Consumidor (Lei nº 8.078/90).',
          'These Terms of Use are governed by the laws of the Republic of El Salvador. Any disputes arising from the use of the platform shall be submitted to the courts of the City of San Salvador, with express waiver of any other, however privileged. For Brazilian users, the Consumer Defense Code (Law No. 8,078/90) applies on a subsidiary basis.',
          'Estos Términos de Uso se rigen por las leyes de la República de El Salvador. Cualquier controversia derivada del uso de la plataforma se someterá a los tribunales de la Ciudad de San Salvador, con renuncia expresa a cualquier otro, por más privilegiado que sea. En relación con los usuarios brasileños, se aplica de forma subsidiaria el Código de Defensa del Consumidor (Ley n.º 8.078/90).',
        ) },
    ],
  },
  {
    id: 'pld',
    label: p('Prevenção à Lavagem de Dinheiro', 'Anti-Money Laundering', 'Prevención del Lavado de Dinero'),
    lastUpdate: UPDATED,
    sections: [
      { n: '1', title: p('Política Geral de PLD/FT', 'General AML/CFT Policy', 'Política General de PLD/FT'),
        body: p(
          'A GlobalDex adota uma política de tolerância zero à lavagem de dinheiro (PLD) e ao financiamento do terrorismo (FT). A Empresa implementa procedimentos internos alinhados às recomendações do Grupo de Ação Financeira Internacional (GAFI/FATF) e à legislação salvadorenha aplicável, incluindo a Ley Contra el Lavado de Dinero y de Activos.',
          'GlobalDex adopts a zero-tolerance policy against money laundering (AML) and terrorism financing (CFT). The Company implements internal procedures aligned with the recommendations of the Financial Action Task Force (FATF) and applicable Salvadoran legislation, including the Ley Contra el Lavado de Dinero y de Activos.',
          'GlobalDex adopta una política de tolerancia cero al lavado de dinero (PLD) y al financiamiento del terrorismo (FT). La Empresa implementa procedimientos internos alineados con las recomendaciones del Grupo de Acción Financiera Internacional (GAFI/FATF) y la legislación salvadoreña aplicable, incluyendo la Ley Contra el Lavado de Dinero y de Activos.',
        ) },
      { n: '2', title: p('Conheça seu Cliente (KYC)', 'Know Your Customer (KYC)', 'Conoce a tu Cliente (KYC)'),
        body: p(
          'Todo usuário é submetido ao processo de Conheça Seu Cliente (KYC) antes de utilizar funcionalidades avançadas da plataforma. O KYC inclui verificação de identidade por documento oficial com foto, comprovante de residência, selfie de verificação e, conforme o perfil de risco, documentação complementar sobre a origem dos recursos. Limites de operação são determinados pelo nível de verificação concluído.',
          'Every user undergoes the Know Your Customer (KYC) process before using advanced platform features. KYC includes identity verification with an official photo ID, proof of address, a verification selfie and, depending on the risk profile, additional documentation on the source of funds. Operating limits are determined by the level of verification completed.',
          'Todo usuario se somete al proceso de Conoce a tu Cliente (KYC) antes de usar funcionalidades avanzadas de la plataforma. El KYC incluye verificación de identidad con documento oficial con foto, comprobante de domicilio, selfie de verificación y, según el perfil de riesgo, documentación complementaria sobre el origen de los fondos. Los límites de operación se determinan por el nivel de verificación completado.',
        ) },
      { n: '3', title: p('Monitoramento de Transações', 'Transaction Monitoring', 'Monitoreo de Transacciones'),
        body: p(
          'A GlobalDex realiza monitoramento contínuo e automatizado das transações na plataforma. Operações que apresentem padrões atípicos, volumes incompatíveis com o perfil declarado do usuário ou destinos de alto risco são sinalizadas para análise humana. A Empresa mantém registros de todas as transações por prazo mínimo de 5 (cinco) anos.',
          'GlobalDex conducts continuous, automated monitoring of transactions on the platform. Operations with atypical patterns, volumes incompatible with the user’s declared profile or high-risk destinations are flagged for human review. The Company keeps records of all transactions for a minimum of 5 (five) years.',
          'GlobalDex realiza un monitoreo continuo y automatizado de las transacciones en la plataforma. Las operaciones con patrones atípicos, volúmenes incompatibles con el perfil declarado del usuario o destinos de alto riesgo se marcan para análisis humano. La Empresa conserva registros de todas las transacciones por un plazo mínimo de 5 (cinco) años.',
        ) },
      { n: '4', title: p('Comunicação às Autoridades', 'Reporting to Authorities', 'Comunicación a las Autoridades'),
        body: p(
          'Em conformidade com a legislação vigente, a GlobalDex comunicará às autoridades competentes quaisquer operações suspeitas identificadas, independentemente do valor envolvido. As comunicações são feitas de forma sigilosa e sem prévia notificação ao usuário investigado. A Empresa não pode ser responsabilizada por eventuais danos decorrentes de comunicações realizadas de boa-fé.',
          'In accordance with current legislation, GlobalDex will report any identified suspicious operations to the competent authorities, regardless of the amount involved. Reports are made confidentially and without prior notice to the user under investigation. The Company cannot be held liable for any damages arising from reports made in good faith.',
          'De conformidad con la legislación vigente, GlobalDex comunicará a las autoridades competentes cualquier operación sospechosa identificada, independientemente del monto involucrado. Las comunicaciones se realizan de forma confidencial y sin previa notificación al usuario investigado. La Empresa no puede ser responsabilizada por eventuales daños derivados de comunicaciones realizadas de buena fe.',
        ) },
      { n: '5', title: p('Listas Restritivas e Sanções', 'Restrictive Lists and Sanctions', 'Listas Restrictivas y Sanciones'),
        body: p(
          'A plataforma verifica periodicamente se usuários ou contrapartes constam em listas de sanções internacionais, incluindo OFAC (EUA), listas da ONU e listas da União Europeia. Contas associadas a indivíduos ou entidades sancionadas serão imediatamente bloqueadas e os ativos congelados, conforme exigido pela legislação aplicável.',
          'The platform periodically checks whether users or counterparties appear on international sanctions lists, including OFAC (US), UN lists and European Union lists. Accounts associated with sanctioned individuals or entities will be immediately blocked and assets frozen, as required by applicable law.',
          'La plataforma verifica periódicamente si usuarios o contrapartes figuran en listas de sanciones internacionales, incluyendo OFAC (EE. UU.), listas de la ONU y listas de la Unión Europea. Las cuentas asociadas a individuos o entidades sancionadas serán bloqueadas de inmediato y los activos congelados, según lo exija la legislación aplicable.',
        ) },
      { n: '6', title: p('Perfil de Risco do Usuário', 'User Risk Profile', 'Perfil de Riesgo del Usuario'),
        body: p(
          'A GlobalDex classifica seus usuários em perfis de risco (baixo, médio e alto) com base em critérios como país de residência, volume transacionado, origem dos recursos e padrão de comportamento. Usuários de alto risco estão sujeitos a due diligence reforçada (EDD), com solicitações adicionais de documentação e limites operacionais diferenciados.',
          'GlobalDex classifies its users into risk profiles (low, medium and high) based on criteria such as country of residence, transacted volume, source of funds and behavior pattern. High-risk users are subject to enhanced due diligence (EDD), with additional documentation requests and differentiated operating limits.',
          'GlobalDex clasifica a sus usuarios en perfiles de riesgo (bajo, medio y alto) según criterios como país de residencia, volumen transaccionado, origen de los fondos y patrón de comportamiento. Los usuarios de alto riesgo están sujetos a debida diligencia reforzada (EDD), con solicitudes adicionales de documentación y límites operativos diferenciados.',
        ) },
      { n: '7', title: p('Origem dos Recursos', 'Source of Funds', 'Origen de los Fondos'),
        body: p(
          'A GlobalDex poderá solicitar ao usuário, a qualquer tempo, documentos que comprovem a origem lícita dos recursos utilizados nas operações. O usuário se compromete a fornecer tais documentos no prazo de 5 (cinco) dias úteis. A não apresentação implicará na suspensão preventiva da conta e eventual comunicação às autoridades competentes.',
          'GlobalDex may request, at any time, documents proving the lawful source of the funds used in operations. The user agrees to provide such documents within 5 (five) business days. Failure to present them will result in the preventive suspension of the account and possible reporting to the competent authorities.',
          'GlobalDex podrá solicitar al usuario, en cualquier momento, documentos que comprueben el origen lícito de los fondos utilizados en las operaciones. El usuario se compromete a proporcionar dichos documentos en un plazo de 5 (cinco) días hábiles. La no presentación implicará la suspensión preventiva de la cuenta y eventual comunicación a las autoridades competentes.',
        ) },
      { n: '8', title: p('Treinamento e Cultura de Conformidade', 'Training and Compliance Culture', 'Capacitación y Cultura de Cumplimiento'),
        body: p(
          'Todos os colaboradores da GlobalDex recebem treinamentos periódicos sobre PLD/FT, incluindo identificação de operações suspeitas, procedimentos de reporte interno e obrigações legais. A Empresa designa um Oficial de Conformidade (Compliance Officer) responsável por supervisionar a implementação desta política e reportar aos órgãos reguladores competentes.',
          'All GlobalDex employees receive periodic AML/CFT training, including identification of suspicious operations, internal reporting procedures and legal obligations. The Company designates a Compliance Officer responsible for overseeing the implementation of this policy and reporting to the competent regulatory bodies.',
          'Todos los colaboradores de GlobalDex reciben capacitaciones periódicas sobre PLD/FT, incluyendo identificación de operaciones sospechosas, procedimientos de reporte interno y obligaciones legales. La Empresa designa a un Oficial de Cumplimiento (Compliance Officer) responsable de supervisar la implementación de esta política y reportar a los órganos reguladores competentes.',
        ) },
      { n: '9', title: p('Ativos de Alto Risco', 'High-Risk Assets', 'Activos de Alto Riesgo'),
        body: p(
          'A GlobalDex pode, a seu exclusivo critério, recusar ou bloquear transações envolvendo criptoativos associados a mixers, protocolos de anonimização ou endereços identificados em bases de dados de atividade ilícita. O usuário declara ciência de que determinados ativos podem ter liquidez restrita ou ser bloqueados preventivamente na plataforma.',
          'GlobalDex may, at its sole discretion, refuse or block transactions involving crypto-assets associated with mixers, anonymization protocols or addresses identified in illicit-activity databases. The user acknowledges that certain assets may have restricted liquidity or be preventively blocked on the platform.',
          'GlobalDex puede, a su exclusivo criterio, rechazar o bloquear transacciones que involucren criptoactivos asociados a mixers, protocolos de anonimización o direcciones identificadas en bases de datos de actividad ilícita. El usuario declara estar al tanto de que determinados activos pueden tener liquidez restringida o ser bloqueados preventivamente en la plataforma.',
        ) },
      { n: '10', title: p('Atualizações desta Política', 'Updates to this Policy', 'Actualizaciones de esta Política'),
        body: p(
          'Esta política é revisada periodicamente, no mínimo uma vez por ano, ou sempre que houver alteração relevante na legislação aplicável ou nas diretrizes do GAFI. As atualizações serão comunicadas aos usuários com antecedência mínima de 15 (quinze) dias e estarão disponíveis na Central de Transparência da plataforma.',
          'This policy is reviewed periodically, at least once a year, or whenever there is a relevant change in applicable legislation or FATF guidelines. Updates will be communicated to users at least 15 (fifteen) days in advance and will be available in the platform’s Transparency Center.',
          'Esta política se revisa periódicamente, al menos una vez al año, o siempre que haya un cambio relevante en la legislación aplicable o en las directrices del GAFI. Las actualizaciones se comunicarán a los usuarios con una antelación mínima de 15 (quince) días y estarán disponibles en el Centro de Transparencia de la plataforma.',
        ) },
    ],
  },
  {
    id: 'privacidade',
    label: p('Política de Privacidade', 'Privacy Policy', 'Política de Privacidad'),
    lastUpdate: UPDATED,
    sections: [
      { n: '1', title: p('Controlador dos Dados', 'Data Controller', 'Responsable de los Datos'),
        body: p(
          'A Quantum Tech Ventures, S.A. de C.V., com sede em San Salvador, El Salvador, é a controladora dos dados pessoais coletados por meio da plataforma GlobalDex. Para contato relacionado à privacidade, o usuário pode escrever para privacidade@globaldex.io ou enviar correspondência ao endereço registrado da Empresa.',
          'Quantum Tech Ventures, S.A. de C.V., headquartered in San Salvador, El Salvador, is the controller of the personal data collected through the GlobalDex platform. For privacy-related contact, the user may write to privacidade@globaldex.io or send correspondence to the Company’s registered address.',
          'Quantum Tech Ventures, S.A. de C.V., con sede en San Salvador, El Salvador, es la responsable de los datos personales recopilados a través de la plataforma GlobalDex. Para contacto relacionado con la privacidad, el usuario puede escribir a privacidade@globaldex.io o enviar correspondencia a la dirección registrada de la Empresa.',
        ) },
      { n: '2', title: p('Dados Coletados', 'Data Collected', 'Datos Recopilados'),
        body: p(
          'Coletamos dados de identificação (nome, CPF/documento, data de nascimento), contato (e-mail, telefone), endereço, documentos de verificação de identidade, dados de acesso (endereço IP, dispositivo, navegador), informações de transações realizadas na plataforma e, quando autorizado, dados de geolocalização aproximada. Não coletamos dados de cartão de crédito diretamente — pagamentos são processados por parceiros certificados PCI-DSS.',
          'We collect identification data (name, tax ID/document, date of birth), contact data (email, phone), address, identity verification documents, access data (IP address, device, browser), information about transactions performed on the platform and, when authorized, approximate geolocation data. We do not collect credit card data directly — payments are processed by PCI-DSS certified partners.',
          'Recopilamos datos de identificación (nombre, documento, fecha de nacimiento), contacto (correo, teléfono), dirección, documentos de verificación de identidad, datos de acceso (dirección IP, dispositivo, navegador), información de transacciones realizadas en la plataforma y, cuando se autoriza, datos de geolocalización aproximada. No recopilamos datos de tarjeta de crédito directamente — los pagos son procesados por socios certificados PCI-DSS.',
        ) },
      { n: '3', title: p('Finalidade do Tratamento', 'Purpose of Processing', 'Finalidad del Tratamiento'),
        body: p(
          'Os dados pessoais são utilizados para: (i) criação e gestão de conta; (ii) verificação de identidade (KYC); (iii) processamento de transações; (iv) cumprimento de obrigações legais e regulatórias; (v) prevenção à fraude e lavagem de dinheiro; (vi) comunicações sobre o serviço; e (vii) melhoria contínua da plataforma mediante análise estatística agregada e anonimizada.',
          'Personal data is used to: (i) create and manage accounts; (ii) verify identity (KYC); (iii) process transactions; (iv) comply with legal and regulatory obligations; (v) prevent fraud and money laundering; (vi) communicate about the service; and (vii) continuously improve the platform through aggregated, anonymized statistical analysis.',
          'Los datos personales se utilizan para: (i) creación y gestión de la cuenta; (ii) verificación de identidad (KYC); (iii) procesamiento de transacciones; (iv) cumplimiento de obligaciones legales y regulatorias; (v) prevención del fraude y el lavado de dinero; (vi) comunicaciones sobre el servicio; y (vii) mejora continua de la plataforma mediante análisis estadístico agregado y anonimizado.',
        ) },
      { n: '4', title: p('Base Legal para o Tratamento', 'Legal Basis for Processing', 'Base Legal para el Tratamiento'),
        body: p(
          'O tratamento dos dados pessoais se fundamenta nas seguintes bases legais: (i) execução de contrato, para prestação dos serviços solicitados; (ii) cumprimento de obrigação legal, para atender às exigências regulatórias de KYC e PLD; (iii) legítimo interesse, para prevenção à fraude e segurança da plataforma; e (iv) consentimento, para comunicações de marketing, quando aplicável.',
          'The processing of personal data is based on the following legal grounds: (i) performance of a contract, to provide the requested services; (ii) compliance with a legal obligation, to meet KYC and AML regulatory requirements; (iii) legitimate interest, for fraud prevention and platform security; and (iv) consent, for marketing communications, where applicable.',
          'El tratamiento de los datos personales se fundamenta en las siguientes bases legales: (i) ejecución de contrato, para la prestación de los servicios solicitados; (ii) cumplimiento de obligación legal, para atender los requisitos regulatorios de KYC y PLD; (iii) interés legítimo, para prevención del fraude y seguridad de la plataforma; y (iv) consentimiento, para comunicaciones de marketing, cuando corresponda.',
        ) },
      { n: '5', title: p('Compartilhamento de Dados', 'Data Sharing', 'Compartición de Datos'),
        body: p(
          'Dados pessoais podem ser compartilhados com: (i) parceiros de verificação de identidade e provedores KYC; (ii) processadores de pagamento; (iii) prestadores de serviços de tecnologia contratados sob sigilo; (iv) autoridades públicas e reguladoras, quando exigido por lei; e (v) empresas do mesmo grupo econômico, para fins operacionais. Não vendemos dados pessoais a terceiros.',
          'Personal data may be shared with: (i) identity verification partners and KYC providers; (ii) payment processors; (iii) technology service providers engaged under confidentiality; (iv) public and regulatory authorities, when required by law; and (v) companies of the same economic group, for operational purposes. We do not sell personal data to third parties.',
          'Los datos personales pueden compartirse con: (i) socios de verificación de identidad y proveedores KYC; (ii) procesadores de pago; (iii) proveedores de servicios tecnológicos contratados bajo confidencialidad; (iv) autoridades públicas y regulatorias, cuando lo exija la ley; y (v) empresas del mismo grupo económico, con fines operativos. No vendemos datos personales a terceros.',
        ) },
      { n: '6', title: p('Transferência Internacional de Dados', 'International Data Transfer', 'Transferencia Internacional de Datos'),
        body: p(
          'Em razão da natureza global da plataforma, dados pessoais podem ser transferidos e armazenados em servidores localizados fora de El Salvador e do Brasil. Garantimos que tais transferências ocorrem com salvaguardas adequadas, como cláusulas contratuais padrão e certificações de segurança dos destinatários, assegurando nível de proteção equivalente ao desta Política.',
          'Due to the global nature of the platform, personal data may be transferred and stored on servers located outside El Salvador and Brazil. We ensure that such transfers occur with adequate safeguards, such as standard contractual clauses and security certifications of recipients, ensuring a level of protection equivalent to that of this Policy.',
          'Debido a la naturaleza global de la plataforma, los datos personales pueden transferirse y almacenarse en servidores ubicados fuera de El Salvador y Brasil. Garantizamos que dichas transferencias se realizan con salvaguardas adecuadas, como cláusulas contractuales estándar y certificaciones de seguridad de los destinatarios, asegurando un nivel de protección equivalente al de esta Política.',
        ) },
      { n: '7', title: p('Retenção de Dados', 'Data Retention', 'Retención de Datos'),
        body: p(
          'Mantemos os dados pessoais pelo tempo necessário ao cumprimento das finalidades descritas nesta Política ou enquanto exigido pela legislação aplicável. Dados de transações são retidos por no mínimo 5 (cinco) anos, conforme obrigações de PLD. Após o encerramento da conta, dados de identificação são mantidos por até 7 (sete) anos para cumprimento de obrigações legais.',
          'We retain personal data for as long as necessary to fulfill the purposes described in this Policy or as required by applicable law. Transaction data is retained for at least 5 (five) years, in accordance with AML obligations. After account closure, identification data is kept for up to 7 (seven) years to comply with legal obligations.',
          'Conservamos los datos personales durante el tiempo necesario para cumplir las finalidades descritas en esta Política o mientras lo exija la legislación aplicable. Los datos de transacciones se conservan por un mínimo de 5 (cinco) años, conforme a las obligaciones de PLD. Tras el cierre de la cuenta, los datos de identificación se conservan hasta por 7 (siete) años para el cumplimiento de obligaciones legales.',
        ) },
      { n: '8', title: p('Direitos do Titular', 'Data Subject Rights', 'Derechos del Titular'),
        body: p(
          'O usuário pode, a qualquer momento, solicitar: (i) confirmação da existência de tratamento; (ii) acesso aos dados; (iii) correção de dados incompletos ou inexatos; (iv) anonimização, bloqueio ou eliminação de dados desnecessários; (v) portabilidade; (vi) informação sobre compartilhamento; e (vii) revogação do consentimento. Solicitações devem ser enviadas para privacidade@globaldex.io e serão respondidas em até 15 dias úteis.',
          'The user may, at any time, request: (i) confirmation that processing exists; (ii) access to the data; (iii) correction of incomplete or inaccurate data; (iv) anonymization, blocking or deletion of unnecessary data; (v) portability; (vi) information about sharing; and (vii) withdrawal of consent. Requests must be sent to privacidade@globaldex.io and will be answered within 15 business days.',
          'El usuario puede, en cualquier momento, solicitar: (i) confirmación de la existencia del tratamiento; (ii) acceso a los datos; (iii) corrección de datos incompletos o inexactos; (iv) anonimización, bloqueo o eliminación de datos innecesarios; (v) portabilidad; (vi) información sobre la compartición; y (vii) revocación del consentimiento. Las solicitudes deben enviarse a privacidade@globaldex.io y se responderán en un plazo de 15 días hábiles.',
        ) },
      { n: '9', title: p('Segurança das Informações', 'Information Security', 'Seguridad de la Información'),
        body: p(
          'A GlobalDex adota medidas técnicas e organizacionais para proteger os dados pessoais contra acesso não autorizado, destruição acidental, alteração ou divulgação indevida. Isso inclui criptografia em trânsito (TLS 1.3) e em repouso, autenticação multifator, controles de acesso baseados em função (RBAC), auditorias periódicas e programa de resposta a incidentes.',
          'GlobalDex adopts technical and organizational measures to protect personal data against unauthorized access, accidental destruction, alteration or improper disclosure. This includes encryption in transit (TLS 1.3) and at rest, multi-factor authentication, role-based access controls (RBAC), periodic audits and an incident response program.',
          'GlobalDex adopta medidas técnicas y organizativas para proteger los datos personales contra el acceso no autorizado, la destrucción accidental, la alteración o la divulgación indebida. Esto incluye cifrado en tránsito (TLS 1.3) y en reposo, autenticación multifactor, controles de acceso basados en roles (RBAC), auditorías periódicas y un programa de respuesta a incidentes.',
        ) },
      { n: '10', title: p('Alterações nesta Política', 'Changes to this Policy', 'Cambios en esta Política'),
        body: p(
          'Esta Política de Privacidade pode ser atualizada periodicamente. Alterações substanciais serão comunicadas ao usuário por e-mail ou notificação na plataforma com antecedência mínima de 10 (dez) dias. O uso continuado da plataforma após a comunicação implica aceitação das novas condições. A versão vigente estará sempre disponível na Central de Transparência.',
          'This Privacy Policy may be updated periodically. Substantial changes will be communicated to the user by email or platform notification at least 10 (ten) days in advance. Continued use of the platform after the communication implies acceptance of the new conditions. The current version will always be available in the Transparency Center.',
          'Esta Política de Privacidad puede actualizarse periódicamente. Los cambios sustanciales se comunicarán al usuario por correo o notificación en la plataforma con una antelación mínima de 10 (diez) días. El uso continuado de la plataforma tras la comunicación implica la aceptación de las nuevas condiciones. La versión vigente estará siempre disponible en el Centro de Transparencia.',
        ) },
    ],
  },
  {
    id: 'cookies',
    label: p('Política de Cookies', 'Cookie Policy', 'Política de Cookies'),
    lastUpdate: UPDATED,
    sections: [
      { n: '1', title: p('O que são Cookies', 'What are Cookies', 'Qué son las Cookies'),
        body: p(
          'Cookies são pequenos arquivos de texto armazenados no dispositivo do usuário quando este acessa um site ou aplicativo. Utilizamos cookies e tecnologias similares (como localStorage, pixels e SDKs de análise) para garantir o funcionamento correto da plataforma, lembrar preferências e coletar dados de uso que nos ajudam a melhorar a experiência.',
          'Cookies are small text files stored on the user’s device when they access a website or app. We use cookies and similar technologies (such as localStorage, pixels and analytics SDKs) to ensure the platform works correctly, remember preferences and collect usage data that helps us improve the experience.',
          'Las cookies son pequeños archivos de texto almacenados en el dispositivo del usuario cuando accede a un sitio o aplicación. Utilizamos cookies y tecnologías similares (como localStorage, píxeles y SDK de análisis) para garantizar el funcionamiento correcto de la plataforma, recordar preferencias y recopilar datos de uso que nos ayudan a mejorar la experiencia.',
        ) },
      { n: '2', title: p('Cookies Estritamente Necessários', 'Strictly Necessary Cookies', 'Cookies Estrictamente Necesarias'),
        body: p(
          'Estes cookies são indispensáveis para o funcionamento da plataforma e não podem ser desativados. Incluem cookies de sessão, autenticação e segurança. Exemplos: token de sessão (validade: sessão), preferência de idioma (validade: 1 ano) e cookie de proteção CSRF (validade: sessão). Não coletam informações pessoais identificáveis e não requerem consentimento.',
          'These cookies are essential for the platform to function and cannot be disabled. They include session, authentication and security cookies. Examples: session token (validity: session), language preference (validity: 1 year) and CSRF protection cookie (validity: session). They do not collect personally identifiable information and do not require consent.',
          'Estas cookies son indispensables para el funcionamiento de la plataforma y no pueden desactivarse. Incluyen cookies de sesión, autenticación y seguridad. Ejemplos: token de sesión (validez: sesión), preferencia de idioma (validez: 1 año) y cookie de protección CSRF (validez: sesión). No recopilan información personal identificable y no requieren consentimiento.',
        ) },
      { n: '3', title: p('Cookies de Desempenho e Análise', 'Performance and Analytics Cookies', 'Cookies de Rendimiento y Análisis'),
        body: p(
          'Utilizamos cookies analíticos para entender como os usuários interagem com a plataforma, identificar páginas com problemas e medir a eficiência de nossas funcionalidades. Os dados coletados são agregados e anonimizados. Ferramentas utilizadas incluem:',
          'We use analytics cookies to understand how users interact with the platform, identify problematic pages and measure the efficiency of our features. The data collected is aggregated and anonymized. Tools used include:',
          'Utilizamos cookies analíticas para entender cómo interactúan los usuarios con la plataforma, identificar páginas con problemas y medir la eficiencia de nuestras funcionalidades. Los datos recopilados son agregados y anonimizados. Las herramientas utilizadas incluyen:',
        ),
        bullets: [
          p('Analytics interno da GlobalDex — análise de fluxo e comportamento de uso',
            'GlobalDex internal analytics — flow and usage behavior analysis',
            'Analítica interna de GlobalDex — análisis de flujo y comportamiento de uso'),
          p('Hotjar (opcional) — mapas de calor e gravações de sessão anonimizadas',
            'Hotjar (optional) — heatmaps and anonymized session recordings',
            'Hotjar (opcional) — mapas de calor y grabaciones de sesión anonimizadas'),
          p('Sentry — rastreamento de erros técnicos para melhoria de estabilidade',
            'Sentry — technical error tracking to improve stability',
            'Sentry — rastreo de errores técnicos para mejorar la estabilidad'),
        ] },
      { n: '4', title: p('Cookies Funcionais', 'Functional Cookies', 'Cookies Funcionales'),
        body: p(
          'Permitem que a plataforma lembre escolhas feitas pelo usuário, como tema de interface (claro/escuro), moeda preferida de exibição e configurações de alertas. Esses cookies melhoram a experiência sem coletar dados para fins publicitários. Podem ser desativados, mas isso pode afetar funcionalidades da plataforma.',
          'They allow the platform to remember choices made by the user, such as interface theme (light/dark), preferred display currency and alert settings. These cookies improve the experience without collecting data for advertising purposes. They can be disabled, but this may affect platform features.',
          'Permiten que la plataforma recuerde las elecciones del usuario, como el tema de interfaz (claro/oscuro), la moneda preferida de visualización y la configuración de alertas. Estas cookies mejoran la experiencia sin recopilar datos con fines publicitarios. Pueden desactivarse, pero esto puede afectar funcionalidades de la plataforma.',
        ) },
      { n: '5', title: p('Cookies de Marketing e Retargeting', 'Marketing and Retargeting Cookies', 'Cookies de Marketing y Retargeting'),
        body: p(
          'Com o consentimento do usuário, podemos utilizar cookies de parceiros para medir o desempenho de campanhas publicitárias e exibir anúncios relevantes em outras plataformas. Nenhuma informação de conta, saldo ou histórico de transações é compartilhada com parceiros de marketing. O usuário pode revogar este consentimento a qualquer momento nas configurações de cookies.',
          'With the user’s consent, we may use partner cookies to measure the performance of advertising campaigns and display relevant ads on other platforms. No account, balance or transaction-history information is shared with marketing partners. The user can withdraw this consent at any time in the cookie settings.',
          'Con el consentimiento del usuario, podemos utilizar cookies de socios para medir el rendimiento de campañas publicitarias y mostrar anuncios relevantes en otras plataformas. No se comparte información de cuenta, saldo o historial de transacciones con socios de marketing. El usuario puede revocar este consentimiento en cualquier momento en la configuración de cookies.',
        ) },
      { n: '6', title: p('Cookies de Terceiros', 'Third-Party Cookies', 'Cookies de Terceros'),
        body: p(
          'Alguns serviços integrados à plataforma — como widgets de chat de suporte, verificação de identidade e análise de segurança — podem instalar seus próprios cookies no dispositivo do usuário. A GlobalDex não controla esses cookies de terceiros e recomenda a consulta às respectivas políticas de privacidade. Terceiros autorizados são listados em nossa Central de Transparência.',
          'Some services integrated into the platform — such as support chat widgets, identity verification and security analysis — may install their own cookies on the user’s device. GlobalDex does not control these third-party cookies and recommends consulting their respective privacy policies. Authorized third parties are listed in our Transparency Center.',
          'Algunos servicios integrados en la plataforma — como widgets de chat de soporte, verificación de identidad y análisis de seguridad — pueden instalar sus propias cookies en el dispositivo del usuario. GlobalDex no controla estas cookies de terceros y recomienda consultar sus respectivas políticas de privacidad. Los terceros autorizados se listan en nuestro Centro de Transparencia.',
        ) },
      { n: '7', title: p('Controle de Cookies pelo Usuário', 'User Cookie Control', 'Control de Cookies por el Usuario'),
        body: p(
          'O usuário pode gerenciar suas preferências de cookies a qualquer momento por meio do painel de configurações de cookies disponível na plataforma, bem como pelas configurações do navegador. A maioria dos navegadores permite bloquear ou excluir cookies, mas isso pode impedir o funcionamento de determinadas funcionalidades essenciais da plataforma GlobalDex.',
          'The user can manage their cookie preferences at any time through the cookie settings panel available on the platform, as well as through browser settings. Most browsers allow blocking or deleting cookies, but this may prevent certain essential features of the GlobalDex platform from working.',
          'El usuario puede gestionar sus preferencias de cookies en cualquier momento mediante el panel de configuración de cookies disponible en la plataforma, así como mediante la configuración del navegador. La mayoría de los navegadores permiten bloquear o eliminar cookies, pero esto puede impedir el funcionamiento de determinadas funcionalidades esenciales de la plataforma GlobalDex.',
        ) },
      { n: '8', title: p('Retenção de Dados de Cookies', 'Cookie Data Retention', 'Retención de Datos de Cookies'),
        body: p(
          'Cookies de sessão são excluídos automaticamente ao encerrar o navegador. Cookies persistentes têm validade que varia de 30 (trinta) dias a 2 (dois) anos, conforme sua finalidade específica. Dados de análise coletados via cookies são retidos por até 26 meses em formato agregado e anonimizado, conforme boas práticas do setor.',
          'Session cookies are automatically deleted when the browser is closed. Persistent cookies have a validity ranging from 30 (thirty) days to 2 (two) years, according to their specific purpose. Analytics data collected via cookies is retained for up to 26 months in aggregated, anonymized form, in line with industry best practices.',
          'Las cookies de sesión se eliminan automáticamente al cerrar el navegador. Las cookies persistentes tienen una validez que varía de 30 (treinta) días a 2 (dos) años, según su finalidad específica. Los datos de análisis recopilados vía cookies se conservan hasta por 26 meses en formato agregado y anonimizado, conforme a las buenas prácticas del sector.',
        ) },
      { n: '9', title: p('Aplicativo Móvel', 'Mobile App', 'Aplicación Móvil'),
        body: p(
          'No aplicativo móvel GlobalDex, utilizamos tecnologias equivalentes a cookies, como identificadores de dispositivo, SDKs de análise e armazenamento local. As mesmas categorias e finalidades descritas nesta Política se aplicam ao uso do aplicativo. O usuário pode gerenciar permissões nas configurações do sistema operacional do dispositivo.',
          'In the GlobalDex mobile app, we use technologies equivalent to cookies, such as device identifiers, analytics SDKs and local storage. The same categories and purposes described in this Policy apply to the use of the app. The user can manage permissions in the device’s operating system settings.',
          'En la aplicación móvil GlobalDex, utilizamos tecnologías equivalentes a las cookies, como identificadores de dispositivo, SDK de análisis y almacenamiento local. Las mismas categorías y finalidades descritas en esta Política se aplican al uso de la aplicación. El usuario puede gestionar los permisos en la configuración del sistema operativo del dispositivo.',
        ) },
      { n: '10', title: p('Atualizações desta Política', 'Updates to this Policy', 'Actualizaciones de esta Política'),
        body: p(
          'Esta Política de Cookies é revisada periodicamente. Em caso de alterações relevantes, o usuário será notificado por meio de banner na plataforma ou notificação no aplicativo. A versão mais atualizada estará sempre disponível na Central de Transparência. O uso continuado da plataforma após as alterações implica aceitação das novas condições.',
          'This Cookie Policy is reviewed periodically. In case of relevant changes, the user will be notified via a banner on the platform or an in-app notification. The most up-to-date version will always be available in the Transparency Center. Continued use of the platform after the changes implies acceptance of the new conditions.',
          'Esta Política de Cookies se revisa periódicamente. En caso de cambios relevantes, el usuario será notificado mediante un banner en la plataforma o una notificación en la aplicación. La versión más actualizada estará siempre disponible en el Centro de Transparencia. El uso continuado de la plataforma tras los cambios implica la aceptación de las nuevas condiciones.',
        ) },
    ],
  },
]

// Substitui o doc de Termos de Uso pela versão oficial completa (arquivo próprio)
DOCS_RAW[0] = termsUsoDoc

// UI estática da página de termos
export const TERMS_UI = {
  pt: { eyebrow: 'Central de Transparência', h1: 'Documentos Legais', lastUpdate: 'Última atualização:',
        sub: 'Documentos atualizados — a versão em português é a oficial e prevalece em caso de divergência.' },
  en: { eyebrow: 'Transparency Center', h1: 'Legal Documents', lastUpdate: 'Last updated:',
        sub: 'Translated for convenience — the Portuguese version is the official one and prevails in case of discrepancy.' },
  es: { eyebrow: 'Centro de Transparencia', h1: 'Documentos Legales', lastUpdate: 'Última actualización:',
        sub: 'Traducción de conveniencia — la versión en portugués es la oficial y prevalece en caso de discrepancia.' },
}

export const TERMS_IDS = DOCS_RAW.map((d) => d.id)

// Hook: documentos resolvidos no idioma atual
export function useTerms() {
  const { lang } = useLang()
  const L = (o) => (o && (o[lang] ?? o.pt))
  const resolveContent = (content) =>
    content.map((b) => (b.list ? { type: 'list', items: b.list.map(L) } : { type: 'p', text: L(b) }))
  const docs = DOCS_RAW.map((d) => ({
    id: d.id,
    label: L(d.label),
    lastUpdate: L(d.lastUpdate),
    intro: d.intro ? d.intro.map(L) : undefined,
    sections: d.sections.map((s) => ({
      n: s.n,
      title: L(s.title),
      content: s.content ? resolveContent(s.content) : undefined,
      body: s.body ? L(s.body) : undefined,
      bullets: s.bullets ? s.bullets.map(L) : undefined,
    })),
  }))
  return { docs, ui: TERMS_UI[lang] ?? TERMS_UI.pt }
}
