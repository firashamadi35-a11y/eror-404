let isPlaying = false;

function togglePlay() {
    const button = document.querySelector('.play-button');
    const playText = document.getElementById('play-text');
    const icon = button.querySelector('i');
    
    isPlaying = !isPlaying;
    
    if (isPlaying) {
        button.classList.add('playing');
        playText.textContent = 'Playing...';
        icon.className = 'fas fa-pause';
        
        // Add pulsing animation
        icon.style.animation = 'pulse 1s ease-in-out infinite';
    } else {
        button.classList.remove('playing');
        playText.textContent = 'Play';
        icon.className = 'fas fa-play';
        icon.style.animation = '';
    }
}

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to social links
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 25px rgba(255, 255, 255, 0.2)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });
    
    // Add click effects to action buttons
    const actionButtons = document.querySelectorAll('.action-button');
    
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
});

// Add CSS animation for pulse
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
    }
`;
document.head.appendChild(style);




// Generate animated stars
const starsContainer = document.querySelector('.stars');

function createStar() {
    const star = document.createElement('div');
    star.classList.add('star');
    star.style.width = `${Math.random() * 3 + 1}px`;
    star.style.height = star.style.width;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDuration = `${Math.random() * 3 + 2}s`;
    star.style.animationDelay = `${Math.random() * 2}s`;
    starsContainer.appendChild(star);
}

for (let i = 0; i < 100; i++) {
    createStar();
}


