// Loading Screen Animation
const text = "Hey I'm Sasidharan..!";
const typingText = document.getElementById('typingText');
let index = 0;

function typeText() {
    if (index < text.length) {
        typingText.textContent += text.charAt(index);
        index++;
        setTimeout(typeText, 200);
    } else {
        // After typing completes, wait 3 seconds then show portfolio
        setTimeout(() => {
            document.getElementById('loadingScreen').style.display = 'none';
            document.getElementById('portfolioPage').classList.add('active');
        }, 3000);
    }
}

// Code rain effect
function createCodeRain() {
    const codeRain = document.querySelector('.code-rain');
    const characters = '01</>{}[]();=+-*&^%$#@!';
    const columns = Math.floor(window.innerWidth / 20);

    for (let i = 0; i < columns; i++) {
        const column = document.createElement('div');
        column.style.position = 'absolute';
        column.style.left = `${i * 20}px`;
        column.style.top = '0';
        column.style.color = '#00ff00';
        column.style.fontSize = '14px';
        column.style.animation = `fall ${5 + Math.random() * 5}s linear infinite`;
        column.style.animationDelay = `${Math.random() * 5}s`;

        let columnText = '';
        for (let j = 0; j < 30; j++) {
            columnText += characters.charAt(Math.floor(Math.random() * characters.length)) + '<br>';
        }
        column.innerHTML = columnText;
        codeRain.appendChild(column);
    }
}

// Add CSS animation for falling code
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        0% { transform: translateY(-100%); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(100vh); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Role Text Animation
const roles = ['Data Analyst', 'Full Stack Developer', 'Growing with Community'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const roleTextElement = document.getElementById('roleText');

function typeRole() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
        roleTextElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(typeRole, 2000); // Wait before deleting
            return;
        }
    } else {
        roleTextElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(typeRole, 500); // Wait before typing next role
            return;
        }
    }

    setTimeout(typeRole, isDeleting ? 50 : 100);
}

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    const icon = themeToggle.querySelector('i');

    if (body.classList.contains('light-theme')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
});

// Smooth Scroll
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

// Initialize
window.addEventListener('load', () => {
    createCodeRain();
    setTimeout(typeText, 500);

    // Start role typing after portfolio page is shown
    setTimeout(() => {
        typeRole();
    }, text.length * 200 + 1500);
});

// 3D Tilt Effect for Profile Image
const imageContainer = document.querySelector('.image-container');

if (imageContainer) {
    imageContainer.addEventListener('mousemove', (e) => {
        const rect = imageContainer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * 15;
        const rotateY = ((x - centerX) / centerX) * -15;

        imageContainer.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    imageContainer.addEventListener('mouseleave', () => {
        imageContainer.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
}

// Scroll Animation - Animate sections on scroll
function handleScrollAnimation() {
    const sections = document.querySelectorAll('.section, .hero');

    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Check if section is in viewport
        if (rect.top < windowHeight * 0.75) {
            section.classList.add('visible');
        }
    });
}

// Add scroll event listener
window.addEventListener('scroll', handleScrollAnimation);

// Initial check on load
window.addEventListener('load', () => {
    setTimeout(() => {
        handleScrollAnimation();
    }, 2000);
});

// Particle Animation with Gradient Blend
class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 4 + 1.5;
        this.speedX = Math.random() * 0.8 - 0.4;
        this.speedY = Math.random() * 0.8 - 0.4;
        this.opacity = Math.random() * 0.6 + 0.3;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > this.canvas.width) this.x = 0;
        if (this.x < 0) this.x = this.canvas.width;
        if (this.y > this.canvas.height) this.y = 0;
        if (this.y < 0) this.y = this.canvas.height;
    }

    draw(ctx, color) {
        ctx.fillStyle = color;
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        // Add glow effect
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.globalAlpha = 1;
    }
}

function initParticles() {
    const canvas = document.createElement('canvas');
    canvas.id = 'particleCanvas';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.zIndex = '0';
    canvas.style.pointerEvents = 'none';

    const animatedBg = document.getElementById('animatedBg');
    if (animatedBg && animatedBg.parentNode) {
        animatedBg.parentNode.insertBefore(canvas, animatedBg);
    }

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 120; // Increased particle count

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(canvas));
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const isLight = document.body.classList.contains('light-theme');
        const particleColor = isLight ? 'rgba(0, 102, 255, 0.7)' : 'rgba(0, 255, 0, 0.7)';
        const connectionColor = isLight ? 'rgba(0, 102, 255, 0.2)' : 'rgba(0, 255, 0, 0.2)';

        particles.forEach(particle => {
            particle.update();
            particle.draw(ctx, particleColor);
        });

        // Draw connections with enhanced effect
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    const opacity = (1 - distance / 150) * 0.3;
                    ctx.strokeStyle = isLight ? `rgba(0, 102, 255, ${opacity})` : `rgba(0, 255, 0, ${opacity})`;
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Initialize particles after portfolio page loads
setTimeout(() => {
    const portfolioPage = document.getElementById('portfolioPage');
    if (portfolioPage && portfolioPage.classList.contains('active')) {
        initParticles();
    }
}, text.length * 200 + 2000);

// Custom Cursor
const cursor = document.getElementById('customCursor');

// Detect if device supports hover (not a touch device)
const isTouchDevice = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// Only enable custom cursor on non-touch devices
if (!isTouchDevice && cursor) {
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;

        cursor.style.left = x + 'px';
        cursor.style.top = y + 'px';
    });

    // Add hover effect for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .skill-card, .social-icon, .social-icon-link, .image-container, input, textarea');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });

        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
} else {
    // On touch devices, hide cursor and restore default cursors
    if (cursor) {
        cursor.style.display = 'none';
    }
    document.body.style.cursor = 'auto';
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        // For now, just log the data and show an alert
        // You'll need to integrate with a backend service like EmailJS, Formspree, or your own API
        console.log('Form submitted:', formData);

        // Example: Using EmailJS (you'll need to set this up)
        // emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
        //     .then(() => {
        //         alert('Message sent successfully!');
        //         contactForm.reset();
        //     })
        //     .catch((error) => {
        //         alert('Failed to send message. Please try again.');
        //         console.error('Error:', error);
        //     });

        // Temporary success message
        alert(`Thank you, ${formData.name}! Your message has been received. I'll get back to you soon at ${formData.email}.`);
        contactForm.reset();
    });
}
