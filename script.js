document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Management (Dark/Light Mode Toggle)
    const themeToggle = document.getElementById('theme-toggle');
    const storedTheme = localStorage.getItem('theme') || 'dark'; // Dark theme is default
    document.documentElement.setAttribute('data-theme', storedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // 2. Typing Animation Effect
    const typedTextSpan = document.getElementById('typed-text');
    const words = ["AI Algorithms", "Predictive Systems", "Neural Networks", "Smart Automation", "Data Pipelines"];
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newWordDelay = 2000;
    let wordIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < words[wordIndex].length) {
            typedTextSpan.textContent += words[wordIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newWordDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = words[wordIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, typingSpeed + 500);
        }
    }

    if (words.length) setTimeout(type, newWordDelay);

    // 3. Navbar Scrolling Header Style
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 4. Mobile Menu Navigation Toggler
    const menuToggle = document.getElementById('menu-toggle');
    const navLinksList = document.getElementById('nav-links');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinksList.classList.toggle('active');
    });

    // Close menu when clicking nav links
    document.querySelectorAll('.nav-item a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinksList.classList.remove('active');
        });
    });

    // 5. Scrollspy: Track Active Section Link
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-item a');

    function scrollSpy() {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', scrollSpy);

    // 6. Intersection Observer: Scroll Reveal & Skill Bars Animation
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If this is the skills section, animate the progress bars
                if (entry.target.id === 'skills') {
                    animateSkillBars();
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Skill Bar Animator function
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-bar');
        const percentageTextList = document.querySelectorAll('.skill-percentage');

        skillBars.forEach((bar, index) => {
            const targetWidth = bar.getAttribute('data-width');
            bar.style.width = targetWidth;

            // Increment the counter percentage text smoothly
            const percentageText = percentageTextList[index];
            const targetValue = parseInt(percentageText.getAttribute('data-val'));
            let currentValue = 0;
            const step = Math.ceil(targetValue / 30);
            
            const timer = setInterval(() => {
                currentValue += step;
                if (currentValue >= targetValue) {
                    currentValue = targetValue;
                    clearInterval(timer);
                }
                percentageText.textContent = `${currentValue}%`;
            }, 30);
        });
    }

    // 7. Projects Filter Feature
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'flex';
                    // Trigger reflow for animation
                    void card.offsetWidth;
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    // Delay hiding item to let fade-out finish
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 200);
                }
            });
        });
    });

    // 8. Projects Detail Modal System
    const projectData = {
        'nn-visualizer': {
            title: 'Interactive Neural Net Visualizer',
            category: 'AI / Deep Learning',
            role: 'Lead Architect',
            tech: 'HTML5, CSS3 Grid, Canvas API, Custom JS ES6',
            time: '2 Weeks',
            tags: ['HTML/JS', 'Neural Nets', 'Visualization'],
            desc: 'A rich visual learning sandbox explaining backpropagation and activation concepts. Users can custom-build input layers, configure hidden layers, customize sigmoid/ReLU activation functions, and see weight parameters and node states highlighted live on forward passes.',
            iconHTML: `<circle cx="12" cy="5" r="3"></circle>
                       <circle cx="5" cy="12" r="3"></circle>
                       <circle cx="19" cy="12" r="3"></circle>
                       <circle cx="12" cy="19" r="3"></circle>
                       <line x1="12" y1="8" x2="12" y2="16"></line>
                       <line x1="7.5" y1="10" x2="16.5" y2="14"></line>
                       <line x1="16.5" y1="10" x2="7.5" y2="14"></line>`
        },
        'time-series': {
            title: 'Time Series Forecasting Engine',
            category: 'Data Science',
            role: 'Developer & Data Analyst',
            tech: 'Python, NumPy, Pandas, Scikit-learn, Matplotlib',
            time: '3 Weeks',
            tags: ['Python', 'Pandas', 'Scikit-learn', 'Predictive Modeling'],
            desc: 'An automated time-series analytics workflow. It parses timestamps, performs seasonal decomposition, cleans missing data points using interpolation, trains multiple estimators (Linear Regressors, Random Forests), and outputs mean-squared error metrics and plot graphics.',
            iconHTML: `<line x1="18" y1="20" x2="18" y2="10"></line>
                       <line x1="12" y1="20" x2="12" y2="4"></line>
                       <line x1="6" y1="20" x2="6" y2="14"></line>
                       <line x1="2" y1="20" x2="22" y2="20"></line>`
        },
        'rag-bot': {
            title: 'Intelligent QA Notes Assistant',
            category: 'AI / Deep Learning',
            role: 'AI Assistant',
            tech: 'Python, LangChain, FAISS VectorDB, HuggingFace embeddings',
            time: '4 Weeks',
            tags: ['LLMs', 'Langchain', 'Python', 'Vector DB'],
            desc: 'A document QA system designed for student lecture notes. It chunks text documents, computes OpenAI/HuggingFace embeddings, stores them in a local FAISS index, and performs cosine-similarity retrievals to inject contextual notes into large language model prompts.',
            iconHTML: `<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>`
        },
        'dev-dashboard': {
            title: 'Developer Metric Dashboard',
            category: 'Web Tools',
            role: 'Frontend Dev',
            tech: 'HTML5, CSS Flexbox, JavaScript webhooks, SVG UI',
            time: '1 Week',
            tags: ['HTML5/CSS3', 'Vanilla JS', 'Git APIs'],
            desc: 'A minimalist dashboard displaying system status endpoints, memory consumption charts, open commits, current task lists, and web toggles for system services. Designed to run locally on developer workstations as a quick startup interface.',
            iconHTML: `<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                       <line x1="9" y1="3" x2="9" y2="21"></line>
                       <line x1="9" y1="9" x2="21" y2="9"></line>`
        }
    };

    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const projectLinks = document.querySelectorAll('.project-link');

    // Populate and open modal
    projectLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = link.getAttribute('data-project');
            const data = projectData[projectId];

            if (data) {
                document.getElementById('modal-title').textContent = data.title;
                document.getElementById('modal-category').textContent = data.category;
                document.getElementById('modal-role').textContent = data.role;
                document.getElementById('modal-tech').textContent = data.tech;
                document.getElementById('modal-time').textContent = data.time;
                document.getElementById('modal-desc').textContent = data.desc;

                // Set Modal SVG Icon
                const svgContainer = document.getElementById('modal-image-icon-container');
                svgContainer.innerHTML = `
                    <svg class="modal-image-icon" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        ${data.iconHTML}
                    </svg>
                `;

                // Set Tags
                const tagsContainer = document.getElementById('modal-tags');
                tagsContainer.innerHTML = '';
                data.tags.forEach(tag => {
                    const tagSpan = document.createElement('span');
                    tagSpan.className = 'project-tag';
                    tagSpan.textContent = tag;
                    tagsContainer.appendChild(tagSpan);
                });

                // Open modal
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Stop page scrolling
            }
        });
    });

    // Close Modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Re-enable page scrolling
    }

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Escape Key listener for closing modal
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // 9. Interactive Contact Form Simulator
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameInput = document.getElementById('form-name');
        const emailInput = document.getElementById('form-email');
        const subjectInput = document.getElementById('form-subject');
        const messageInput = document.getElementById('form-message');

        // Simple validation check
        if (!nameInput.value || !emailInput.value || !subjectInput.value || !messageInput.value) {
            showStatus('Please fill in all inputs.', 'error');
            return;
        }

        if (!validateEmail(emailInput.value)) {
            showStatus('Please enter a valid email address.', 'error');
            return;
        }

        // Simulate submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <span>Sending...</span>
            <svg class="rotate" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="animation: rotate 1s linear infinite;">
                <line x1="12" y1="2" x2="12" y2="6"></line>
                <line x1="12" y1="18" x2="12" y2="22"></line>
                <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
                <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
                <line x1="2" y1="12" x2="6" y2="12"></line>
                <line x1="18" y1="12" x2="22" y2="12"></line>
                <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
                <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
            </svg>
        `;

        setTimeout(() => {
            showStatus('Thank you! Your message has been sent successfully. I will get back to you shortly.', 'success');
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }, 1500);
    });

    function showStatus(message, type) {
        formStatus.className = `form-status ${type}`;
        formStatus.textContent = message;
        
        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 5000);
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    // 10. Scroll-to-Top Toggle Button
    const scrollTopBtn = document.getElementById('scroll-top-btn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
