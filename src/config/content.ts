export type MediaItem = { src: string; alt: string; label: string; ratio: '1:1' | '2:3' | '3:2' | '3:4' }
export type ProductItem = MediaItem & { eyebrow: string; title: string; description: string }

const bonuses = [
  {
    src: "/images/bonus-01.webp",
    alt: "Estrutura de PVC, trena e plano de montagem",
    label: "Bônus 01",
    ratio: "1:1" as const,
    eyebrow: "Bônus 01",
    title: "PVC do Zero",
    description: "Descubra quais materiais comprar, como escolher os canos e conexões, realizar os primeiros cortes e fazer os encaixes corretamente, mesmo que nunca tenha trabalhado com PVC na vida.",
    value: "R$ 29,90"
  },
  {
    src: "/images/bonus-02.webp",
    alt: "Calculadora e foto de uma casinha para calcular custos",
    label: "Bônus 02",
    ratio: "1:1" as const,
    eyebrow: "Bônus 02",
    title: "Precificação Lucrativa",
    description: "Aprenda a calcular os gastos com materiais, o valor da sua mão de obra e quanto cobrar por cada casinha, evitando vender barato demais e desvalorizar seu trabalho.",
    value: "R$ 37,90"
  },
  {
    src: "/images/bonus-03.webp",
    alt: "Celular fotografando uma casinha para divulgação",
    label: "Bônus 03",
    ratio: "1:1" as const,
    eyebrow: "Bônus 03",
    title: "Venda Suas Casinhas Pet",
    description: "Descubra como divulgar suas casinhas pelo WhatsApp, Instagram e Facebook Marketplace, apresentar seus modelos e buscar suas primeiras encomendas sem precisar abrir uma loja física.",
    value: "R$ 29,20"
  }
]

export const pageContent = {
  urgencyBar: {
    enabled: true,
    text: "Válido só hoje dia"
  },
  hero: {
    image: "/images/hero-mockup.webp",
    imageAlt: "Kit de projetos de casinhas em PVC para cães e gatos com os três módulos e os três bônus",
    headline: "97 Projetos atualizados para 2027 de PVC para Fazer e Vender Casinhas de Cães e Gatos com Medidas, Cortes, Lista de Materiais e Montagem Passo a Passo para Começar Ainda Hoje",
    body: "Transforme simples canos de PVC em casinhas para pets gastando pouco, sem precisar de experiência ou investir em ferramentas caras. Construa para seus próprios animais ou aproveite essa oportunidade para criar uma nova fonte de renda extra trabalhando em casa.",
    ctaLabel: "QUERO COMEÇAR AGORA",
    securityImage: "/images/selos-seguranca-compra.svg",
    securityImageAlt: "Selos de compra segura, satisfação garantida e privacidade protegida"
  },
  results: {
    title: "Veja o que é possível construir com os 97 Projetos de Casinhas em PVC!",
    items: [
      { src: '/images/depoimento-01.webp', label: 'Rafael', alt: 'Rafael conta que a montagem foi tranquila e mostra a gata dentro da toca de PVC.' },
      { src: '/images/depoimento-02.webp', label: 'Diego', alt: 'Diego mostra duas casinhas, uma verde e outra terracota, e conta que a irmã encomendou uma delas.' },
      { src: '/images/depoimento-03.webp', label: 'Luana', alt: 'Luana reaproveitou tecido de um toldo e mostra a Mel descansando na cama suspensa azul.' },
      { src: '/images/depoimento-04.webp', label: 'Camila', alt: 'Camila mostra Bento com seu cobertor na casinha de telhado azul e agradece a ajuda na escolha do tamanho.' },
      { src: '/images/depoimento-05.webp', label: 'Bia', alt: 'Bia mostra o gato na cabaninha de tecido listrado e conta que ela coube no espaço disponível.' },
    ].map(item => ({ ...item, ratio: '2:3' as const }))
  },
  modulesSection: {
    title: "Veja tudo o que você terá acesso assim que confirmar sua compra!",
    body: "São 97 projetos atualizados para 2027, reunidos em um único material com medidas, cortes, lista de materiais e montagem passo a passo para você parar de perder tempo procurando tutoriais na internet e começar a construir suas próprias casinhas."
  },
  modules: [
    {
      src: "/images/modulo-01.webp",
      alt: "Cão em casinha de PVC com telhado azul na varanda",
      label: "Módulo 01",
      ratio: "1:1" as const,
      eyebrow: "Módulo 01",
      title: "Casinhas para Cães",
      description: "Construa casinhas para cães de pequeno, médio e grande porte utilizando materiais econômicos e fáceis de encontrar. Escolha entre diferentes tamanhos e modelos para proporcionar mais conforto ao seu cachorro ou produzir sob encomenda."
    },
    {
      src: "/images/modulo-02.webp",
      alt: "Gato em toca azul de PVC com entrada circular",
      label: "Módulo 02",
      ratio: "1:1" as const,
      eyebrow: "Módulo 02",
      title: "Casinhas para Gatos",
      description: "Aprenda a construir tocas, cabaninhas e casinhas aconchegantes para gatos, aproveitando pequenos espaços e criando um cantinho especial para eles descansarem, brincarem e se esconderem."
    },
    {
      src: "/images/modulo-03.webp",
      alt: "Cão e gato na cabaninha listrada com cortinas",
      label: "Módulo 03",
      ratio: "1:1" as const,
      eyebrow: "Módulo 03",
      title: "Casinhas Personalizadas e Premium",
      description: "Produza casinhas suspensas, modelos com telhados diferenciados, tendas e estruturas personalizadas para oferecer produtos exclusivos aos seus clientes, valorizar seu trabalho e ampliar suas possibilidades de renda."
    }
  ],
  bonusesSection: {
    title: "E para você começar com ainda mais facilidade, preparei 3 bônus exclusivos!"
  },
  bonuses,
  offersSection: {
    title: "Escolha seus projetos e comece a transformar simples canos de PVC em casinhas incríveis para pets!",
    paymentSecurityImage: "/images/metodos-pagamento-seguranca.svg",
    paymentSecurityAlt: "Métodos de pagamento e selos de compra segura, satisfação garantida e privacidade protegida"
  },
  offers: {
    simple: {
      title: "Projetos Simples",
      items: [
        "97 Projetos de Casinhas em PVC"
      ],
      previousPrice: "R$ 97,00",
      installmentCount: 4,
      installmentValue: "R$ 5,88",
      cashValue: "R$ 20,89",
      ctaLabel: "PROJETOS SIMPLES"
    },
    complete: {
      badge: "MELHOR CUSTO-BENEFÍCIO",
      title: "Projetos Completos",
      items: [
        {
          label: "97 Projetos de Casinhas em PVC Atualizados para 2027"
        },
        {
          label: "Acesso Vitalício"
        },
        ...bonuses.map(({ eyebrow, title, value }) => ({ label: eyebrow + " — " + title, value }))
      ],
      previousPrice: "R$ 194,00",
      installmentCount: 4,
      installmentValue: "R$ 8,70",
      cashValue: "R$ 30,89",
      ctaLabel: "PROJETOS COMPLETOS"
    },
    popup: {
      title: "ESPERA! JÁ QUE VOCÊ ESCOLHEU A OFERTA SIMPLES...",
      message: "Que tal levar TODOS os 97 Projetos de Casinhas em PVC + os 3 Bônus Exclusivos pagando ainda menos?",
      previousPrice: "R$ 194,00",
      installmentCount: 4,
      installmentValue: "R$ 6,72",
      cashValue: "R$ 23,89",
      ctaLabel: "QUERO APROVEITAR O DESCONTO",
      secondaryLabel: "Não, prefiro continuar com a Oferta Simples."
    }
  },
  guarantee: {
    image: "/images/selo-garantia-7-dias.svg",
    imageAlt: "Selo de garantia de 7 dias",
    days: 7,
    title: "Você tem 7 dias para conhecer o material sem correr nenhum risco!",
    body: "Queremos que você se sinta seguro para dar o primeiro passo e começar a construir suas próprias casinhas em PVC.\n\nPor isso, você terá 7 dias para acessar os materiais, conferir as medidas e conhecer os 97 projetos.\n\nSe por qualquer motivo o conteúdo não atender às suas expectativas, basta solicitar o reembolso dentro desse prazo e devolveremos 100% do seu dinheiro.\n\nO risco é nosso. A oportunidade é sua!"
  },
  faqSection: {
    title: "Perguntas frequentes"
  },
  faq: [
    {
      question: "Preciso ter experiência trabalhando com PVC?",
      answer: "Não! O material é destinado tanto para quem está começando do zero quanto para quem já trabalha com PVC e deseja ter acesso a novos modelos com medidas e instruções de montagem prontas."
    },
    {
      question: "Posso vender as casinhas que eu produzir?",
      answer: "Sim! Você poderá construir casinhas para seus próprios animais, presentear amigos e familiares ou vender sob encomenda e buscar uma nova fonte de renda extra."
    },
    {
      question: "Preciso investir muito dinheiro para começar?",
      answer: "Não é necessário montar uma oficina ou investir em ferramentas caras. Você pode começar em casa, adquirindo apenas os materiais necessários para o primeiro modelo que deseja construir."
    },
    {
      question: "Como vou receber os 97 projetos?",
      answer: "O material é digital. Após a confirmação do pagamento, você receberá as instruções de acesso para consultar seus projetos pelo celular, computador ou tablet."
    },
    {
      question: "Preciso pagar alguma mensalidade?",
      answer: "Não! O pagamento é único e seu acesso ao material é vitalício, permitindo que você consulte os projetos sempre que desejar."
    }
  ],
  footer: {
    brand: "Marcelo Black",
    copyright: "© 2026 Marcelo Black"
  }
}
