/* ========================================
   QUEBRE O SILÊNCIO - JavaScript
   Site sobre Violência Contra a Mulher
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    // ========================================
    // MENU MOBILE (HAMBÚRGUER)
    // ========================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Previne scroll quando menu está aberto
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // Fecha menu ao clicar em um link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Fecha menu ao clicar fora
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // ========================================
    // NAVBAR SCROLL EFFECT
    // ========================================
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 4px 20px rgba(124, 58, 237, 0.15)';
            } else {
                navbar.style.boxShadow = '';
            }
        });
    }
    
    // ========================================
    // SMOOTH SCROLL PARA LINKS INTERNOS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ========================================
    // ANIMAÇÃO DE ELEMENTOS AO SCROLL
    // ========================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observa cards e elementos para animar
    const animateElements = document.querySelectorAll(
        '.stat-card, .feature-card, .reason-card, .cycle-phase, ' +
        '.violence-card, .emergency-card, .servico-card, .law-item, ' +
        '.denuncia-step, .awareness-item'
    );
    
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.animationDelay = `${index * 0.05}s`;
        observer.observe(el);
    });
    
    // ========================================
    // ANIMAÇÃO DOS GRÁFICOS
    // ========================================
    const chartObserverOptions = {
        root: null,
        rootMargin: '-50px',
        threshold: 0.3
    };
    
    const chartObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Anima as barras do gráfico
                const barFills = entry.target.querySelectorAll('.bar-fill');
                barFills.forEach((bar, index) => {
                    setTimeout(() => {
                        bar.style.width = bar.getAttribute('style').match(/--bar-width:\s*([\d.]+)%/)[1] + '%';
                    }, index * 150);
                });
                
                // Anima o gráfico de rosca
                const doughnutSegment = entry.target.querySelector('.doughnut-segment');
                if (doughnutSegment) {
                    setTimeout(() => {
                        doughnutSegment.classList.add('animate');
                    }, 300);
                }
                
                chartObserver.unobserve(entry.target);
            }
        });
    }, chartObserverOptions);
    
    // Observa os wrappers dos gráficos
    const chartWrappers = document.querySelectorAll('.chart-wrapper');
    chartWrappers.forEach(wrapper => chartObserver.observe(wrapper));
    
    // ========================================
    // CONFIRMAÇÃO DE LIGAÇÃO
    // ========================================
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    
    phoneLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const phoneNumber = this.getAttribute('href').replace('tel:', '');
            const confirmMessage = `Deseja ligar para ${phoneNumber}?`;
            
            // Em dispositivos móveis, permite a ação direta
            // Em desktop, mostra confirmação
            if (!/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
                if (!confirm(confirmMessage)) {
                    e.preventDefault();
                }
            }
        });
    });
    
    // ========================================
    // CONTADOR DE ESTATÍSTICAS (OPCIONAL)
    // ========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const text = element.textContent;
                
                // Anima apenas se for um número puro
                if (/^\d+$/.test(text.replace(/\./g, ''))) {
                    const target = parseInt(text.replace(/\./g, ''));
                    let current = 0;
                    const increment = target / 50;
                    const duration = 1500;
                    const stepTime = duration / 50;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            element.textContent = text;
                            clearInterval(timer);
                        } else {
                            element.textContent = Math.floor(current).toLocaleString('pt-BR');
                        }
                    }, stepTime);
                }
                
                countObserver.unobserve(element);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => countObserver.observe(stat));
    
    // ========================================
    // TOOLTIP PARA BOTÕES DE EMERGÊNCIA
    // ========================================
    const emergencyButtons = document.querySelectorAll('.btn-emergency-card, .btn-emergencia');
    
    emergencyButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // ========================================
    // ALERTA DE EMERGÊNCIA NA PÁGINA DE AJUDA
    // ========================================
    const isAjudaPage = window.location.pathname.includes('ajuda.html');
    
    if (isAjudaPage) {
        // Destaca visualmente a seção de emergência
        const emergencySection = document.querySelector('.section-emergencia');
        if (emergencySection) {
            emergencySection.style.animation = 'pulse 2s infinite';
        }
    }
    
    // ========================================
    // TECLA DE ATALHO PARA EMERGÊNCIA
    // ========================================
    document.addEventListener('keydown', function(e) {
        // Ctrl + Shift + E = Liga 180
        if (e.ctrlKey && e.shiftKey && e.key === 'E') {
            e.preventDefault();
            window.location.href = 'tel:180';
        }
    });
    
    console.log('🌸 Quebre o Silêncio - Site carregado com sucesso!');
    console.log('💜 Se precisar de ajuda, ligue 180');
});

// ========================================
// ANIMAÇÃO PULSE PARA EMERGÊNCIA
// ========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% {
            box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.4);
        }
        50% {
            box-shadow: 0 0 0 15px rgba(220, 38, 38, 0);
        }
    }
`;
document.head.appendChild(style);
