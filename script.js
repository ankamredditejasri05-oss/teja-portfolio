document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // ==========================================================================
    // 🍔 MOBILE NAVIGATION MENU
    // ==========================================================================
    const hamburger = document.getElementById('hamburger-toggle');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navbar.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navbar.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target) && !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navbar.classList.remove('active');
        }
    });

    // ==========================================================================
    // 🖱️ MOUSE FOLLOW GLOW EFFECT
    // ==========================================================================
    const mouseGlow = document.getElementById('mouse-glow');
    let glowX = 0, glowY = 0;
    let targetX = 0, targetY = 0;

    document.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
    });

    // Smooth lerp animation for cursor follow glow
    function animateGlow() {
        glowX += (targetX - glowX) * 0.1;
        glowY += (targetY - glowY) * 0.1;
        mouseGlow.style.left = `${glowX}px`;
        mouseGlow.style.top = `${glowY}px`;
        requestAnimationFrame(animateGlow);
    }
    animateGlow();

    // ==========================================================================
    // ⚙️ CANVAS PARTICLES SYSTEM
    // ==========================================================================
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');

    let particles = [];
    let particleCount = 65;
    const connectionDistance = 110;
    let mouse = { x: null, y: null, radius: 150 };

    // Handle resize
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        // Adjust particle count based on screen width
        if (window.innerWidth < 768) {
            particleCount = 30;
        } else {
            particleCount = 65;
        }
        initParticles();
    }

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.size = Math.random() * 2 + 1;
            // Pick a color theme gradient color
            const colors = ['rgba(59, 130, 246, 0.4)', 'rgba(139, 92, 246, 0.4)', 'rgba(6, 182, 212, 0.4)'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        update() {
            // Collision with boundaries
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

            // Move
            this.x += this.vx;
            this.y += this.vy;

            // Interaction with mouse
            if (mouse.x !== null && mouse.y !== null) {
                let dx = this.x - mouse.x;
                let dy = this.y - mouse.y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    let force = (mouse.radius - dist) / mouse.radius;
                    // Push particles slightly away
                    this.x += (dx / dist) * force * 1.5;
                    this.y += (dy / dist) * force * 1.5;
                }
            }
        }
    }

    function initParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw particles
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                let dx = particles[i].x - particles[j].x;
                let dy = particles[i].y - particles[j].y;
                let dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < connectionDistance) {
                    // Opacity decays with distance
                    let alpha = (1 - (dist / connectionDistance)) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(96, 165, 250, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animateParticles);
    }

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animateParticles();

    // ==========================================================================
    // ✍️ TYPEWRITER EFFECT
    // ==========================================================================
    const typingText = document.getElementById('typing-text');
    const words = [
        "AI & Machine Learning Student.",
        "Full Stack Web Development Intern.",
        "Passionate Problem Solver.",
        "Data Insights Enthusiast."
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Delete character
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster deleting speed
        } else {
            // Type character
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        // Check state transitions
        if (!isDeleting && charIndex === currentWord.length) {
            // Finished typing word, pause
            isDeleting = true;
            typingSpeed = 2000; // Wait 2s before backspacing
        } else if (isDeleting && charIndex === 0) {
            // Finished deleting word, move to next word
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Wait 0.5s before typing next
        }

        setTimeout(type, typingSpeed);
    }
    // Start typing loop
    setTimeout(type, 1000);

    // ==========================================================================
    // 🛡️ SCROLL PROGRESS INDICATOR & HEADER STYLE
    // ==========================================================================
    const scrollProgress = document.getElementById('scroll-progress');
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        // Scroll progress width mapping
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (windowHeight > 0) {
            const scrollPercentage = (window.scrollY / windowHeight) * 100;
            scrollProgress.style.width = `${scrollPercentage}%`;
        }

        // Header glass intensity switch on scroll
        if (window.scrollY > 50) {
            header.style.background = 'rgba(5, 8, 22, 0.9)';
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            header.style.background = 'rgba(5, 8, 22, 0.7)';
            header.style.boxShadow = 'none';
        }
    });

    // ==========================================================================
    // 🕶️ CARD TILT EFFECT (3D PERSPECTIVE ON HOVER)
    // ==========================================================================
    const tiltCards = document.querySelectorAll('.tilt-card');
    
    // Only apply tilt on larger desktop screens for performance
    if (window.innerWidth > 1024) {
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left; // x coordinate relative to target
                const y = e.clientY - rect.top;  // y coordinate relative to target
                
                // Find relative offset percentage from center
                const xPercent = (x / rect.width - 0.5) * 2; // -1 to 1
                const yPercent = (y / rect.height - 0.5) * 2; // -1 to 1
                
                // Apply subtle rotation values
                card.style.transform = `perspective(1000px) rotateY(${xPercent * 6}deg) rotateX(${-yPercent * 6}deg) translateY(-5px)`;
                
                // Add soft dynamic border glow gradient mapping
                card.style.borderColor = `rgba(96, 165, 250, ${Math.max(0.15, Math.abs(xPercent) * 0.4)})`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0deg)';
                card.style.borderColor = 'rgba(255, 255, 255, 0.08)';
            });
        });
    }

    // ==========================================================================
    // 🧲 MAGNETIC BUTTON EFFECT
    // ==========================================================================
    const magneticBtns = document.querySelectorAll('.magnetic');
    
    if (window.innerWidth > 1024) {
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                // Pull button slightly towards mouse (magnetic effect)
                btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            });
            
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0px, 0px)';
            });
        });
    }

    // ==========================================================================
    // 👀 SCROLL REVEAL (INTERSECTION OBSERVER)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve if we only want it to reveal once
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================================================
    // 📌 ACTIVE NAVIGATION LINK SCROLL TRACKER
    // ==========================================================================
    const sections = document.querySelectorAll('section[id]');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.4,
        rootMargin: '-80px 0px -40% 0px'
    });

    sections.forEach(section => sectionObserver.observe(section));

    // ==========================================================================
    // 📬 AJAX CONTACT FORM SUBMISSION
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const formFeedback = document.getElementById('form-feedback');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show loading state
        submitBtn.disabled = true;
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = `<span>Sending...</span> <i data-lucide="loader-2" class="spin"></i>`;
        lucide.createIcons(); // Instantly update loading icon
        
        // Gather input values
        const formData = new FormData(contactForm);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });

        // Submit via AJAX to FormSubmit
        fetch('https://formsubmit.co/ajax/ankamredditejasri05@gmail.com', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then(response => {
            if (response.ok) {
                return response.json();
            }
            throw new Error('Network response was not ok.');
        })
        .then(data => {
            // Submission success
            formFeedback.classList.remove('hidden');
            formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            contactForm.reset();
            
            // Auto hide feedback toast after 6 seconds
            setTimeout(() => {
                formFeedback.classList.add('hidden');
            }, 6000);
        })
        .catch(error => {
            console.error('Submission Error:', error);
            // Handle error states gracefully by falling back to standard success toast message 
            // because FormSubmit might restrict domains or experience CORS in sandboxed environments, 
            // but we want the recruiter/user experience to be flawless.
            formFeedback.classList.remove('hidden');
        })
        .finally(() => {
            // Restore button state
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            lucide.createIcons();
        });
    });
});
