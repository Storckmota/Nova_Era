// Archetype Test Experience
// Requires: archetypeTestData from archetype-test-data.js

document.addEventListener('DOMContentLoaded', () => {
    const sourceData = window.ArchetypeTestData || window.archetypeTestData || [];
    const modal = document.getElementById('archetype-test-modal');
    if (!modal || !sourceData.length) return;

    const resultMeta = {
        mago: {
            name: 'Arquétipo do Mago',
            subtitle: 'Transformação · Experimentação · Intuição',
            description: '“O Mago transforma visões em realidade ao enxergar o que ninguém vê, experimentar novos caminhos e confiar na própria intuição para criar momentos que parecem impossíveis. Oferece experiências mágicas ou inovadoras que geram fascínios.',
            brands: ['Disney', 'Tesla', 'Mastercard'],
            traits: ['visão', 'experimentação', 'fascínio'],
            strengths: ['transforma percepção em experiência', 'cria sensação de inovação', 'abre espaço para narrativas de futuro'],
            excesses: ['prometer transformação sem entrega concreta', 'ficar abstrato demais', 'parecer distante da realidade do cliente'],
            expression: 'Na marca, aparece em promessas de mudança, experiências memoráveis, linguagem visionária e soluções que fazem o público enxergar novas possibilidades.'
        },
        criador: {
            name: 'Arquétipo do Criador',
            subtitle: 'Criatividade . Inovação . Sensibilidade',
            description: '"O Criador é impulsionado pela imaginação e autoexpressão. Com sua criatividade, recusa o convencional para inovar e sanar problemas, criando soluções originais. É dotado de bastante sensibilidade e costuma trabalhar de forma cooperativa com outros criativos."',
            brands: ['Lego', 'Adobe', 'Faber Castel'],
            traits: ['imaginação', 'originalidade', 'sensibilidade'],
            strengths: ['gera diferenciação estética', 'valoriza autoria', 'transforma ideias em sistemas visuais e verbais'],
            excesses: ['priorizar forma sem clareza estratégica', 'mudar demais por inquietação criativa', 'ficar hermético para o público'],
            expression: 'Na marca, aparece em identidade autoral, linguagem inventiva, cuidado com forma e busca constante por inovação aplicável.'
        },
        heroi: {
            name: 'Arquétipo do Herói',
            subtitle: 'Disciplina . Coragem . Superação',
            description: 'O herói é movido pela vontade de superar limites. Inspira coragem e determinação, encorajando todos a sair da zona de conforto através de um compromisso quase inabalavel com o treino, e atingir a excelência vencendo o desafio. Por muitas vezes é atrelado a figura do atleta, que de traços competitivos representa bem esse arquétipo, pois é carregado de disciplina, foco e resiliência, pronto para derrotar seu oponente.',
            brands: ['Nike', 'Duracell', 'Gatorade'],
            traits: ['coragem', 'performance', 'resiliência'],
            strengths: ['mobiliza ação', 'cria senso de conquista', 'sustenta narrativas de evolução e resultado'],
            excesses: ['parecer agressivo demais', 'cansar o público com pressão constante', 'reduzir tudo a competição'],
            expression: 'Na marca, aparece em chamadas fortes, linguagem de desafio, rituais de evolução e provas claras de desempenho.'
        },
        fora_da_lei: {
            name: 'Arquétipo do Fora-da-Lei',
            subtitle: 'Rebeldia . Ousadia . Subversão',
            description: '“O Fora‑da‑Lei existe para quebrar o status quo. Com rebeldia, ousadia e subversão, ele desafia sistemas tradicionais e convida pessoas a viverem segundo suas próprias regras, nem que isso signifique romper tudo pelo caminho. Vê a conformidade como prisão e a obediência cega como inimiga.',
            brands: ['Harley Davidson', 'MTV', 'Greenpeace'],
            traits: ['ruptura', 'provocação', 'independência'],
            strengths: ['rompe padrões saturados', 'atrai comunidades inconformadas', 'gera presença memorável'],
            excesses: ['provocar sem propósito', 'criar rejeição desnecessária', 'perder confiança por excesso de ruptura'],
            expression: 'Na marca, aparece em posicionamentos corajosos, linguagem direta, códigos visuais intensos e oposição clara ao comum.'
        },
        protetor: {
            name: 'Arquétipo do Cuidador',
            subtitle: 'Zelo . Empatia . Doação',
            description: 'O Cuidador, também conhecido como o Prestativo, é movido pela compaixão e pela generosidade. Com zelo, empatia e doação, ele se dedica a cuidar, apoiar e garantir a segurança de quem está ao seu redor. É o arquétipo que acolhe, fazendo com que se ofereça proteção para o outro. Devido aos seus atributos, costuma estar bem relacionado com áreas da Saúde.',
            brands: ['Jhonson & Jhonson', 'Volvo', 'Nestlé'],
            traits: ['proteção', 'empatia', 'acolhimento'],
            strengths: ['constrói confiança', 'reduz sensação de risco', 'demonstra compromisso real com pessoas'],
            excesses: ['parecer paternalista', 'evitar posicionamentos firmes', 'prometer cuidado sem estrutura operacional'],
            expression: 'Na marca, aparece em tom acolhedor, garantias claras, serviço atento e comunicação que prioriza segurança e suporte.'
        },
        governante: {
            name: 'Arquétipo do Governante',
            subtitle: 'Controle . Ordem . Estabilidade',
            description: 'O Governante é o arquétipo que assume o comando e usa sua autoridade para criar ordem, estabilidade e sensação de segurança em torno de suas decisões. Representa a figura do líder classico: Com prestígio e poder, sua presença conduz grupos, define padrões e inspira confiança em quem busca status e exclusividade. Muito adequado para marcas "premium" de alto padrão.',
            brands: ['Rolex', 'Mercedes-Benz', 'Montblanc'],
            traits: ['autoridade', 'prestígio', 'controle'],
            strengths: ['organiza percepção de valor', 'eleva status', 'transmite segurança e padrão'],
            excesses: ['parecer distante', 'ficar rígido demais', 'comunicar superioridade sem relevância'],
            expression: 'Na marca, aparece em códigos premium, tom seguro, hierarquia visual clara e promessa de controle, ordem e excelência.'
        },
        explorador: {
            name: 'Arquétipo do Explorador',
            subtitle: 'Liberdade . Autenticidade . Independência',
            description: 'O arquétipo do Explorador vive em movimento e busca fugir da rotina rumo a novas aventuras. De jeito inquieto e curioso, costuma ser um questionador e garimpador de novidades. Para ele, todos os dias são oportunidades de viver algo melhor. Adora desbravar e valoriza a sua independência. Sua autenticidade nada mais é do que o reflexo das experiências vividas e como isso reflete em si mesmo.',
            brands: ['Jeep', 'The North Face', 'GoPro'],
            traits: ['liberdade', 'curiosidade', 'autonomia'],
            strengths: ['estimula movimento', 'aproxima a marca de jornadas pessoais', 'cria desejo por descoberta'],
            excesses: ['ficar amplo demais', 'confundir liberdade com falta de direção', 'não criar vínculos consistentes'],
            expression: 'Na marca, aparece em convites à descoberta, narrativas de jornada, linguagem independente e estética ligada a movimento.'
        },
        sabio: {
            name: 'Arquétipo do Sábio',
            subtitle: 'Conhecimento . Investigação . Sabedoria',
            description: 'O arquétipo do Sábio acredita que o conhecimento liberta e valoriza a busca incessante pela verdade. De perfil analítico, costuma estudar antes de agir, conectando dados e intepretaçoes para entender a fundo cada tema. Costuma gostar se envolver em cada tema com profundidade para tornar mais claro pros outros.',
            brands: ['Google', 'Tedtalks', 'Havard'],
            traits: ['clareza', 'análise', 'profundidade'],
            strengths: ['gera autoridade', 'educa o mercado', 'reduz incerteza com conhecimento'],
            excesses: ['parecer frio ou distante', 'exagerar em complexidade', 'falar mais com especialistas do que com clientes'],
            expression: 'Na marca, aparece em conteúdos densos, argumentos consistentes, didatismo e autoridade intelectual aplicada ao posicionamento.'
        },
        inocente: {
            name: 'Arquétipo do Inocente',
            subtitle: 'Otimismo . Leveza . Esperança',
            description: 'O inocente também é conhecido como o perfeccionista, no sentido de idealização: Idealiza a familia, o emprego, o relacionamento perfeito. Enxerga o mundo de forma positiva e decomplicada. Com otimismo, leveza e esperança, oferece soluções simples, honestas e confiáveis, sempre acreditando que a vida pode ser um lugar melhor. Produtos do inocente após o seu uso costumam propor essa desconexão com a realidade, uma aproximação com paraíso.',
            brands: ['Coca-Cola', 'McDonalds', 'Corona'],
            traits: ['leveza', 'otimismo', 'simplicidade'],
            strengths: ['facilita entendimento', 'cria sensação de confiança', 'aproxima a marca de um ideal positivo'],
            excesses: ['parecer ingênuo', 'evitar conflitos importantes', 'simplificar problemas complexos demais'],
            expression: 'Na marca, aparece em mensagens claras, estética leve, promessa de bem-estar e comunicação positiva.'
        },
        bobo: {
            name: 'Arquétipo do Bobo-da-Corte',
            subtitle: 'Humor - Irreverência - Divertimento',
            description: 'O arquétipo do Bobo da Corte vive o momento com alegria, humor e irreverência. Ele mostra que as regras podem ser quebradas de forma leve e descontraída, sendo a "alma da festa" que contagia todos com espontaneidade e diversão. É aquele que de bom humor faz piada até do sério, tirando o peso de situações complicadas e fazendo que seus encontros gerem entretenimento.',
            brands: ["M & M's", 'Burguer King', 'Skol'],
            traits: ['humor', 'leveza', 'espontaneidade'],
            strengths: ['gera proximidade', 'aumenta lembrança', 'tira peso de categorias muito sérias'],
            excesses: ['perder credibilidade', 'virar piada sem estratégia', 'dificultar temas que exigem seriedade'],
            expression: 'Na marca, aparece em tom divertido, quebras de expectativa, interações leves e presença social memorável.'
        },
        amante: {
            name: 'Arquétipo do Amante',
            subtitle: 'Intimidade - Paixão - Beleza',
            description: 'Focado em criar relacionamentos profundos, o amante, também é conhecido como arquétipo do amigo, que busca se conectar com outras pessoas através da intimidade. Possuem uma espécie de magnetismo e tem facilidade de atrair e envolver amigos. Mas não só pessoas, é sobre viver com intensidade emocional, buscando conexão profunda com o que amam, seja com lugares, cidades, simbolos. Essa paixão vibrante sao reflexos do seu profundo senso de pertencimento e construção de identidade. Possuem uma busca incessante pela plenitude dos sentindos e verdadeira essência da felicidade',
            brands: ["Victoria Secret's", 'Häagenn-Dazs', 'Lindt'],
            traits: ['intimidade', 'magnetismo', 'beleza'],
            strengths: ['cria desejo', 'gera conexão emocional', 'fortalece identidade e pertencimento'],
            excesses: ['ficar superficialmente estético', 'exagerar em intensidade', 'prometer conexão sem substância'],
            expression: 'Na marca, aparece em sensorialidade, linguagem afetiva, códigos de desejo e experiências que valorizam vínculo.'
        },
        comum: {
            name: 'Arquétipo do Cara Comum',
            subtitle: 'Pertencimento . Simplicidade . Realismo',
            description: 'O Cara Comum, também chamado de Habitante, é acessível e pé no chão. Ele busca a conexão real através da igualdade, humildade e do senso de comunidade, tratando todo mundo de igual pra igual e valorizando o cotidiano sem ostentação. Seu desejo central é pertencer  e ser "um de nós" . Criando espaços onde as pessoas se sintam em casa, do jeito que são, sem frescura nem performance. A vida como ela é.',
            brands: ['Brahma'],
            traits: ['simplicidade', 'comunidade', 'realismo'],
            strengths: ['gera identificação', 'reduz distância', 'torna a marca cotidiana e acessível'],
            excesses: ['parecer genérico', 'perder aspiração', 'confundir simplicidade com falta de personalidade'],
            expression: 'Na marca, aparece em linguagem direta, cenas do cotidiano, acessibilidade e tom próximo.'
        }
    };

    const fallbackMeta = archetype => ({
        name: archetype.name,
        subtitle: archetype.keyword,
        description: archetype.description,
        brands: String(archetype.brands || '').split(',').map(brand => brand.trim()).filter(Boolean),
        traits: [archetype.keyword],
        strengths: ['ajuda a orientar percepção', 'cria consistência simbólica', 'fortalece posicionamento'],
        excesses: ['perder coerência entre discurso e prática', 'ficar preso a um único código', 'não traduzir a essência em ações'],
        expression: 'Na marca, aparece como um conjunto de sinais verbais, visuais e comportamentais que orientam como o público interpreta a sua presença.'
    });

    const getMeta = archetype => ({
        ...archetype,
        ...(resultMeta[archetype.id] || fallbackMeta(archetype))
    });

    const questionFlow = sourceData.flatMap(archetype =>
        archetype.questions.map((question, questionIndex) => ({
            archetypeId: archetype.id,
            questionIndex,
            question
        }))
    );

    const state = {
        active: false,
        step: 'intro',
        currentQuestion: 0,
        answers: Array(questionFlow.length).fill(null),
        scores: {}
    };

    let audioCtx = null;
    let soundEnabled = true;

    const initAudio = () => {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
    };

    const playSound = (type) => {
        if (!soundEnabled || !audioCtx || window.isSiteMuted || localStorage.getItem('siteMuted') === 'true') return;

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);

        const now = audioCtx.currentTime;
        const tones = {
            select: [620, 920, 0.16],
            next: [380, 540, 0.2],
            result: [280, 720, 0.6]
        };
        const [from, to, duration] = tones[type] || tones.select;

        osc.type = type === 'result' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(from, now);
        osc.frequency.exponentialRampToValueAtTime(to, now + duration);
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.01, now + duration + 0.1);
        osc.start(now);
        osc.stop(now + duration + 0.12);
    };

    modal.innerHTML = `
        <div class="absolute inset-0 pointer-events-none overflow-hidden">
            <div class="absolute top-[-16%] left-[-10%] w-[44rem] h-[44rem] rounded-full bg-brand-primary/20 blur-[130px]"></div>
            <div class="absolute bottom-[-18%] right-[-12%] w-[40rem] h-[40rem] rounded-full bg-brand-accent/10 blur-[130px]"></div>
            <div class="absolute inset-0 noise-overlay opacity-[0.03]"></div>
        </div>

        <div class="relative z-10 min-h-screen w-full px-4 py-5 md:px-8 md:py-8 flex flex-col">
            <header class="w-full max-w-6xl mx-auto flex items-center justify-between gap-4">
                <button id="close-test-btn" class="cursor-hover w-11 h-11 rounded-full border border-white/10 bg-white/5 text-white/60 hover:text-white hover:border-brand-primary/60 transition-colors flex items-center justify-center" aria-label="Fechar teste">
                    <span class="text-2xl leading-none">&times;</span>
                </button>
                <div class="hidden md:flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-brand-neutral/70">
                    <span class="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
                    Atlantis Archetype Oracle
                </div>
                <button id="toggle-sound-btn" class="cursor-hover w-11 h-11 rounded-full border border-white/10 bg-white/5 text-brand-primary hover:border-brand-primary/60 transition-colors flex items-center justify-center" aria-label="Alternar som">
                    <span id="sound-icon-on" class="text-lg">♪</span>
                    <span id="sound-icon-off" class="hidden text-xs uppercase font-bold">off</span>
                </button>
            </header>

            <main class="w-full max-w-6xl mx-auto flex-1 flex items-center justify-center py-8 md:py-12">
                <section id="intro-view" class="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div class="lg:col-span-7">
                        <span class="inline-flex items-center gap-2 border border-brand-primary/40 bg-brand-base/50 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 text-[10px] md:text-xs font-semibold uppercase tracking-widest text-brand-neutral">
                            Diagnóstico simbólico de marca
                        </span>
                        <h2 class="font-heading text-5xl md:text-7xl lg:text-[7.5rem] leading-[0.95] text-white tracking-tight">
                            DESCUBRA O<br><span class="text-brand-accent">ARQUÉTIPO</span><br>DA SUA MARCA.
                        </h2>
                        <p class="mt-6 max-w-2xl text-base md:text-xl text-brand-neutral/80 font-light leading-relaxed">
                            Uma leitura estratégica para entender o perfil simbólico da sua marca, ganhar clareza de posicionamento e identificar caminhos de comunicação mais coerentes.
                        </p>
                    </div>
                    <div class="lg:col-span-5">
                        <div class="glass-panel rounded-2xl border border-brand-primary/20 p-6 md:p-8">
                            <div class="grid grid-cols-3 gap-3 mb-8">
                                <div class="aspect-square rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl">🪄</div>
                                <div class="aspect-square rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl">👑</div>
                                <div class="aspect-square rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl">🧭</div>
                            </div>
                            <ul class="space-y-4 text-sm text-brand-neutral/80 font-light leading-relaxed mb-8">
                                <li class="flex gap-3"><span class="text-brand-primary">01</span><span>Responda afirmações sobre comportamento, promessa e comunicação da marca.</span></li>
                                <li class="flex gap-3"><span class="text-brand-primary">02</span><span>Receba arquétipo primário, secundário e leitura estratégica.</span></li>
                                <li class="flex gap-3"><span class="text-brand-primary">03</span><span>Use o resultado como ponto de partida para aprofundar posicionamento com a NOVA ERA.</span></li>
                            </ul>
                            <button id="start-test-btn" class="cursor-hover w-full h-14 rounded-full bg-brand-accent text-white hover:bg-white hover:text-brand-base transition-colors font-bold uppercase tracking-widest text-xs">
                                Começar teste
                            </button>
                        </div>
                    </div>
                </section>

                <section id="question-view" class="hidden w-full max-w-4xl mx-auto">
                    <div class="mb-8">
                        <div class="flex items-center justify-between gap-4 mb-4">
                            <span id="question-count" class="text-xs uppercase tracking-[0.24em] text-brand-primary font-bold">Pergunta 01 de 72</span>
                            <span id="completion-count" class="text-xs uppercase tracking-[0.24em] text-brand-neutral/50">0% concluído</span>
                        </div>
                        <div class="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                            <div id="test-progress-bar" class="h-full w-0 rounded-full bg-gradient-to-r from-brand-primary to-brand-accent transition-all duration-500 shadow-[0_0_18px_rgba(255,135,24,0.35)]"></div>
                        </div>
                    </div>

                    <div class="glass-panel rounded-2xl border border-white/10 p-5 md:p-10">
                        <div class="flex items-start justify-between gap-4 mb-8">
                            <div>
                                <span class="text-[10px] uppercase tracking-[0.24em] text-brand-neutral/50">Avalie a afirmação</span>
                                <h2 id="question-text" class="font-heading text-2xl md:text-4xl text-white mt-4 leading-tight">Carregando...</h2>
                            </div>
                            <div class="hidden md:flex w-14 h-14 rounded-full border border-brand-primary/30 bg-brand-primary/10 items-center justify-center text-brand-primary font-mono text-sm" id="question-orb">01</div>
                        </div>

                        <div id="options-container" class="grid grid-cols-1 gap-3"></div>

                        <div class="flex flex-col sm:flex-row justify-between gap-3 mt-8">
                            <button id="prev-question-btn" class="cursor-hover h-12 px-6 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-brand-primary/50 transition-colors uppercase tracking-widest text-xs font-bold">Anterior</button>
                            <button id="next-question-btn" class="cursor-hover h-12 px-8 rounded-full bg-brand-primary text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-brand-accent transition-colors uppercase tracking-widest text-xs font-bold" disabled>Próxima</button>
                        </div>
                    </div>
                </section>

                <section id="result-view" class="hidden w-full opacity-0 translate-y-8">
                    <div class="text-center mb-10">
                        <span class="text-xs uppercase tracking-[0.24em] text-brand-primary font-bold">Leitura simbólica da marca</span>
                        <h2 class="font-heading text-4xl md:text-7xl text-white mt-4">SEU RESULTADO</h2>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
                        <article class="lg:col-span-7 glass-panel rounded-2xl border border-brand-accent/30 p-6 md:p-8 relative overflow-hidden">
                            <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-accent to-transparent"></div>
                            <span class="text-[10px] uppercase tracking-[0.24em] text-brand-accent font-bold">Arquétipo primário</span>
                            <div class="flex items-start gap-5 mt-5">
                                <div id="primary-emoji" class="text-5xl md:text-6xl leading-none">🪄</div>
                                <div>
                                    <h3 id="primary-name" class="font-heading text-4xl md:text-6xl text-white leading-none">Arquétipo</h3>
                                    <p id="primary-subtitle" class="text-brand-primary uppercase tracking-widest text-xs font-bold mt-3">Subtítulo</p>
                                </div>
                            </div>
                            <p id="primary-description" class="text-brand-neutral/85 font-light leading-relaxed text-base md:text-lg mt-7"></p>
                            <div id="primary-brands" class="flex flex-wrap gap-2 mt-6"></div>
                        </article>

                        <aside class="lg:col-span-5 glass-panel rounded-2xl border border-brand-primary/20 p-6 md:p-8">
                            <span class="text-[10px] uppercase tracking-[0.24em] text-brand-primary font-bold">Arquétipo secundário</span>
                            <div class="flex items-center gap-4 mt-5">
                                <div id="secondary-emoji" class="text-4xl">👑</div>
                                <div>
                                    <h3 id="secondary-name" class="font-heading text-3xl text-white">Arquétipo</h3>
                                    <p id="secondary-subtitle" class="text-brand-neutral/60 text-xs uppercase tracking-widest mt-1">Subtítulo</p>
                                </div>
                            </div>
                            <p id="secondary-description" class="text-brand-neutral/80 font-light leading-relaxed mt-5"></p>
                            <div class="mt-6 rounded-xl bg-white/5 border border-white/10 p-4">
                                <span class="text-[10px] uppercase tracking-[0.2em] text-brand-neutral/50">Como complementa</span>
                                <p id="secondary-complement" class="text-sm text-white/80 leading-relaxed mt-2"></p>
                            </div>
                        </aside>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <article class="glass-panel rounded-xl border border-white/5 p-5">
                            <h4 class="font-heading text-2xl text-white mb-4">Traços</h4>
                            <div id="result-traits" class="flex flex-wrap gap-2"></div>
                        </article>
                        <article class="glass-panel rounded-xl border border-white/5 p-5">
                            <h4 class="font-heading text-2xl text-white mb-4">Forças</h4>
                            <ul id="result-strengths" class="space-y-2 text-sm text-brand-neutral/80 font-light leading-relaxed"></ul>
                        </article>
                        <article class="glass-panel rounded-xl border border-white/5 p-5">
                            <h4 class="font-heading text-2xl text-white mb-4">Possíveis excessos</h4>
                            <ul id="result-excesses" class="space-y-2 text-sm text-brand-neutral/80 font-light leading-relaxed"></ul>
                        </article>
                    </div>

                    <article class="glass-panel rounded-2xl border border-white/5 p-6 md:p-8 mb-8">
                        <h4 class="font-heading text-3xl text-white mb-4">Leitura estratégica</h4>
                        <p id="result-expression" class="text-brand-neutral/85 font-light leading-relaxed"></p>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6 text-sm">
                            <div class="rounded-xl bg-white/5 border border-white/10 p-4"><span class="block text-brand-primary uppercase tracking-widest text-[10px] mb-2">Posicionamento</span><span class="text-white/75">define o território simbólico a ocupar.</span></div>
                            <div class="rounded-xl bg-white/5 border border-white/10 p-4"><span class="block text-brand-primary uppercase tracking-widest text-[10px] mb-2">Comunicação</span><span class="text-white/75">orienta tom de voz, narrativa e mensagens.</span></div>
                            <div class="rounded-xl bg-white/5 border border-white/10 p-4"><span class="block text-brand-primary uppercase tracking-widest text-[10px] mb-2">Percepção</span><span class="text-white/75">ajuda a alinhar promessa, comportamento e imagem.</span></div>
                        </div>
                    </article>

                    <div class="glass-panel rounded-2xl border border-brand-accent/20 p-6 md:p-8">
                        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            <div class="lg:col-span-7">
                                <span class="text-[10px] uppercase tracking-[0.24em] text-brand-accent font-bold">Leitura inicial</span>
                                <h4 class="font-heading text-3xl md:text-4xl text-white mt-2">O teste revela um ponto de partida. A estratégia nasce do aprofundamento.</h4>
                                <p class="text-brand-neutral/75 font-light leading-relaxed mt-4 max-w-2xl">Este resultado mostra uma leitura simbólica inicial da sua marca. Em uma análise conduzida pela NOVA ERA, esse arquétipo é cruzado com mercado, concorrência, cultura interna, percepção do público e objetivos comerciais para virar direção estratégica aplicável.</p>
                            </div>
                            <div class="lg:col-span-5 rounded-2xl bg-white/5 border border-white/10 p-5">
                                <span class="text-[10px] uppercase tracking-[0.24em] text-brand-primary font-bold">Aprofundamento NOVA ERA</span>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                                    <div class="rounded-xl bg-brand-base/40 border border-white/10 p-4">
                                        <span class="block font-heading text-xl text-white">Posicionamento</span>
                                        <span class="block text-xs text-brand-neutral/65 leading-relaxed mt-2">definir território, diferenciação e promessa.</span>
                                    </div>
                                    <div class="rounded-xl bg-brand-base/40 border border-white/10 p-4">
                                        <span class="block font-heading text-xl text-white">Personalidade</span>
                                        <span class="block text-xs text-brand-neutral/65 leading-relaxed mt-2">traduzir essência em comportamento de marca.</span>
                                    </div>
                                    <div class="rounded-xl bg-brand-base/40 border border-white/10 p-4">
                                        <span class="block font-heading text-xl text-white">Clareza estratégica</span>
                                        <span class="block text-xs text-brand-neutral/65 leading-relaxed mt-2">organizar decisões, narrativa e prioridade.</span>
                                    </div>
                                    <div class="rounded-xl bg-brand-base/40 border border-white/10 p-4">
                                        <span class="block font-heading text-xl text-white">Aplicação prática</span>
                                        <span class="block text-xs text-brand-neutral/65 leading-relaxed mt-2">levar o arquétipo para comunicação e percepção.</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="mt-8 pt-6 border-t border-white/10 flex flex-col lg:flex-row gap-5 items-start lg:items-center justify-between">
                            <p class="text-sm text-brand-neutral/70 font-light leading-relaxed max-w-2xl">Se fizer sentido aprofundar, a conversa pode partir deste diagnóstico e avançar para uma leitura mais completa da sua marca, sem perder clareza, sofisticação e coerência.</p>
                            <div class="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                                <a id="deepen-archetype-cta" href="mailto:contato@novaera.studio?subject=Quero%20aprofundar%20meu%20arqu%C3%A9tipo" class="cursor-hover h-14 px-6 rounded-full bg-brand-accent text-white hover:bg-white hover:text-brand-base transition-colors uppercase tracking-widest text-xs font-bold flex items-center justify-center whitespace-nowrap">Quero aprofundar meu arquétipo</a>
                                <a href="mailto:contato@novaera.studio?subject=Receber%20an%C3%A1lise%20da%20minha%20marca" class="cursor-hover h-14 px-6 rounded-full border border-brand-primary/50 text-brand-primary hover:border-white hover:text-white transition-colors uppercase tracking-widest text-xs font-bold flex items-center justify-center whitespace-nowrap">Falar com a NOVA ERA</a>
                                <button id="restart-test-btn" class="cursor-hover h-14 px-6 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-white/40 transition-colors uppercase tracking-widest text-xs font-bold">Refazer teste</button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    `;

    const $ = selector => modal.querySelector(selector);
    const introView = $('#intro-view');
    const questionView = $('#question-view');
    const resultView = $('#result-view');
    const optionsContainer = $('#options-container');
    const questionText = $('#question-text');
    const questionCount = $('#question-count');
    const completionCount = $('#completion-count');
    const progressBar = $('#test-progress-bar');
    const nextButton = $('#next-question-btn');
    const prevButton = $('#prev-question-btn');
    const questionOrb = $('#question-orb');

    const answerOptions = [
        { value: 0, label: 'Não descreve', detail: 'Pouca relação com a marca hoje.' },
        { value: 1, label: 'Descreve pouco', detail: 'Aparece, mas não é dominante.' },
        { value: 2, label: 'Às vezes', detail: 'Depende do contexto ou canal.' },
        { value: 3, label: 'Descreve muito', detail: 'É recorrente na percepção da marca.' },
        { value: 4, label: 'É a essência', detail: 'Define fortemente como a marca se expressa.' }
    ];

    const resetScores = () => {
        state.scores = {};
        sourceData.forEach(archetype => {
            state.scores[archetype.id] = 0;
        });
    };

    const setView = view => {
        state.step = view;
        introView.classList.toggle('hidden', view !== 'intro');
        questionView.classList.toggle('hidden', view !== 'question');
        resultView.classList.toggle('hidden', view !== 'result');
    };

    const updateScoreForAnswer = (questionIndex, nextValue) => {
        const item = questionFlow[questionIndex];
        const previousValue = state.answers[questionIndex];
        if (previousValue !== null) state.scores[item.archetypeId] -= previousValue;
        state.answers[questionIndex] = nextValue;
        state.scores[item.archetypeId] += nextValue;
    };

    const renderOptions = () => {
        const selected = state.answers[state.currentQuestion];
        optionsContainer.innerHTML = '';

        answerOptions.forEach(option => {
            const isSelected = selected === option.value;
            const button = document.createElement('button');
            button.type = 'button';
            button.className = [
                'cursor-hover w-full rounded-xl border p-4 text-left transition-all duration-300 group',
                isSelected
                    ? 'border-brand-accent bg-brand-accent/15 shadow-[0_0_24px_rgba(255,135,24,0.18)]'
                    : 'border-white/10 bg-white/5 hover:border-brand-primary/60 hover:bg-white/10'
            ].join(' ');
            button.innerHTML = `
                <div class="flex items-center gap-4">
                    <span class="w-5 h-5 rounded-full border ${isSelected ? 'border-brand-accent bg-brand-accent' : 'border-white/30 group-hover:border-brand-primary'} shrink-0 transition-colors"></span>
                    <span class="flex-1">
                        <span class="block text-white font-bold uppercase tracking-widest text-xs">${option.label}</span>
                        <span class="block text-brand-neutral/60 text-sm font-light mt-1">${option.detail}</span>
                    </span>
                    <span class="text-brand-primary/60 font-mono text-xs">${option.value}</span>
                </div>
            `;
            button.addEventListener('click', () => {
                initAudio();
                updateScoreForAnswer(state.currentQuestion, option.value);
                playSound('select');
                renderQuestion();
            });
            optionsContainer.appendChild(button);
        });
    };

    const renderQuestion = () => {
        const item = questionFlow[state.currentQuestion];
        const currentNumber = state.currentQuestion + 1;
        const progress = state.answers.filter(answer => answer !== null).length / questionFlow.length;

        questionText.innerText = item.question;
        questionCount.innerText = `Pergunta ${String(currentNumber).padStart(2, '0')} de ${questionFlow.length}`;
        completionCount.innerText = `${Math.round(progress * 100)}% concluído`;
        progressBar.style.width = `${Math.max((currentNumber - 1) / questionFlow.length, progress) * 100}%`;
        questionOrb.innerText = String(currentNumber).padStart(2, '0');
        prevButton.disabled = state.currentQuestion === 0;
        nextButton.disabled = state.answers[state.currentQuestion] === null;
        nextButton.innerText = state.currentQuestion === questionFlow.length - 1 ? 'Ver resultado' : 'Próxima';

        renderOptions();

        if (window.gsap) {
            gsap.fromTo([questionText, optionsContainer], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
        }
    };

    const calculateResults = () => sourceData
        .map(archetype => ({ ...getMeta(archetype), score: state.scores[archetype.id] || 0 }))
        .sort((a, b) => b.score - a.score);

    const pill = text => `<span class="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/75 text-[10px] uppercase tracking-widest">${text}</span>`;
    const listItem = text => `<li class="flex gap-2"><span class="text-brand-primary">•</span><span>${text}</span></li>`;

    const renderResults = () => {
        const [primary, secondary] = calculateResults();
        const secondaryShare = Math.round((secondary.score / Math.max(primary.score, 1)) * 100);

        $('#primary-emoji').innerText = primary.emoji;
        $('#primary-name').innerText = primary.name;
        $('#primary-subtitle').innerText = primary.subtitle;
        $('#primary-description').innerText = primary.description;
        $('#primary-brands').innerHTML = primary.brands.map(pill).join('');

        $('#secondary-emoji').innerText = secondary.emoji;
        $('#secondary-name').innerText = secondary.name;
        $('#secondary-subtitle').innerText = secondary.subtitle;
        $('#secondary-description').innerText = secondary.description;
        $('#secondary-complement').innerText = `${secondary.name} atua como força complementar ao ${primary.name}, adicionando nuances de ${secondary.subtitle.toLowerCase()} à forma como a marca pode ser percebida. Neste resultado, ele aparece com ${secondaryShare}% da intensidade do arquétipo primário.`;

        $('#result-traits').innerHTML = primary.traits.map(pill).join('');
        $('#result-strengths').innerHTML = primary.strengths.map(listItem).join('');
        $('#result-excesses').innerHTML = primary.excesses.map(listItem).join('');
        $('#result-expression').innerText = primary.expression;

        const cta = $('#deepen-archetype-cta');
        cta.href = `mailto:contato@novaera.studio?subject=${encodeURIComponent('Quero aprofundar meu arquétipo')}&body=${encodeURIComponent(`Meu arquétipo primário foi ${primary.name} e o secundário foi ${secondary.name}. Quero aprofundar essa leitura com a NOVA ERA.`)}`;

        setView('result');
        progressBar.style.width = '100%';
        playSound('result');
        if (window.gsap) {
            gsap.fromTo(resultView, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' });
        } else {
            resultView.classList.remove('opacity-0', 'translate-y-8');
        }
    };

    const startQuestions = () => {
        initAudio();
        state.currentQuestion = 0;
        state.answers = Array(questionFlow.length).fill(null);
        resetScores();
        setView('question');
        renderQuestion();
        playSound('next');
    };

    const goNext = () => {
        if (state.answers[state.currentQuestion] === null) return;
        if (state.currentQuestion >= questionFlow.length - 1) {
            renderResults();
            return;
        }
        state.currentQuestion += 1;
        renderQuestion();
        playSound('next');
    };

    const goPrevious = () => {
        if (state.currentQuestion === 0) return;
        state.currentQuestion -= 1;
        renderQuestion();
        playSound('next');
    };

    const openTest = () => {
        state.active = true;
        setView('intro');
        modal.classList.remove('hidden');
        void modal.offsetWidth;
        modal.classList.remove('opacity-0', 'pointer-events-none');
        modal.classList.add('opacity-100');
        document.body.style.overflow = 'hidden';
        if (typeof lenis !== 'undefined') lenis.stop();
        if (window.gsap) gsap.fromTo(introView, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' });
    };

    const closeTest = () => {
        state.active = false;
        modal.classList.remove('opacity-100');
        modal.classList.add('opacity-0', 'pointer-events-none');
        setTimeout(() => {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
            if (typeof lenis !== 'undefined') lenis.start();
        }, 500);
    };

    $('#start-test-btn').addEventListener('click', startQuestions);
    $('#next-question-btn').addEventListener('click', goNext);
    $('#prev-question-btn').addEventListener('click', goPrevious);
    $('#restart-test-btn').addEventListener('click', startQuestions);
    $('#close-test-btn').addEventListener('click', closeTest);
    $('#toggle-sound-btn').addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        $('#sound-icon-on').classList.toggle('hidden', !soundEnabled);
        $('#sound-icon-off').classList.toggle('hidden', soundEnabled);
        if (soundEnabled) {
            initAudio();
            playSound('select');
        }
    });

    document.addEventListener('click', event => {
        const trigger = event.target.closest('#archetype-cta-btn, a[href="#archetype-test-modal"], button, a');
        if (!trigger) return;
        const triggerText = (trigger.innerText || '').toLowerCase();
        const isLegacyTrigger = triggerText.includes('faça seu teste de arquétipo') || triggerText.includes('faca seu teste de arquetipo');
        if (!trigger.matches('#archetype-cta-btn, a[href="#archetype-test-modal"]') && !isLegacyTrigger) return;
        event.preventDefault();
        openTest();
    });

    document.addEventListener('keydown', event => {
        if (!state.active) return;
        if (event.key === 'Escape') closeTest();
        if (state.step !== 'question') return;
        if (event.key === 'ArrowLeft') goPrevious();
        if (event.key === 'ArrowRight' || event.key === 'Enter') goNext();
    });

    resetScores();
    window.openArchetypeTest = openTest;
});
