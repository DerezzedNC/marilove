// Función para crear partículas flotantes
function createParticles() {
    const container = document.querySelector('.container');
    
    setInterval(() => {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Tamaño aleatorio
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Posición inicial aleatoria
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = (Math.random() * 3 + 5) + 's';
        
        container.appendChild(particle);
        
        // Remover partícula después de la animación
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 8000);
    }, 300);
}

// Función para agregar efecto de parallax suave
function addParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-border');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            element.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    });
}

// Función para agregar efectos de hover en las imágenes
function addImageEffects() {
    const imageItems = document.querySelectorAll('.image-item');
    
    imageItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-15px) scale(1.08)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Función para agregar efecto de escritura al título
function typewriterEffect() {
    const title = document.querySelector('.main-title');
    const text = title.textContent;
    title.textContent = '';
    
    let i = 0;
    const typeInterval = setInterval(() => {
        if (i < text.length) {
            title.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typeInterval);
        }
    }, 100);
}

// Función para agregar efecto de brillo al corazón
function addHeartGlow() {
    const heart = document.querySelector('.heart');
    
    setInterval(() => {
        heart.style.filter = 'brightness(1.2) drop-shadow(0 0 20px #ff6b6b)';
        setTimeout(() => {
            heart.style.filter = 'brightness(1) drop-shadow(0 0 10px #ff6b6b)';
        }, 200);
    }, 2000);
}

// Función para agregar efecto de entrada con fade
function addEntranceAnimation() {
    const elements = document.querySelectorAll('.main-content > *');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Función para agregar efecto de scroll suave
function addSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
}

// Función para agregar efecto de cursor personalizado
function addCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: rgba(255, 107, 107, 0.8);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease;
        mix-blend-mode: difference;
    `;
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
    
    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'scale(0.8)';
    });
    
    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'scale(1)';
    });
}

// Función para agregar música de fondo usando Spotify Web Player (legal y sin copyright)
function addBackgroundMusic() {
    const musicButton = document.createElement('button');
    musicButton.innerHTML = '🎵';
    musicButton.title = 'Click: reproducir/pausar música de Spotify';
    musicButton.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: none;
        background: rgba(255, 255, 255, 0.9);
        font-size: 24px;
        cursor: pointer;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
    `;

    // Crear iframe de Spotify (Amor Eterno de Rocío Dúrcal)
    const spotifyPlayer = document.createElement('iframe');
    spotifyPlayer.src = 'https://open.spotify.com/embed/track/2TC4v9YiuQYk3Tk8RH7fV4?utm_source=generator&theme=0';
    spotifyPlayer.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        width: 300px;
        height: 152px;
        border: none;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 999;
        display: none;
        background: #000;
    `;

    // Mensaje informativo
    const musicInfo = document.createElement('div');
    musicInfo.innerHTML = '🌹 Amor Eterno - Rocío Dúrcal 🌹<br><small>Click en 🎵 para mostrar/ocultar</small><br><small>Haz click en play para reproducir</small>';
    musicInfo.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: rgba(255, 255, 255, 0.95);
        padding: 15px;
        border-radius: 15px;
        font-size: 12px;
        max-width: 250px;
        text-align: center;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 998;
        border: 2px solid #ff69b4;
        line-height: 1.4;
    `;

    let playerVisible = false; // Ocultar reproductor inicialmente

    musicButton.addEventListener('mouseenter', () => {
        musicButton.style.transform = 'scale(1.1)';
    });
    
    musicButton.addEventListener('mouseleave', () => {
        musicButton.style.transform = 'scale(1)';
    });

    // Click: mostrar/ocultar reproductor de Spotify
    musicButton.addEventListener('click', () => {
        if (playerVisible) {
            spotifyPlayer.style.display = 'none';
            musicInfo.style.display = 'block';
            musicButton.innerHTML = '🎵';
            playerVisible = false;
        } else {
            spotifyPlayer.style.display = 'block';
            musicInfo.style.display = 'none';
            musicButton.innerHTML = '⏸️';
            playerVisible = true;
        }
    });

    // Mostrar mensaje informativo inicialmente
    spotifyPlayer.style.display = 'none';
    musicInfo.style.display = 'block';
    musicButton.innerHTML = '🎵';

    document.body.appendChild(musicButton);
    document.body.appendChild(spotifyPlayer);
    document.body.appendChild(musicInfo);
}

// Función para agregar efecto de confeti
function addConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    
    function createConfetti() {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}vw;
            top: -10px;
            z-index: 1000;
            animation: confetti-fall 3s linear forwards;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 3000);
    }
    
    // Agregar CSS para la animación de confeti
    const style = document.createElement('style');
    style.textContent = `
        @keyframes confetti-fall {
            to {
                transform: translateY(100vh) rotate(720deg);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Crear confeti cada 100ms
    setInterval(createConfetti, 100);
}

// Función principal que inicializa todos los efectos
function init() {
    // Esperar a que el DOM esté listo
    document.addEventListener('DOMContentLoaded', () => {
        // Agregar todos los efectos
        createParticles();
        addParallaxEffect();
        addImageEffects();
        addHeartGlow();
        addEntranceAnimation();
        addSmoothScroll();
        addCustomCursor();
        addBackgroundMusic();
        
        // Agregar confeti después de 2 segundos
        setTimeout(addConfetti, 2000);
        
        // Efecto de escritura después de 1 segundo
        setTimeout(typewriterEffect, 1000);
    });
}

// Inicializar la aplicación
init();

// Agregar efecto de scroll infinito para el fondo
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const background = document.querySelector('.background');
    background.style.transform = `translateY(${scrolled * 0.5}px)`;
});

// Agregar efecto de resize para responsive
window.addEventListener('resize', () => {
    // Recalcular posiciones si es necesario
    const heart = document.querySelector('.heart');
    if (heart) {
        heart.style.animation = 'none';
        setTimeout(() => {
            heart.style.animation = 'heartbeat 2s ease-in-out infinite';
        }, 10);
    }
});
