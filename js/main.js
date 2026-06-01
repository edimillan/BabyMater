document.addEventListener('DOMContentLoaded', () => {
    
    // 1. LÓGICA DEL MENÚ DESPLEGABLE MÓVIL (HAMBURGUESA)
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
        });
    }

    // Cerrar menú móvil al hacer clic en un enlace de sección
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.textContent = '☰';
            }
            
            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // 1.5 SCROLL SPY (ACTUALIZAR MENÚ ACTIVO AL HACER SCROLL)
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        if (pageYOffset < 300) {
            links.forEach(l => l.classList.remove('active'));
            if(links[0]) links[0].classList.add('active');
        } else {
            links.forEach(link => {
                link.classList.remove('active');
                if (current && link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    // 2. ROTACIÓN INTERACTIVA DE LAS FRASES DESTACADAS CON TIPOGRAFÍA AJUSTADA
    const words = document.querySelectorAll('.dynamic-word');
    let currentWordIndex = 0;

    if (words.length > 0) {
        setInterval(() => {
            words[currentWordIndex].classList.remove('active');
            currentWordIndex = (currentWordIndex + 1) % words.length;
            words[currentWordIndex].classList.add('active');
        }, 3000); // Cambia fluidamente cada 3 segundos
    }

    // 3. LÓGICA DE LOS BOTONES DESPLEGABLES "VER DETALLES" (AULAS)
    const toggleButtons = document.querySelectorAll('.btn-toggle-detail');

    toggleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const card = this.closest('.card');
            const panel = card.querySelector('.details-panel');
            
            if (panel) {
                panel.classList.toggle('open');
                
                if (panel.classList.contains('open')) {
                    this.textContent = "Ocultar Programa";
                } else {
                    this.textContent = "Conocer Programa";
                }
            }
        });
    });

    // 4. ANIMACIÓN DE ENTRADA AL HACER SCROLL (SCROLL REVEAL)
    const revealElements = document.querySelectorAll('.reveal-element');

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(element => {
        revealOnScroll.observe(element);
    });

    // 5. BOTÓN VOLVER ARRIBA (SCROLL TO TOP)
    const scrollToTopBtn = document.getElementById('scrollToTop');

    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });

        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================================================
    // ANIME.JS ANIMACIONES LÚDICAS Y DINÁMICAS
    // ==========================================================================

    // Asegurarnos de que anime esté disponible (cargado vía CDN)
    if (typeof anime !== 'undefined') {
        
        // 1. Animación Continua de la Corona (Latido suave y balanceo)
        const crown = document.querySelector('.crown-icon');
        if (crown) {
            anime({
                targets: '.crown-icon',
                translateX: '-20%', // Ligeramente a la derecha para sentarse sobre la curva de la 'r'
                scale: [1, 1.15],
                rotate: ['12deg', '25deg'], // Medio caída de costado
                direction: 'alternate',
                loop: true,
                easing: 'easeInOutSine',
                duration: 2000
            });
        }

        // 2. Animación de Entrada Juguetona en el Hero (Staggering elástico)
        const heroImages = document.querySelectorAll('.hero-image-grid img');
        if (heroImages.length > 0) {
            // Estado inicial oculto y pequeño
            anime.set(heroImages, { scale: 0.5, opacity: 0 });
            
            // Animamos cuando cargue la página
            anime({
                targets: heroImages,
                scale: [0.5, 1],
                opacity: [0, 1],
                delay: anime.stagger(150, {start: 300}),
                easing: 'easeOutElastic(1, .6)',
                duration: 1200,
                complete: function() {
                    // Animación infinita de los mosaicos (flote suave con giros sutiles)
                    anime({
                        targets: heroImages,
                        translateY: [
                            { value: -10, duration: 2000, easing: 'easeInOutSine' },
                            { value: 10, duration: 2000, easing: 'easeInOutSine' }
                        ],
                        rotate: [
                            { value: -2, duration: 2000, easing: 'easeInOutSine' },
                            { value: 2, duration: 2000, easing: 'easeInOutSine' }
                        ],
                        loop: true,
                        direction: 'alternate',
                        delay: anime.stagger(400) // Desfase para que no se muevan todas igual
                    });
                }
            });
        }

        // 3. Pilares "Quiénes Somos" que brotan al hacer scroll
        const pillars = document.querySelectorAll('.about-icon-box');
        if (pillars.length > 0) {
            anime.set(pillars, { translateY: 50, scale: 0.8, opacity: 0 });
            
            const pillarsObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        anime({
                            targets: '.about-icon-box',
                            translateY: [50, 0],
                            scale: [0.8, 1],
                            opacity: [0, 1],
                            delay: anime.stagger(150),
                            easing: 'easeOutElastic(1, .8)', // Crecimiento tipo plantita
                            duration: 1000
                        });
                        pillarsObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.2 });
            
            const pillarsContainer = document.querySelector('.about-icon-box-grid');
            if(pillarsContainer) pillarsObserver.observe(pillarsContainer);
        }

        // 4. Tarjetas de Experiencias: Flote continuo después de aparecer
        const expItems = document.querySelectorAll('.exp-item');
        if (expItems.length > 0) {
            anime.set(expItems, { translateY: 40, opacity: 0 });
            
            const expObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        anime({
                            targets: '.exp-item',
                            translateY: [40, 0],
                            opacity: [0, 1],
                            delay: anime.stagger(150),
                            easing: 'easeOutQuad',
                            duration: 800,
                            complete: function() {
                                // Flote continuo relajante
                                anime({
                                    targets: '.exp-item',
                                    translateY: [
                                        { value: -8, duration: 1500, easing: 'easeInOutSine' },
                                        { value: 8, duration: 1500, easing: 'easeInOutSine' }
                                    ],
                                    loop: true,
                                    direction: 'alternate',
                                    delay: anime.stagger(200)
                                });
                            }
                        });
                        expObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });
            
            const expContainer = document.querySelector('.experiences-grid');
            if (expContainer) expObserver.observe(expContainer);
        }

        // 5. Animación Dinámica de Fondo (Burbujas Flotantes)
        const createBubbles = () => {
            const body = document.querySelector('body');
            const bubbleCount = 35; // Aumentamos la cantidad para que se noten mucho más
            const colors = ['#2be66d', '#09dbc2', '#ff996a', '#fee055']; 
            
            for (let i = 0; i < bubbleCount; i++) {
                const bubble = document.createElement('div');
                const size = Math.random() * 30 + 10; 
                
                bubble.style.width = `${size}px`;
                bubble.style.height = `${size}px`;
                bubble.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                bubble.style.position = 'fixed';
                bubble.style.borderRadius = '50%';
                bubble.style.zIndex = '-5'; 
                bubble.style.pointerEvents = 'none';
                bubble.style.willChange = 'transform, opacity';
                
                // Distribuir en toda la pantalla
                bubble.style.top = `${Math.random() * 100}vh`;
                bubble.style.left = `${Math.random() * 100}vw`;
                
                body.appendChild(bubble);

                // Animación visible y constante
                anime({
                    targets: bubble,
                    translateY: [0, -150 - Math.random() * 200], // Suben
                    translateX: [0, Math.random() * 100 - 50], // Oscilan a los lados
                    opacity: [
                        { value: 0, duration: 0 },
                        { value: 0.3, duration: 1500 }, // Aparecen
                        { value: 0, duration: 1500, delay: 3000 } // Desaparecen tras 3s
                    ],
                    scale: [0.5, 1.2],
                    loop: true,
                    duration: Math.random() * 4000 + 4000, 
                    easing: 'linear',
                    delay: Math.random() * 4000 // Inicios aleatorios para que siempre haya burbujas
                });
            }
        };
        
        // Iniciar las burbujas
        createBubbles();
    }
});