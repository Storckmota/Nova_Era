const archetypeTestData = [
  {
    id: 'mago',
    name: 'O Mago',
    emoji: '🧙',
    keyword: 'Transformação',
    description: 'Transforma visões em realidade. Oferece experiências mágicas ou inovadoras que inspiram fascínio e criam o impossível.',
    brands: 'Apple, Tesla, Disney',
    questions: [
      "A nossa marca promete transformar a vida ou o negócio do cliente de forma mágica ou altamente inovadora?",
      "Nós usamos tecnologia, design ou processos visionários para resolver problemas complexos?",
      "Os nossos clientes dizem que o nosso produto/serviço frequentemente parece 'milagroso'?",
      "Nossa comunicação foca em visão de futuro e em expandir a percepção do impossível?",
      "Para a nossa marca, a experiência do cliente deve ser deslumbrante e catalisadora?",
      "Nós provocamos mudanças profundas na forma como as pessoas vivem ou trabalham?"
    ]
  },
  {
    id: 'governante',
    name: 'O Governante',
    emoji: '👑',
    keyword: 'Controle',
    description: 'Busca a prosperidade através do controle. Oferece exclusividade, estabilidade e garantia de qualidade superior.',
    brands: 'Rolex, Mercedes-Benz, Rolex',
    questions: [
      "A nossa marca transmite autoridade, prestígio e alto poder de persuasão no mercado?",
      "Nossos produtos ou serviços são considerados premium, focados na mais alta qualidade?",
      "Nós valorizamos a organização, estabilidade e estruturas bem definidas para nós e para nossos clientes?",
      "Nosso tom de voz soa absoluto, sério e de comando inquestionável?",
      "As pessoas compram da nossa marca para se sentirem poderosas e com status elevado?",
      "Para nós, garantir excelência superior e manter o controle total do mercado é fundamental?"
    ]
  },
  {
    id: 'heroi',
    name: 'O Herói',
    emoji: '🦸',
    keyword: 'Superação',
    description: 'Deixa sua marca no mundo assumindo desafios. Inspira coragem, superação e vitórias contínuas.',
    brands: 'Nike, Gatorade, FedEx',
    questions: [
      "Nossa marca desafia o cliente a superar limites e alcançar o seu melhor potencial?",
      "Nós adoramos um mercado altamente competitivo e focamos sempre em 'vencer'?",
      "O tom da nossa comunicação é motivador, enérgico e voltado para a ação e força?",
      "Os produtos/serviços que vendemos aumentam significativamente a performance do cliente?",
      "Para nós, não existe fracasso, e sim uma barreira a ser rapidamente superada?",
      "Inspiramos uma postura destemida e valorizamos o esforço extremo para atingir metas?"
    ]
  },
  {
    id: 'explorador',
    name: 'O Explorador',
    emoji: '🧭',
    keyword: 'Liberdade',
    description: 'Encontra a própria identidade desbravando o mundo. Promove aventura, autonomia e a descoberta do novo.',
    brands: 'Jeep, The North Face, Patagonia',
    questions: [
      "Promovemos fortemente a ideia de liberdade individual e a vontade de fugir da rotina?",
      "Nossa comunicação convida o cliente a descobrir novos horizontes (literais ou figurados)?",
      "Valorizamos muito a independência, a originalidade e rejeitamos o conformismo?",
      "O cliente escolhe nossa marca para ajudar na sua jornada de autodescoberta e aventura?",
      "Nosso tom de voz carrega aquele espírito inquieto de 'pé na estrada' e ausência de amarras?",
      "Incentivamos que cada um encontre a sua própria verdade sem seguir caminhos pré-fabricados?"
    ]
  },
  {
    id: 'amante',
    name: 'O Amante',
    emoji: '💗',
    keyword: 'Intimidade',
    description: 'Deseja estar em um relacionamento profundo. Foca na estética, no prazer, no luxo e na conexão emocional.',
    brands: 'Chanel, Victoria\\\'s Secret, Häagen-Dazs',
    questions: [
      "A nossa marca foca grandemente na atração estética, sensualidade e atração estética?",
      "Buscamos criar um laço afetivo extremamente forte e sedutor com nosso cliente?",
      "A experiência do nosso produto envolve os sentidos (visão, tato, paladar)?",
      "No nosso marketing, o desejo magnético e o afeto dão o tom principal?",
      "Mostramos ao nosso cliente o quão especial e desejável ele pode ser ao usar nossa marca?",
      "Para nós, a intimidade e a paixão profunda entre cliente e marca são o pilar central?"
    ]
  },
  {
    id: 'bobo',
    name: 'O Bobo',
    emoji: '🎭',
    keyword: 'Alegria',
    description: 'Vive para aproveitar o momento. Sua marca quebra tabus com humor, espontaneidade e muita leveza.',
    brands: 'M&M\\\'s, Skittles, Old Spice',
    questions: [
      "A nossa marca procura quebrar a tensão usando humor rápido, ironia e diversão pura?",
      "Acreditamos firmemente que não devemos levar o mercado nem a vida tão a sério?",
      "Nosso tom de comunicação é irreverente, cômico e foge completamento da formalidade?",
      "Os clientes buscam nosso produto porque ele traz um momento instantâneo de alegria ou de risada?",
      "Gostamos de questionar as regras tradicionais do nosso mercado de forma engraçada?",
      "Para a nossa marca, o principal objetivo no final do dia é celebrar a vida sem preocupações?"
    ]
  },
  {
    id: 'comum',
    name: 'O Cara Comum',
    emoji: '👤',
    keyword: 'Pertencimento',
    description: 'Deseja conectar-se aos outros. Seu valor está na empatia, no acolhimento de todos e no realismo diário.',
    brands: 'IKEA, Havaianas, Nivea',
    questions: [
      "Nossa marca tem muito orgulho de falar com as massas e ser igualzinha ao cliente?",
      "O senso de comunidade, inclusão e evitar qualquer tipo de elitismo é a nossa prioridade?",
      "Nossos valores são diretos: praticidade, amizade sincera, cotidiano e simplicidade?",
      "Acreditamos que o extraordinário mora nas coisas cotidianas que todos vivenciam?",
      "O tom da nossa comunicação é amigável, informal e acessível a qualquer classe social?",
      "Para nós, um elogio de 'isso funciona e é honesto' vale mais que uma promessa super luxuosa?"
    ]
  },
  {
    id: 'inocente',
    name: 'O Inocente',
    emoji: '🌿',
    keyword: 'Pureza',
    description: 'Sua essência é de paz, honestidade e fé no amanhã. Traz soluções nostálgicas, limpas e descomplicadas.',
    brands: 'Dove, Coca-Cola, Nintendo',
    questions: [
      "Nossa marca promete uma experiência pura, nostálgica, simples e moralmente inquestionável?",
      "Nós garantimos que os nossos ingredientes/componentes são naturais ou de boas práticas?",
      "O nosso tom verbal resgata a bondade, a esperança, as memórias felizes ou a paz interior?",
      "Otimismo e positividade formam o núcleo essencial de toda a nossa narrativa e cultura?",
      "Os nossos clientes querem fugir do caos corporativo encontrando um momento de clareza conosco?",
      "A nossa filosofia de negócio defende fazer a coisa certa com total transparência e otimismo?"
    ]
  },
  {
    id: 'criador',
    name: 'O Criador',
    emoji: '🎨',
    keyword: 'Inovação',
    description: 'Acredita que se é imaginável, pode ser feito. Oferece ferramentas para a autoexpressão e inovação constante.',
    brands: 'Lego, Adobe, YouTube',
    questions: [
      "Capacitamos e entregamos ferramentas geniais para que nosso cliente expresse todo seu potencial?",
      "Temos pavor de coisas mal construídas e da conformidade estética ou técnica?",
      "Para a nossa organização, inovar continuamente criando arte e utilidade é como o ar que respiramos?",
      "Nós celebramos amplamente o processo artesanal, o design engenhoso e o formato único do produto?",
      "Os clientes compram de nós porque isso lhes ajuda a expressar sua imaginação materializando ideias?",
      "Damos foco constante na estética sublime aliada a uma capacidade semântica construtiva?"
    ]
  },
  {
    id: 'protetor',
    name: 'O Protetor',
    emoji: '🛡️',
    keyword: 'Serviço',
    description: 'Seu desejo é proteger as pessoas dos danos. Oferece serviços de amparo familiar, suporte contínuo e altruísmo.',
    brands: 'Volvo, Johnson & Johnson, UNICEF',
    questions: [
      "A missão principal da nossa marca é proteger, cuidar e oferecer total suporte técnico ou moral aos usuários?",
      "Construímos nossos recursos pensando prioritariamente no altruísmo e na segurança dos envolvidos?",
      "Nosso tom de comunicação exibe um calor maternal, de acolhimento irrestrito e antecipação de dores?",
      "Os clientes nos escolhem cegamente por confiarem que nós zelaremos pelos seus interesses de perto?",
      "Colocamos sempre o bem-estar e o benefício do nosso cliente antes do nosso próprio benefício material?",
      "Para nós é natural demonstrar grande compaixão e caridade em processos e garantias?"
    ]
  },
  {
    id: 'sabio',
    name: 'O Sábio',
    emoji: '🔮',
    keyword: 'Verdade',
    description: 'Busca encontrar a verdade objetiva que guia o mundo. Entrega conhecimento denso, clareza lógica e expertise analítica.',
    brands: 'Google, Harvard, The Wall Street Journal',
    questions: [
      "Nossa marca preza fundamentalmente pelo conhecimento técnico, pela análise analítica e pela clareza lógica?",
      "Nós estimulamos a reflexão cerebral com a promessa de combater o erro através da inteligência viva?",
      "Nosso tom de voz costuma ser maduro, racional, intelectual, empírico e um tanto distante da emoção?",
      "O cliente entende a nossa marca como a autoridade líder e consultiva nas questões complexas?",
      "Investimos severamente em P&D para descobrir sistematicamente realidades mais exatas no setor?",
      "Para a nossa marca, os dados profundos e uma mentalidade contínua de aprendizagem superam achismos?"
    ]
  },
  {
    id: 'fora_da_lei',
    name: 'O Fora da Lei',
    emoji: '⚡',
    keyword: 'Revolução',
    description: 'Destrói o que não funciona na sociedade. É uma marca subversiva que choca e atrai os que rejeitam sistemas engessados.',
    brands: 'Harley-Davidson, MTV, Diesel',
    questions: [
      "Acreditamos que o modo como as regras do mercado funcionam hoje são obsoletas e devemos quebrá-las?",
      "Adoramos desafiar ferozmente o status quo utilizando linguagem chocante e desruptiva?",
      "Nossas atitudes atraem quem se sente marginalizado ou descontente com o sistema tradicional?",
      "A nossa imagem é muitas vezes percebida como rebelde, provocadora e às vezes politicamente incorreta?",
      "A verdadeira missão revolucionária da marca é arrancar o cliente de uma prisão ideológica?",
      "Para nós, destruição metódica e revolução são ingredientes essenciais do progresso ativo?"
    ]
  }
];

window.ArchetypeTestData = archetypeTestData;
