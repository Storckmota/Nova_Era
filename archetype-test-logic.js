// Archetype Test Gamified Logic
// Requires: archetypeTestData from archetype-test-data.js
// Assumes TailwindCSS and GSAP are available in the scope

document.addEventListener('DOMContentLoaded', () => {
    // Basic state
    let testActive = false;
    let scores = {}; // { id: score }
    let currentSlide = 0; // 0 to 11
    let currentQuestion = 0; // 0 to 5
    
    // Audio Context for synthetic sounds (Lazy loaded to bypass autoplay blocks)
    let audioCtx = null;
    let soundEnabled = true;

    // Check if global sound is muted
    const initAudio = () => {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    };

    const playSound = (type) => {
        if (!soundEnabled || !audioCtx) return;
        
        if(window.isSiteMuted || localStorage.getItem('siteMuted') === 'true') return;
        
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        const now = audioCtx.currentTime;
        
        if (type === 'select') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(800, now);
            osc.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
            gainNode.gain.setValueAtTime(0, now);
            gainNode.gain.linearRampToValueAtTime(0.3, now + 0.02);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
            osc.start(now);
            osc.stop(now + 0.2);
        } else if (type === 'slide') {
            const osc2 = audioCtx.createOscillator();
            osc2.connect(gainNode);
            osc.type = 'triangle';
            osc2.type = 'sine';
            osc.frequency.setValueAtTime(440, now);
            osc2.frequency.setValueAtTime(554.37, now); // C#
            
            gainNode.gain.setValueAtTime(0, now);
            gainNode.gain.linearRampToValueAtTime(0.4, now + 0.1);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 1.5);
            
            osc.start(now);
            osc2.start(now);
            osc.stop(now + 1.5);
            osc2.stop(now + 1.5);
        } else if (type === 'win') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(300, now);
            osc.frequency.linearRampToValueAtTime(600, now + 0.5);
            osc.frequency.linearRampToValueAtTime(800, now + 1);
            
            gainNode.gain.setValueAtTime(0, now);
            gainNode.gain.linearRampToValueAtTime(0.5, now + 1);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 3);
            
            osc.start(now);
            osc.stop(now + 3);
        }
    };

    const modal = document.getElementById('archetype-test-modal');
    if(!modal) return;
    
    modal.innerHTML = `
        <div class="w-full max-w-3xl mx-auto p-4 md:p-8 flex flex-col min-h-screen relative z-10">
            <!-- Header elements -->
            <div class="flex items-center justify-between mb-8 pt-4">
                <button id="close-test-btn" class="text-white/50 hover:text-white transition-colors p-2" aria-label="Fechar teste">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
                <div class="text-center font-heading text-brand-accent text-sm md:text-base tracking-widest uppercase">
                    Lâmina <span id="current-slide-display">1</span> de 12
                </div>
                <button id="toggle-sound-btn" class="text-brand-accent hover:text-brand-accent/80 transition-colors p-2" aria-label="Alternar som">
                    <svg id="sound-icon-on" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5 10v4a2 2 0 002 2h2l5 5V3l-5 5H7a2 2 0 00-2 2z"></path></svg>
                    <svg id="sound-icon-off" class="w-6 h-6 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z m5.586-1.586l3.828-3.828m0 0l3.828-3.828m-3.828 3.828l-3.828-3.828m3.828 3.828l3.828 3.828"></path></svg>
                </button>
            </div>
            
            <!-- Progress Bar -->
            <div class="w-full h-1 bg-white/10 rounded-full mb-12 overflow-hidden">
                <div id="test-progress-bar" class="h-full bg-brand-accent w-0 transition-all duration-300 shadow-[0_0_10px_rgba(255,135,24,0.8)]"></div>
            </div>
            
            <!-- Main Content Area -->
            <div id="test-content-area" class="flex-1 flex flex-col justify-center min-h-[50vh]">
                <!-- Question View -->
                <div id="question-view" class="flex flex-col items-center justify-center w-full max-w-2xl mx-auto">
                    <h2 id="question-text" class="font-heading text-2xl md:text-3xl lg:text-4xl text-white text-center mb-12 leading-snug min-h-[8rem]">
                        Carregando...
                    </h2>
                    
                    <div class="w-full flex flex-col gap-3" id="options-container"></div>
                </div>
                
                <!-- Slide Transition View -->
                <div id="slide-transition-view" class="hidden flex-col items-center justify-center w-full">
                    <div class="w-24 h-24 rounded-full bg-brand-accent/20 flex items-center justify-center mb-6 animate-pulse">
                        <svg class="w-10 h-10 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <h2 class="font-heading text-3xl md:text-5xl text-brand-accent drop-shadow-[0_0_15px_rgba(255,135,24,0.5)] mb-4 text-center tracking-widest">LÂMINA CONCLUÍDA</h2>
                    <p class="text-brand-neutral/80 text-lg text-center font-light">Mergulhando mais fundo...</p>
                </div>
                
                <!-- Result View -->
                <div id="result-view" class="hidden flex-col items-center justify-start w-full opacity-0 translate-y-8">
                    <h2 class="font-heading text-xl md:text-2xl text-brand-primary mb-2 text-center tracking-widest">A ESSÊNCIA DA SUA MARCA É</h2>
                    <h1 id="top1-name" class="font-heading text-6xl md:text-8xl lg:text-[7rem] text-white drop-shadow-[0_0_20px_rgba(255,135,24,0.3)] mb-4 text-center" style="line-height: 1;">O HERÓI</h1>
                    <div class="text-6xl mb-6 animate-bounce" id="top1-emoji">🦸</div>
                    
                    <div class="glass-panel p-6 md:p-8 rounded-2xl w-full mb-8 border border-brand-accent/20 relative overflow-hidden">
                        <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-accent to-transparent"></div>
                        <p id="top1-desc" class="text-lg md:text-xl text-white/90 leading-relaxed mb-4 text-center font-light">
                            Descrição aqui.
                        </p>
                        <div class="flex justify-center gap-2 flex-wrap">
                            <span class="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-white uppercase tracking-widest font-bold font-mono" id="top1-keyword">PALAVRA</span>
                            <span class="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-white tracking-widest font-body" id="top1-brands">Marcas</span>
                        </div>
                    </div>
                    
                    <!-- Secondary Archetypes -->
                    <h3 class="font-heading text-lg text-brand-neutral/60 mb-6 uppercase tracking-widest text-center">Forças Auxiliares</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-12">
                        <div class="glass-panel p-6 rounded-xl border border-white/5 flex items-start gap-4 hover:border-brand-primary/30 transition-colors">
                            <div class="text-3xl" id="top2-emoji">🔮</div>
                            <div>
                                <h4 class="font-heading text-xl text-white mb-1 tracking-widest" id="top2-name">O Sábio</h4>
                                <p class="text-sm text-brand-neutral/80 leading-relaxed font-light" id="top2-desc">Descrição secundária</p>
                            </div>
                        </div>
                        <div class="glass-panel p-6 rounded-xl border border-white/5 flex items-start gap-4 hover:border-brand-primary/30 transition-colors">
                            <div class="text-3xl" id="top3-emoji">🎨</div>
                            <div>
                                <h4 class="font-heading text-xl text-white mb-1 tracking-widest" id="top3-name">O Criador</h4>
                                <p class="text-sm text-brand-neutral/80 leading-relaxed font-light" id="top3-desc">Descrição terciária</p>
                            </div>
                        </div>
                    </div>
                    
                    <p class="text-white/80 text-sm mt-8 max-w-lg text-center font-light leading-relaxed">
                        Saber o seu arquétipo é apenas o primeiro passo. <strong class="text-brand-primary font-medium">Pronto para transformar essa essência em uma marca poderosa?</strong>
                    </p>
                    <div class="flex flex-col sm:flex-row justify-center gap-4 w-full px-4 mt-6">
                        <a href="mailto:contato@novaera.studio" class="inline-flex items-center justify-center gap-2 bg-brand-primary border border-brand-primary text-white hover:bg-white hover:text-brand-base hover:border-white transition-colors h-14 px-8 rounded-md font-bold uppercase tracking-widest shrink-0 w-full sm:w-auto">
                            Fale Conosco
                        </a>
                        <button id="share-result-btn" class="inline-flex items-center justify-center gap-2 bg-brand-base hover:bg-brand-deep text-brand-primary border border-brand-primary/40 hover:border-brand-primary transition-colors h-14 px-8 rounded-md font-bold uppercase tracking-widest shrink-0 w-full sm:w-auto">
                            Compartilhar Top 3
                        </button>
                        <button id="finish-test-btn" class="inline-flex items-center justify-center gap-2 bg-transparent text-white/50 hover:text-white transition-colors h-14 px-6 rounded-md font-bold uppercase tracking-widest shrink-0 w-full sm:w-auto">
                            Fechar
                        </button>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Background decorative elements for modal -->
        <div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-accent/10 rounded-full blur-[120px] pointer-events-none"></div>
    `;

    const optionsContainer = document.getElementById('options-container');
    const questionText = document.getElementById('question-text');
    const questionView = document.getElementById('question-view');
    const slideTransitionView = document.getElementById('slide-transition-view');
    const resultView = document.getElementById('result-view');
    const progressBar = document.getElementById('test-progress-bar');
    const slideDisplay = document.getElementById('current-slide-display');

    document.getElementById('toggle-sound-btn').addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        document.getElementById('sound-icon-on').classList.toggle('hidden', !soundEnabled);
        document.getElementById('sound-icon-off').classList.toggle('hidden', soundEnabled);
        if(soundEnabled) {
            initAudio();
            playSound('select');
        }
    });

    const resetScores = () => {
        archetypeTestData.forEach(arch => {
            scores[arch.id] = 0;
        });
    };

    const likertOptions = [
        { value: 0, text: "Não nos descreve", hue: "text-white/40" },
        { value: 1, text: "Descreve um pouco", hue: "text-white/60" },
        { value: 2, text: "Neutro / Às vezes", hue: "text-white/80" },
        { value: 3, text: "Descreve muito", hue: "text-brand-primary" },
        { value: 4, text: "É a nossa essência", hue: "text-brand-accent font-bold shadow-[0_0_10px_rgba(255,135,24,0.3)]" }
    ];

    const totalQuestions = archetypeTestData.length * 6;

    const renderQuestion = () => {
        const arch = archetypeTestData[currentSlide];
        questionText.innerText = arch.questions[currentQuestion];
        
        slideDisplay.innerText = currentSlide + 1;
        
        const currentTotalIndex = (currentSlide * 6) + currentQuestion;
        progressBar.style.width = `${(currentTotalIndex / totalQuestions) * 100}%`;

        optionsContainer.innerHTML = '';
        
        likertOptions.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = `w-full p-4 md:p-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-brand-primary/50 transition-all duration-300 text-left md:text-center text-lg ${opt.hue} flex items-center md:justify-center group font-light`;
            
            btn.innerHTML = `
                <div class="w-4 h-4 rounded-full border border-current mr-4 md:hidden group-hover:bg-current transition-colors"></div>
                <span>${opt.text}</span>
            `;
            
            btn.addEventListener('click', () => handleAnswer(opt.value));
            optionsContainer.appendChild(btn);
        });

        gsap.fromTo([questionText, ...optionsContainer.children], 
            { opacity: 0, y: 20 }, 
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" }
        );
    };

    const handleAnswer = (value) => {
        initAudio();
        playSound('select');
        
        const arch = archetypeTestData[currentSlide];
        scores[arch.id] += value;

        currentQuestion++;
        
        if (currentQuestion >= 6) {
            currentQuestion = 0;
            currentSlide++;
            
            if (currentSlide >= archetypeTestData.length) {
                showResults();
            } else {
                showSlideTransition();
            }
        } else {
            gsap.to(questionView, { opacity: 0, scale: 0.98, duration: 0.2, onComplete: () => {
                renderQuestion();
                gsap.set(questionView, { opacity: 1, scale: 1 });
            }});
        }
    };

    const showSlideTransition = () => {
        playSound('slide');
        questionView.style.display = 'none';
        slideTransitionView.style.display = 'flex';
        
        gsap.fromTo(slideTransitionView, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.5)" });
        
        setTimeout(() => {
            gsap.to(slideTransitionView, { opacity: 0, y: -20, duration: 0.4, onComplete: () => {
                slideTransitionView.style.display = 'none';
                questionView.style.display = 'flex';
                renderQuestion();
            }});
        }, 1500);
    };

    const getTopArchetypes = () => {
        const scored = archetypeTestData.map(arch => ({
            ...arch,
            score: scores[arch.id]
        }));
        scored.sort((a, b) => b.score - a.score);
        return scored.slice(0, 3);
    };

    const showResults = () => {
        progressBar.style.width = '100%';
        playSound('win');
        
        const top3 = getTopArchetypes();
        
        document.getElementById('top1-name').innerText = top3[0].name.toUpperCase();
        document.getElementById('top1-emoji').innerText = top3[0].emoji;
        document.getElementById('top1-desc').innerText = top3[0].description;
        document.getElementById('top1-keyword').innerText = top3[0].keyword.toUpperCase();
        document.getElementById('top1-brands').innerText = top3[0].brands;
        
        document.getElementById('top2-name').innerText = top3[1].name;
        document.getElementById('top2-emoji').innerText = top3[1].emoji;
        document.getElementById('top2-desc').innerText = top3[1].description;
        
        document.getElementById('top3-name').innerText = top3[2].name;
        document.getElementById('top3-emoji').innerText = top3[2].emoji;
        document.getElementById('top3-desc').innerText = top3[2].description;

        questionView.style.display = 'none';
        slideTransitionView.style.display = 'none';
        resultView.style.display = 'flex';
        document.querySelector('#archetype-test-modal .flex').style.display = 'none'; // hide header
        
        gsap.to(resultView, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.2 });
    };

    const openTest = () => {
        initAudio();
        testActive = true;
        currentSlide = 0;
        currentQuestion = 0;
        resetScores();
        
        questionView.style.display = 'flex';
        resultView.style.display = 'none';
        slideTransitionView.style.display = 'none';
        document.querySelector('#archetype-test-modal .flex').style.display = 'flex';
        gsap.set(resultView, { opacity: 0, y: 32 });
        
        renderQuestion();
        
        modal.classList.remove('hidden');
        void modal.offsetWidth;
        modal.classList.remove('opacity-0');
        modal.classList.add('opacity-100');
        modal.classList.remove('pointer-events-none');
        document.body.style.overflow = 'hidden';
        
        // Disable Lenis if global
        if(typeof lenis !== 'undefined') lenis.stop();
    };

    const closeTest = () => {
        testActive = false;
        modal.classList.remove('opacity-100');
        modal.classList.add('opacity-0');
        modal.classList.add('pointer-events-none');
        
        setTimeout(() => {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
            if(typeof lenis !== 'undefined') lenis.start();
        }, 700);
    };

    document.getElementById('close-test-btn').addEventListener('click', closeTest);
    document.getElementById('finish-test-btn').addEventListener('click', closeTest);
    document.getElementById('share-result-btn').addEventListener('click', () => {
        const top1 = document.getElementById('top1-name').innerText;
        const text = `Descobri que a essência da minha marca é ${top1}! Faça o teste no Atlantis Archetype Oracle da Nova Era Branding.`;
        
        if (navigator.share) {
            navigator.share({ title: 'Meu Arquétipo de Marca', text: text, url: window.location.href }).catch(err => console.log('Share failed:', err));
        } else {
            navigator.clipboard.writeText(text);
            const btn = document.getElementById('share-result-btn');
            const originalText = btn.innerText;
            btn.innerText = "COPIADO!";
            setTimeout(() => { btn.innerText = originalText; }, 2000);
        }
    });

    document.querySelectorAll('button, a').forEach(el => {
        const txt = el.innerText.toLowerCase();
        if (txt.includes('iniciar teste') || 
            txt.includes('iniciar mergulho') || 
            txt.includes('descobrir') || 
            txt.includes('descubra') || 
            txt.includes('iniciar jornada') ||
            txt.includes('faça seu teste')) {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                openTest();
            });
        }
    });
    
    window.openArchetypeTest = openTest;
});
