// ===== PORTFOLIO ADMIN SYSTEM =====
class PortfolioAdmin {
    constructor() {
        this.adminPassword = 'admin123';
        this.isAuthenticated = false;
        this.data = this.loadData();
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadSkills();
        this.loadProjects();
        this.loadContactMethods();
    }

    bindEvents() {
        // Admin panel events
        document.getElementById('adminToggle').addEventListener('click', () => this.togglePanel());
        document.getElementById('adminClose').addEventListener('click', () => this.closePanel());
        document.getElementById('adminLogin').addEventListener('click', () => this.authenticate());

        // Admin navigation
        document.querySelectorAll('.admin-nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'A') {
                e.preventDefault();
                this.togglePanel();
            }
            if (e.key === 'Escape') {
                this.closePanel();
            }
        });
    }

    loadData() {
        const defaultData = {
            profile: {
                heroTitle: "Hi, I'm Mallikarjun S K",
                heroSubtitle: "Senior QA Automation Engineer",
                heroDescription: "Experienced automation engineer with 6+ years specializing in Java Selenium, RestAssured API, and Cucumber BDD frameworks. Currently at Dell EMC, delivering high-quality automation solutions for IoT applications.",
                aboutContent: "I am an experienced Automation Engineer with a proven track record of delivering high-quality automation solutions. Over the past 6 years, I have successfully implemented various automation frameworks, tools, and techniques across enterprise applications in storage and IoT domains."
            },
            contact: {
                email: "kmallikarjuns01@gmail.com",
                phone: "+91 8904515793",
                linkedin: "https://www.linkedin.com/in/mallikarjun-kalyani-531125148",
                location: "Bangalore, India"
            },
            skills: {
                programming: ["Core Java", "Selenium WebDriver", "RestAssured API", "Shell Scripting"],
                frameworks: ["Cucumber BDD", "TestNG", "JUnit", "Maven", "Page Object Model"],
                tools: ["GitLab CI/CD", "Jenkins", "Jira", "Postman", "Docker", "VMware", "Dynatrace", "Sealights AI"],
                testing: ["API Testing", "UI Automation", "Performance Testing", "Database Testing", "Microservices Testing"]
            },
            projects: [
                {
                    id: 1,
                    title: "ESRS - IoT Remote Support",
                    domain: "Storage Domain | Enterprise Application",
                    description: "IoT application providing remote support through IP-based solution with comprehensive security. Enables proactive monitoring, diagnosis, and repair of Dell EMC products.",
                    technologies: ["Java Selenium", "RestAssured", "Cucumber BDD", "GitLab CI/CD"],
                    icon: "fas fa-server"
                },
                {
                    id: 2,
                    title: "Edge-ESRS Server Monitoring",
                    domain: "Storage Domain | IoT Application",
                    description: "Comprehensive server monitoring application with automated UI and API testing. Implemented complete DevOps CI/CD pipeline with database validation.",
                    technologies: ["TestNG", "Microservices", "vCenter", "Oracle DB"],
                    icon: "fas fa-chart-line"
                },
                {
                    id: 3,
                    title: "PES University EdTech Platform",
                    domain: "Education Technology",
                    description: "End-to-end automation for educational platform covering Web and API testing. Implemented Page Object Model framework with comprehensive test coverage.",
                    technologies: ["Selenium", "RestAssured API", "SQL Testing"],
                    icon: "fas fa-graduation-cap"
                }
            ]
        };

        return JSON.parse(localStorage.getItem('portfolioData')) || defaultData;
    }

    saveData() {
        localStorage.setItem('portfolioData', JSON.stringify(this.data));
    }

    togglePanel() {
        const panel = document.getElementById('adminPanel');
        panel.classList.toggle('open');
    }

    closePanel() {
        const panel = document.getElementById('adminPanel');
        panel.classList.remove('open');
    }

    authenticate() {
        const password = document.getElementById('adminPassword').value;
        if (password === this.adminPassword) {
            this.isAuthenticated = true;
            document.getElementById('adminAuth').style.display = 'none';
            document.getElementById('adminDashboard').style.display = 'block';
            this.populateFields();
            showToast('Admin access granted!', 'success');
        } else {
            showToast('Invalid password!', 'error');
            document.getElementById('adminPassword').value = '';
        }
    }

    switchTab(tabName) {
        // Update navigation
        document.querySelectorAll('.admin-nav-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update tabs
        document.querySelectorAll('.admin-tab').forEach(tab => tab.classList.remove('active'));
        document.getElementById(`${tabName}-tab`).classList.add('active');
    }

    populateFields() {
        // Populate content fields
        document.getElementById('heroTitle').value = this.data.profile.heroTitle;
        document.getElementById('heroSubtitle').value = this.data.profile.heroSubtitle;
        document.getElementById('heroDescription').value = this.data.profile.heroDescription;
        document.getElementById('aboutContent').value = this.data.profile.aboutContent;

        // Populate contact fields
        document.getElementById('contactEmail').value = this.data.contact.email;
        document.getElementById('contactPhone').value = this.data.contact.phone;
        document.getElementById('contactLinkedIn').value = this.data.contact.linkedin;
        document.getElementById('contactLocation').value = this.data.contact.location;
    }

    loadSkills() {
        const skillsGrid = document.getElementById('skillsGrid');
        skillsGrid.innerHTML = '';

        const skillCategories = {
            programming: { icon: 'fas fa-code', title: 'Programming' },
            frameworks: { icon: 'fas fa-layer-group', title: 'Frameworks' },
            tools: { icon: 'fas fa-tools', title: 'Tools & Platforms' },
            testing: { icon: 'fas fa-database', title: 'Testing Types' }
        };

        Object.entries(skillCategories).forEach(([key, category]) => {
            const skillsHtml = this.data.skills[key].map(skill => 
                `<span class="tag" onclick="removeSkill('${key}', '${skill}')">${skill}</span>`
            ).join('');

            const categoryHtml = `
                <div class="skill-category" data-category="${key}">
                    <h3><i class="${category.icon}"></i> ${category.title}</h3>
                    <div class="skill-tags">${skillsHtml}</div>
                </div>
            `;
            skillsGrid.insertAdjacentHTML('beforeend', categoryHtml);
        });

        // Update admin skills list
        this.updateSkillsList();
    }

    updateSkillsList() {
        const skillsList = document.getElementById('skillsList');
        if (!skillsList) return;

        let html = '';
        Object.entries(this.data.skills).forEach(([category, skills]) => {
            html += `<h6>${category.charAt(0).toUpperCase() + category.slice(1)}</h6>`;
            skills.forEach(skill => {
                html += `<div class="skill-item">
                    ${skill}
                    <button onclick="removeSkill('${category}', '${skill}')" class="btn-remove">×</button>
                </div>`;
            });
        });
        skillsList.innerHTML = html;
    }

    addSkill() {
        const skill = document.getElementById('newSkill').value.trim();
        const category = document.getElementById('skillCategory').value;

        if (!skill) {
            showToast('Please enter a skill name', 'error');
            return;
        }

        if (!this.data.skills[category].includes(skill)) {
            this.data.skills[category].push(skill);
            this.saveData();
            this.loadSkills();
            document.getElementById('newSkill').value = '';
            showToast('Skill added successfully!', 'success');
        } else {
            showToast('Skill already exists!', 'warning');
        }
    }

    removeSkill(category, skill) {
        const index = this.data.skills[category].indexOf(skill);
        if (index > -1) {
            this.data.skills[category].splice(index, 1);
            this.saveData();
            this.loadSkills();
            showToast('Skill removed!', 'info');
        }
    }

    loadProjects() {
        const projectsGrid = document.getElementById('projectsGrid');
        projectsGrid.innerHTML = '';

        this.data.projects.forEach(project => {
            const techTags = project.technologies.map(tech => 
                `<span class="tech-tag">${tech}</span>`
            ).join('');

            const projectHtml = `
                <div class="project-card" data-project-id="${project.id}">
                    <div class="project-icon">
                        <i class="${project.icon}"></i>
                    </div>
                    <h3>${project.title}</h3>
                    <p class="project-domain">${project.domain}</p>
                    <p>${project.description}</p>
                    <div class="project-tech">${techTags}</div>
                    <button onclick="removeProject(${project.id})" class="btn-remove" style="margin-top: 1rem;">Remove</button>
                </div>
            `;
            projectsGrid.insertAdjacentHTML('beforeend', projectHtml);
        });

        this.updateProjectsList();
    }

    updateProjectsList() {
        const projectsList = document.getElementById('projectsList');
        if (!projectsList) return;

        let html = '';
        this.data.projects.forEach(project => {
            html += `
                <div class="project-item">
                    <h6>${project.title}</h6>
                    <p>${project.domain}</p>
                    <button onclick="removeProject(${project.id})" class="btn-remove">Remove</button>
                </div>
            `;
        });
        projectsList.innerHTML = html;
    }

    addProject() {
        const title = document.getElementById('projectTitle').value.trim();
        const domain = document.getElementById('projectDomain').value.trim();
        const description = document.getElementById('projectDescription').value.trim();
        const tech = document.getElementById('projectTech').value.trim();

        if (!title || !domain || !description || !tech) {
            showToast('Please fill all project fields', 'error');
            return;
        }

        const newProject = {
            id: Date.now(),
            title,
            domain,
            description,
            technologies: tech.split(',').map(t => t.trim()),
            icon: 'fas fa-project-diagram'
        };

        this.data.projects.push(newProject);
        this.saveData();
        this.loadProjects();

        // Clear form
        document.getElementById('projectTitle').value = '';
        document.getElementById('projectDomain').value = '';
        document.getElementById('projectDescription').value = '';
        document.getElementById('projectTech').value = '';

        showToast('Project added successfully!', 'success');
    }

    removeProject(id) {
        this.data.projects = this.data.projects.filter(p => p.id !== id);
        this.saveData();
        this.loadProjects();
        showToast('Project removed!', 'info');
    }

    updateContent() {
        this.data.profile.heroTitle = document.getElementById('heroTitle').value;
        this.data.profile.heroSubtitle = document.getElementById('heroSubtitle').value;
        this.data.profile.heroDescription = document.getElementById('heroDescription').value;
        this.data.profile.aboutContent = document.getElementById('aboutContent').value;

        this.saveData();
        this.updateDisplay();
        showToast('Content updated successfully!', 'success');
    }

    updateContact() {
        this.data.contact.email = document.getElementById('contactEmail').value;
        this.data.contact.phone = document.getElementById('contactPhone').value;
        this.data.contact.linkedin = document.getElementById('contactLinkedIn').value;
        this.data.contact.location = document.getElementById('contactLocation').value;

        this.saveData();
        this.loadContactMethods();
        showToast('Contact information updated!', 'success');
    }

    updateDisplay() {
        // Update hero section
        document.getElementById('heroTitleDisplay').innerHTML = 
            `<span class="title-line">Hi, I'm</span><span class="title-line highlight">${this.data.profile.heroTitle.replace("Hi, I'm ", "")}</span>`;
        document.getElementById('heroSubtitleDisplay').textContent = this.data.profile.heroSubtitle;
        document.getElementById('heroDescriptionDisplay').textContent = this.data.profile.heroDescription;

        // Update about section
        document.getElementById('aboutContentDisplay').innerHTML = 
            this.data.profile.aboutContent.split('\n\n').map(p => `<p>${p}</p>`).join('');
    }

    loadContactMethods() {
        const contactMethods = document.getElementById('contactMethods');
        if (!contactMethods) return;

        const methods = [
            { icon: 'fas fa-envelope', label: 'Email', value: this.data.contact.email, link: `mailto:${this.data.contact.email}` },
            { icon: 'fas fa-phone', label: 'Phone', value: this.data.contact.phone, link: `tel:${this.data.contact.phone}` },
            { icon: 'fab fa-linkedin', label: 'LinkedIn', value: 'LinkedIn Profile', link: this.data.contact.linkedin },
            { icon: 'fas fa-map-marker-alt', label: 'Location', value: this.data.contact.location, link: null }
        ];

        const html = methods.map(method => `
            <a href="${method.link || '#'}" class="contact-item" ${method.link ? '' : 'style="pointer-events: none;"'}>
                <i class="${method.icon}"></i>
                <div class="contact-item-content">
                    <h5>${method.label}</h5>
                    <span>${method.value}</span>
                </div>
            </a>
        `).join('');

        contactMethods.innerHTML = html;
    }
}

// ===== THEME SYSTEM =====
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        this.applyTheme();
        this.bindEvents();
    }

    bindEvents() {
        const themeToggle = document.getElementById('themeToggle');
        themeToggle.addEventListener('click', () => this.toggleTheme());
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        localStorage.setItem('theme', this.theme);
    }

    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.theme);
        this.updateThemeIcon();
    }

    updateThemeIcon() {
        const toggle = document.getElementById('themeToggle');
        const thumb = toggle.querySelector('.theme-toggle-thumb');

        if (this.theme === 'dark') {
            thumb.style.transform = 'translateX(28px)';
        } else {
            thumb.style.transform = 'translateX(0)';
        }
    }
}

// ===== NAVIGATION SYSTEM =====
class NavigationManager {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
        this.handleScroll();
        this.setActiveNavItem();
    }

    bindEvents() {
        // Mobile menu toggle
        const mobileToggle = document.getElementById('mobileMenuToggle');
        const navLinks = document.getElementById('navLinks');

        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('open');
            navLinks.classList.toggle('open');
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', this.handleAnchorClick.bind(this));
        });

        // Scroll event for navbar styling and active states
        window.addEventListener('scroll', throttle(() => {
            this.handleScroll();
            this.setActiveNavItem();
        }, 16));

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar')) {
                mobileToggle.classList.remove('open');
                navLinks.classList.remove('open');
            }
        });
    }

    handleAnchorClick(e) {
        e.preventDefault();
        const targetId = e.currentTarget.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            // Close mobile menu
            document.getElementById('mobileMenuToggle').classList.remove('open');
            document.getElementById('navLinks').classList.remove('open');
        }
    }

    handleScroll() {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    setActiveNavItem() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        let current = '';
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
}

// ===== CURSOR EFFECTS =====
class CursorManager {
    constructor() {
        if (window.innerWidth > 768) {
            this.init();
        }
    }

    init() {
        this.cursor = document.querySelector('.cursor-dot');
        this.cursorOutline = document.querySelector('.cursor-outline');
        this.bindEvents();
    }

    bindEvents() {
        document.addEventListener('mousemove', (e) => {
            this.cursor.style.left = e.clientX + 'px';
            this.cursor.style.top = e.clientY + 'px';

            this.cursorOutline.style.left = e.clientX + 'px';
            this.cursorOutline.style.top = e.clientY + 'px';
        });

        // Cursor interactions
        document.querySelectorAll('a, button, .cursor-pointer').forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.style.transform = 'scale(1.5)';
                this.cursorOutline.style.transform = 'scale(1.5)';
            });

            el.addEventListener('mouseleave', () => {
                this.cursor.style.transform = 'scale(1)';
                this.cursorOutline.style.transform = 'scale(1)';
            });
        });
    }
}

// ===== PARTICLES BACKGROUND =====
class ParticlesManager {
    constructor() {
        if (window.particlesJS) {
            this.init();
        }
    }

    init() {
        particlesJS('particles-js', {
            particles: {
                number: { value: 50, density: { enable: true, value_area: 800 } },
                color: { value: '#667eea' },
                shape: { type: 'circle' },
                opacity: { value: 0.3, random: true },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#667eea',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: { enable: true, mode: 'repulse' },
                    onclick: { enable: true, mode: 'push' },
                    resize: true
                },
                modes: {
                    repulse: { distance: 100, duration: 0.4 },
                    push: { particles_nb: 2 }
                }
            },
            retina_detect: true
        });
    }
}

// ===== ANIMATIONS SYSTEM =====
class AnimationManager {
    constructor() {
        this.init();
    }

    init() {
        this.observeElements();
        this.bindScrollAnimations();
    }

    observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observe elements for animation
        document.querySelectorAll('.skill-category, .timeline-item, .project-card').forEach(el => {
            observer.observe(el);
        });
    }

    bindScrollAnimations() {
        const animatedElements = document.querySelectorAll('[data-animate]');

        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const animationType = entry.target.dataset.animate;
                    entry.target.style.animation = `${animationType} 1s ease-out forwards`;
                }
            });
        }, { threshold: 0.2 });

        animatedElements.forEach(el => scrollObserver.observe(el));
    }
}

// ===== FORM HANDLER =====
class FormManager {
    constructor() {
        this.init();
    }

    init() {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', this.handleSubmit.bind(this));
        }
    }

    handleSubmit(e) {
        e.preventDefault();

        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        // Simulate form submission
        showToast('Message sent successfully! I\'ll get back to you soon.', 'success');
        e.target.reset();

        // In a real implementation, you would send this to a backend service
        console.log('Form submission:', data);
    }
}

// ===== PRELOADER =====
class PreloaderManager {
    constructor() {
        this.init();
    }

    init() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const preloader = document.getElementById('preloader');
                preloader.classList.add('hidden');

                setTimeout(() => {
                    preloader.remove();
                }, 500);
            }, 1000);
        });
    }
}

// ===== UTILITIES =====
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

function debounce(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

function showToast(message, type = 'info') {
    // Remove existing toasts
    document.querySelectorAll('.toast').forEach(toast => toast.remove());

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-${getToastIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;

    // Add toast styles if not already present
    if (!document.querySelector('#toast-styles')) {
        const styles = document.createElement('style');
        styles.id = 'toast-styles';
        styles.textContent = `
            .toast {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 10001;
                background: var(--glass-bg);
                backdrop-filter: var(--glass-backdrop);
                border: var(--glass-border);
                border-radius: var(--radius-lg);
                padding: var(--spacing-md);
                display: flex;
                align-items: center;
                gap: var(--spacing-sm);
                box-shadow: var(--shadow-lg);
                animation: slideInRight 0.3s ease-out;
                min-width: 300px;
                max-width: 500px;
            }
            .toast-success { border-left: 4px solid #10b981; }
            .toast-error { border-left: 4px solid #ef4444; }
            .toast-warning { border-left: 4px solid #f59e0b; }
            .toast-info { border-left: 4px solid #3b82f6; }
            .toast-content {
                display: flex;
                align-items: center;
                gap: var(--spacing-sm);
                flex: 1;
            }
            .toast-close {
                background: none;
                border: none;
                color: var(--text-secondary);
                cursor: pointer;
                padding: var(--spacing-xs);
                border-radius: var(--radius-sm);
                transition: background-color var(--transition-fast);
            }
            .toast-close:hover {
                background: rgba(255, 255, 255, 0.1);
            }
        `;
        document.head.appendChild(styles);
    }

    document.body.appendChild(toast);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => toast.remove(), 300);
        }
    }, 5000);
}

function getToastIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-triangle',
        warning: 'exclamation-circle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// Global functions for admin panel
function updateContent() {
    portfolioAdmin.updateContent();
}

function addSkill() {
    portfolioAdmin.addSkill();
}

function removeSkill(category, skill) {
    portfolioAdmin.removeSkill(category, skill);
}

function addProject() {
    portfolioAdmin.addProject();
}

function removeProject(id) {
    portfolioAdmin.removeProject(id);
}

function updateContact() {
    portfolioAdmin.updateContact();
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all managers
    window.portfolioAdmin = new PortfolioAdmin();
    window.themeManager = new ThemeManager();
    window.navigationManager = new NavigationManager();
    window.cursorManager = new CursorManager();
    window.animationManager = new AnimationManager();
    window.formManager = new FormManager();
    window.preloaderManager = new PreloaderManager();

    // Initialize particles after a short delay
    setTimeout(() => {
        window.particlesManager = new ParticlesManager();
    }, 100);

    console.log('🚀 Portfolio loaded successfully with admin capabilities!');
    console.log('💡 Press Ctrl+Shift+A to access admin panel');
});

// Handle resize events
window.addEventListener('resize', debounce(() => {
    // Reinitialize cursor on desktop
    if (window.innerWidth > 768 && !window.cursorManager) {
        window.cursorManager = new CursorManager();
    }
}, 250));

// Handle visibility change for performance
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when tab is not visible
        document.body.style.animationPlayState = 'paused';
    } else {
        // Resume animations when tab becomes visible
        document.body.style.animationPlayState = 'running';
    }
});