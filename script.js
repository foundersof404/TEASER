// ============================================
// NEXT MIND - COMING SOON TEASER PAGE
// JavaScript Functionality
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize particles
    createParticles();

    // Add cursor glow effect
    initCursorEffect();
});

// ============================================
// PARTICLE SYSTEM
// ============================================
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 25;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        // Random position
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;

        // Random size (2-6px)
        const size = 2 + Math.random() * 4;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        // Random animation duration and delay
        const duration = 15 + Math.random() * 20;
        const delay = Math.random() * 10;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;

        // Random opacity
        particle.style.opacity = 0.2 + Math.random() * 0.5;

        container.appendChild(particle);
    }
}

// ============================================
// CURSOR GLOW EFFECT
// ============================================
function initCursorEffect() {
    // Only on desktop
    if (window.innerWidth < 768) return;

    const glow = document.createElement('div');
    glow.style.cssText = `
        position: fixed;
        width: 400px;
        height: 400px;
        background: radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 0;
        transform: translate(-50%, -50%);
        transition: opacity 0.3s ease;
    `;
    document.body.appendChild(glow);

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateGlow() {
        // Smooth follow effect
        glowX += (mouseX - glowX) * 0.1;
        glowY += (mouseY - glowY) * 0.1;

        glow.style.left = glowX + 'px';
        glow.style.top = glowY + 'px';

        requestAnimationFrame(animateGlow);
    }

    animateGlow();
}

// ============================================
// PARALLAX EFFECT FOR PARTICLES
// ============================================
window.addEventListener('mousemove', (e) => {
    const particles = document.querySelectorAll('.particle');
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;

    particles.forEach((particle, index) => {
        const speed = (index % 5 + 1) * 0.5;
        const x = mouseX * speed * 20;
        const y = mouseY * speed * 20;
        particle.style.transform = `translate(${x}px, ${y}px)`;
    });
});
