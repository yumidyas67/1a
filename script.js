// ==========================================================================
// 1. GESTÃO E RENDERIZAÇÃO DE DADOS DINÂMICOS
// ==========================================================================

// Dados de Serviços (Grid)
const servicosDados = [
    { titulo: "Desenvolvimento Web", descricao: "Criação de sites modernos, responsivos e totalmente otimizados para motores de busca." },
    { titulo: "Design de Interface", descricao: "Prototipagem e desenho de layouts intuitivos focados na melhor experiência de usuário." },
    { titulo: "Acessibilidade Digital", descricao: "Adaptação e auditoria de sistemas web para conformidade estrita com normas WCAG e eMAG." }
];

// Dados dos Slides (Carrossel)
const carrosselDados = [
    { texto: '"O PortalAzul transformou completamente a nossa presença digital de forma inclusiva."', autor: "- Empresa Alfa" },
    { texto: '"Código limpo, estruturado e com total suporte a tecnologias assistivas."', autor: "- Desenvolvedores Associados" },
    { texto: '"O design responsivo funciona perfeitamente em qualquer tamanho de tela."', autor: "- Mariana Silva" }
];

// Dados do FAQ (Acordeão)
const faqDados = [
    { pergunta: "Como funciona o modo de alto contraste?", resposta: "Ao acionar o botão, as variáveis CSS de cor são redefinidas para garantir o fundo preto com elementos em texto branco ou amarelo, facilitando a leitura." },
    { pergunta: "O site possui suporte a leitores de tela?", resposta: "Sim. Toda a estrutura utiliza tags semânticas do HTML5 e atributos ARIA para garantir que leitores de tela identifiquem os componentes corretamente." }
];

// Funções de Inicialização de Conteúdo
function renderizarConteudo() {
    // Inserindo Serviços
    const grid = document.getElementById('services-grid');
    grid.innerHTML = servicosDados.map(servico => `
        <article class="card">
            <h3>${servico.titulo}</h3>
            <p>${servico.descricao}</p>
        </article>
    `).join('');

    // Inserindo Carrossel
    const track = document.getElementById('carousel-track');
    track.innerHTML = carrosselDados.map(slide => `
        <li class="carousel-slide">
            <p>${slide.texto}</p>
            <small>${slide.autor}</small>
        </li>
    `).join('');

    // Inserindo Acordeão
    const accordion = document.getElementById('faq-accordion');
    accordion.innerHTML = faqDados.map((item, index) => `
        <div class="accordion-item">
            <button class="accordion-header" aria-expanded="false" aria-controls="panel-${index}">
                <span>${item.pergunta}</span>
                <span class="icon" aria-hidden="true">+</span>
            </button>
            <div id="panel-${index}" class="accordion-panel" role="region">
                <div><p>${item.resposta}</p></div>
            </div>
        </div>
    `).join('');
}

// ==========================================================================
// 2. ACESSIBILIDADE: CONTROLE DE CONTRASTE E FONTE
// ==========================================================================
function inicializarAcessibilidade() {
    const btnContrast = document.getElementById('btn-contrast');
    const btnIncrease = document.getElementById('btn-font-increase');
    const btnDecrease = document.getElementById('btn-font-decrease');
    let baseFontSize = 16;

    // Alternador de Alto Contraste
    btnContrast.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
        const isContrast = document.body.classList.contains('high-contrast');
        btnContrast.setAttribute('aria-label', isContrast ? "Desativar Alto Contraste" : "Ativar Alto Contraste");
    });

    // Controle do Tamanho da Fonte
    btnIncrease.addEventListener('click', () => {
        if(baseFontSize < 24) {
            baseFontSize += 2;
            document.documentElement.style.fontSize = `${baseFontSize}px`;
        }
    });

    btnDecrease.addEventListener('click', () => {
        if(baseFontSize > 12) {
            baseFontSize -= 2;
            document.documentElement.style.fontSize = `${baseFontSize}px`;
        }
    });
}

// ==========================================================================
// 3. COMPONENTE: CARROSSEL FUNCIONAL
// ==========================================================================
function inicializarCarrossel() {
    const track = document.getElementById('carousel-track');
    const btnNext = document.getElementById('car-next');
    const btnPrev = document.getElementById('car-prev');
    let currentIndex = 0;

    function moverParaSlide(index) {
        const slides = document.querySelectorAll('.carousel-slide');
        if (index >= slides.length) currentIndex = 0;
        else if (index < 0) currentIndex = slides.length - 1;
        else currentIndex = index;
        
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    btnNext.addEventListener('click', () => moverParaSlide(currentIndex + 1));
    btnPrev.addEventListener('click', () => moverParaSlide(currentIndex - 1));
}

// ==========================================================================
// 4. COMPONENTE: ACORDEÃO (EXPANDABLES)
// ==========================================================================
function inicializarAcordeon() {
    const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
        header.addEventListener('click', () => {
            const panel = header.nextElementSibling;
            const isExpanded = header.getAttribute('aria-expanded') === 'true';
            
            // Fecha todos os painéis abertos (Opcional - comportamento padrão de sanfona)
            headers.forEach(h => {
                h.setAttribute('aria-expanded', 'false');
                h.nextElementSibling.style.maxHeight = null;
                h.querySelector('.icon').textContent = '+';
            });

            // Alterna o estado atual
            if (!isExpanded) {
                header.setAttribute('aria-expanded', 'true');
                panel.style.maxHeight = panel.scrollHeight + "px";
                header.querySelector('.icon').textContent = '−';
            }
        });
    });
}

// ==========================================================================
// 5. ANIMAÇÃO: SCROLL REVEAL (INTERSECTION OBSERVER)
// ==========================================================================
function inicializarScrollReveal() {
    const elementos = document.querySelectorAll('.scroll-reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Executa a animação apenas uma vez
            }
        });
    }, {
        threshold: 0.15 // Dispara quando 15% do elemento estiver visível
    });

    elementos.forEach(el => observer.observe(el));
}

// ==========================================================================
// EXECUÇÃO NO CARREGAMENTO DA PÁGINA
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    renderizarConteudo();
    inicializarAcessibilidade();
    inicializarCarrossel();
    inicializarAcordeon();
    inicializarScrollReveal();
});