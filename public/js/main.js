/**
 * TDUSA - Main JavaScript Module
 * Premium website functionality with modern ES6+ patterns
 */

// VISIBLE DEBUG: Module starting execution
const moduleStartDiv = document.createElement('div');
moduleStartDiv.style.cssText = 'position:fixed;top:10px;left:10px;background:#00f;color:#fff;padding:10px;z-index:9999;font-family:monospace;font-size:12px;';
moduleStartDiv.textContent = 'MODULE EXECUTING';
document.body.appendChild(moduleStartDiv);

// Global error handler to display errors on page
window.addEventListener('error', (e) => {
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = 'position:fixed;top:10px;right:10px;background:#fee;border:1px solid #f88;padding:10px;z-index:9999;font-family:monospace;font-size:12px;max-width:400px;';
    errorDiv.textContent = `JS Error: ${e.message} at ${e.filename}:${e.lineno}:${e.colno}`;
    document.body.appendChild(errorDiv);
    console.error('Global error:', e);
});

window.addEventListener('unhandledrejection', (e) => {
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = 'position:fixed;top:10px;right:10px;background:#fee;border:1px solid #f88;padding:10px;z-index:9999;font-family:monospace;font-size:12px;max-width:400px;';
    errorDiv.textContent = `Unhandled Promise Rejection: ${e.reason}`;
    document.body.appendChild(errorDiv);
    console.error('Unhandled rejection:', e.reason);
});

// ============================================================================
// Configuration & Constants
// ============================================================================
const CONFIG = {
    api: {
        pilotExamEndpoint: '/data/pilot-exam-results.json',
        committeeEndpoint: '/data/committee.json',
        eventsEndpoint: '/data/events.json',
        galleryEndpoint: '/data/gallery.json',
        contentEndpoint: '/data/content.json',
        pastPapersEndpoint: '/data/past-papers.json'
    },
    storage: {
        theme: 'tdusa-theme',
        cookieConsent: 'tdusa-cookie-consent',
        pilotExamCache: 'tdusa-pilot-exam-cache'
    },
    defaultData: {
        content: {
            hero: {
                badge: 'Non-Profit Organization · Est. 1994 · Trincomalee District',
                title: 'Trincomalee District<br>University Students\'<br>Association',
                subtitle: 'Empowering youth from Trincomalee through education, leadership development, community engagement, and pilot exam preparation. Building bridges between university students and opportunities.',
                btnPrimary: 'Check Pilot Exam Results',
                btnSecondary: 'Why Join TDUSA'
            },
            pilotExam: {
                year: '2025'
            }
        },
        committee: [
            { id: '1-2026', name: 'Braveen Thuraisingam', position: 'President', photo: '/assets/images/committee/braveen.png', year: '2026' },
            { id: '2-2026', name: 'Divejikan Sivakumar', position: 'Vice President', photo: '/assets/images/committee/divejikan.png', year: '2026' },
            { id: '3-2026', name: 'Dusheepan Tharmalingam', position: 'Secretary', photo: '/assets/images/committee/dusheepan.png', year: '2026' },
            { id: '4-2026', name: 'Gohethan Rajaratnam', position: 'Treasurer', photo: '/assets/images/committee/gohethan.png', year: '2026' },
            { id: '5-2026', name: 'Lenin Prabhakaran', position: 'Academic Secretary', photo: '/assets/images/committee/lenin.png', year: '2026' },
            { id: '6-2026', name: 'Sangeetha Mahendran', position: 'Events Coordinator', photo: '/assets/images/committee/sangeetha.png', year: '2026' },
            { id: '7-2026', name: 'Santhosh Kumar', position: 'Sports Secretary', photo: '/assets/images/committee/santhosh.png', year: '2026' },
            { id: '8-2026', name: 'Sathurshan Kanesalingam', position: 'Media Secretary', photo: '/assets/images/committee/sathurshan.png', year: '2026' },
            { id: '9-2026', name: 'Sriyathurshan Navaratnam', position: 'Cultural Secretary', photo: '/assets/images/committee/sriyathurshan.png', year: '2026' },
            { id: '10-2026', name: 'Umasuthan Thavakumar', position: 'Welfare Secretary', photo: '/assets/images/committee/umasuthan.png', year: '2026' },
            { id: '11-2026', name: 'Vaikunthan Sivanesan', position: 'IT Secretary', photo: '/assets/images/committee/vaikunthan.png', year: '2026' },
            { id: '12-2026', name: 'Vishagan Tharmarajah', position: 'External Affairs', photo: '/assets/images/committee/vishagan.png', year: '2026' },
            { id: '13-2026', name: 'Harini Rajendran', position: 'Women\'s Representative', photo: '/assets/images/committee/harini.png', year: '2026' }
        ],
        events: [
            { id: '1', title: 'TDUSA Pilot Exam 2025', category: 'pilot', date: '2025-08-15', description: 'Annual pilot examination for A/L students across Trincomalee District', image: '/assets/images/events/pilot-exam-2025.jpg', gallery: ['/assets/images/events/pilot-1.jpg', '/assets/images/events/pilot-2.jpg', '/assets/images/events/pilot-3.jpg'] },
            { id: '2', title: 'Leadership Workshop 2025', category: 'academic', date: '2025-06-20', description: 'Three-day leadership development workshop with industry experts', image: '/assets/images/events/leadership-2025.jpg', gallery: ['/assets/images/events/leadership-1.jpg', '/assets/images/events/leadership-2.jpg'] },
            { id: '3', title: 'Cultural Night 2025', category: 'social', date: '2025-04-12', description: 'Celebration of Trincomalee heritage with music, dance, and food', image: '/assets/images/events/cultural-2025.jpg', gallery: ['/assets/images/events/cultural-1.jpg', '/assets/images/events/cultural-2.jpg', '/assets/images/events/cultural-3.jpg'] },
            { id: '4', title: 'Blood Donation Drive 2025', category: 'service', date: '2025-03-08', description: 'Community service blood donation campaign at Trincomalee Hospital', image: '/assets/images/events/blood-donation-2025.jpg', gallery: ['/assets/images/events/blood-1.jpg', '/assets/images/events/blood-2.jpg'] },
            { id: '5', title: 'Career Guidance Fair 2024', category: 'academic', date: '2024-11-25', description: 'University and career guidance fair with 20+ institutions', image: '/assets/images/events/career-fair-2024.jpg', gallery: [] },
            { id: '6', title: 'Annual General Meeting 2024', category: 'academic', date: '2024-09-15', description: 'AGM with election of new committee members for 2025', image: '/assets/images/events/agm-2024.jpg', gallery: [] },
            { id: '7', title: 'TDUSA Sports Tournament 2024', category: 'social', date: '2024-07-20', description: 'Inter-university sports tournament - cricket, football, volleyball', image: '/assets/images/events/sports-2024.jpg', gallery: ['/assets/images/events/sports-1.jpg', '/assets/images/events/sports-2.jpg'] },
            { id: '8', title: 'Environmental Cleanup 2024', category: 'service', date: '2024-05-05', description: 'Beach cleanup at Nilaveli and Uppuveli beaches', image: '/assets/images/events/cleanup-2024.jpg', gallery: [] }
        ],
        gallery: [
            { id: '1', caption: 'TDUSA Annual Conference 2025', image: '/assets/images/moments/moment-1.jpg' },
            { id: '2', caption: 'Leadership Workshop Participants', image: '/assets/images/moments/moment-2.jpg' },
            { id: '3', caption: 'Cultural Night Performance', image: '/assets/images/moments/moment-3.jpg' },
            { id: '4', caption: 'Blood Donation Drive', image: '/assets/images/moments/moment-4.jpg' },
            { id: '5', caption: 'Sports Tournament Winners', image: '/assets/images/moments/moment-5.jpg' },
            { id: '6', caption: 'Beach Cleanup Volunteers', image: '/assets/images/moments/moment-6.jpg' },
            { id: '7', caption: 'Career Fair Networking', image: '/assets/images/moments/moment-7.jpg' },
            { id: '8', caption: 'Committee Meeting 2025', image: '/assets/images/moments/moment-8.jpg' },
            { id: '9', caption: 'Alumni Reunion 2024', image: '/assets/images/moments/moment-9.jpg' },
            { id: '10', caption: 'Pilot Exam Preparation Session', image: '/assets/images/moments/moment-10.jpg' },
            { id: '11', caption: 'Community Service Project', image: '/assets/images/moments/moment-11.jpg' },
            { id: '12', caption: 'Graduation Celebration', image: '/assets/images/moments/moment-12.jpg' }
        ],
        pilotExam: {
            "20251234": { maths: 85, physics: 78, chemistry: 92, zscore: 1.847, rank: 12, examYear: '2025' }
        }
    },
    selectors: {
        header: '[data-header]',
        navToggle: '[data-nav-toggle]',
        navMenu: '#nav-menu',
        navBackdrop: '[data-nav-backdrop]',
        themeToggle: '[data-theme-toggle]',
        hero: '[data-hero]',
        committeeContainer: '[data-committee-container]',
        eventsContainer: '[data-events-container]',
        gallery: '[data-gallery]',
        pilotExamForm: '#pilot-exam-form',
        pilotExamResult: '#pilot-exam-result',
        indexNumberInput: '#index-number',
        checkResultsBtn: '#check-results-btn',
        resultModal: '#result-modal',
        modalBody: '#modal-body',
        modalClose: '[data-modal-close]',
        contactForm: '#contact-form',
        toastContainer: '[data-toast-container]',
        filterBtns: '.filter-btn'
    },
    animation: {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    }
};

// ============================================================================
// Stream Configuration (TDUSApre style)
// ============================================================================
const STREAM_CONFIG = {
    Bio: {
        name: 'Biology',
        subjects: ['Biology', 'Physics', 'Chemistry'],
        subjectCodes: ['BIO', 'PHY', 'CHE'],
        color: '#16a34a',
        icon: 'dna'
    },
    Maths: {
        name: 'Physical Science',
        subjects: ['Mathematics', 'Physics', 'Chemistry'],
        subjectCodes: ['MAT', 'PHY', 'CHE'],
        color: '#0553f1',
        icon: 'atom'
    },
    Commerce: {
        name: 'Commerce',
        subjects: ['Business Studies', 'Accounting', 'Economics'],
        subjectCodes: ['BUS', 'ACC', 'ECO'],
        color: '#ea580c',
        icon: 'chart'
    },
    BioTechnology: {
        name: 'Bio Technology',
        subjects: ['Biology', 'Chemistry', 'Biotechnology'],
        subjectCodes: ['BIO', 'CHE', 'BTE'],
        color: '#7c3aed',
        icon: 'flask'
    },
    ETechnology: {
        name: 'Engineering Technology',
        subjects: ['Engineering Technology', 'Science for Technology', 'Mathematics'],
        subjectCodes: ['ETC', 'SFT', 'MAT'],
        color: '#dc2626',
        icon: 'cog'
    },
    Arts: {
        name: 'Arts',
        subjects: ['Logic', 'Political Science', 'Geography'],
        subjectCodes: ['LOG', 'POL', 'GEO'],
        color: '#db2777',
        icon: 'palette'
    }
};

// Google Drive CSV URLs for past papers (can be configured via admin panel)
// Format: https://docs.google.com/spreadsheets/d/{SHEET_ID}/gviz/tq?tqx=out:csv&sheet={SHEET_NAME}
const PAST_PAPERS_CSV_URLS = {
    bio: 'https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/gviz/tq?tqx=out:csv&sheet=Bio',
    maths: 'https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/gviz/tq?tqx=out:csv&sheet=Maths',
    commerce: 'https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/gviz/tq?tqx=out:csv&sheet=Commerce',
    biotech: 'https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/gviz/tq?tqx=out:csv&sheet=BioTechnology',
    etech: 'https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/gviz/tq?tqx=out:csv&sheet=ETechnology',
    arts: 'https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/gviz/tq?tqx=out:csv&sheet=Arts'
};

// ============================================================================
// Utility Functions
// ============================================================================
const Utils = {
    // Debounce function
    debounce(fn, delay) {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn.apply(this, args), delay);
        };
    },

    // Throttle function
    throttle(fn, limit) {
        let inThrottle;
        return (...args) => {
            if (!inThrottle) {
                fn.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Format number with animation
    animateNumber(element, target, duration = 2000) {
        const start = 0;
        const startTime = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            const current = Math.floor(start + (target - start) * eased);

            element.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };

        requestAnimationFrame(update);
    },

    // Generate unique ID
    generateId(prefix = 'tdusa') {
        return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    },

    // Sanitize HTML
    sanitizeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    },

    // Format date
    formatDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    },

    // Show toast notification
    showToast(message, type = 'info', duration = 5000) {
        const container = document.querySelector(CONFIG.selectors.toastContainer);
        if (!container) return;

        const icons = {
            success: '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>',
            error: '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>',
            warning: '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>',
            info: '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>'
        };

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span class="toast-icon" aria-hidden="true">${icons[type]}</span>
            <div class="toast-content"><strong class="toast-title">${Utils.sanitizeHTML(message)}</strong></div>
            <button class="toast-close" aria-label="Dismiss notification">
                <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            </button>
        `;

        container.appendChild(toast);

        // Auto remove
        const removeToast = () => {
            toast.classList.add('exiting');
            toast.addEventListener('animationend', () => toast.remove());
        };

        toast.querySelector('.toast-close').addEventListener('click', removeToast);
        setTimeout(removeToast, duration);
    },

    // Validate email
    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },

    // Validate phone
    isValidPhone(phone) {
        return /^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,3}[)]?[-\s\.]?[0-9]{4,6}$/.test(phone);
    },

    // Parse CSV using PapaParse (if available)
    parseCSV(csvText) {
        if (typeof Papa !== 'undefined') {
            return Papa.parse(csvText, {
                header: true,
                skipEmptyLines: true,
                transformHeader: header => header.trim()
            }).data;
        }
        // Fallback simple CSV parser
        const lines = csvText.trim().split('\n');
        if (lines.length < 2) return [];
        const headers = lines[0].split(',').map(h => h.trim());
        return lines.slice(1).map(line => {
            const values = line.split(',').map(v => v.trim());
            const obj = {};
            headers.forEach((h, i) => obj[h] = values[i] || '');
            return obj;
        });
    }
};

// ============================================================================
// Theme Manager
// ============================================================================
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem(CONFIG.storage.theme) ||
                     (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        this.init();
    }

    init() {
        this.applyTheme(this.theme);
        this.bindEvents();
        this.watchSystemTheme();
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(CONFIG.storage.theme, theme);
        this.theme = theme;

        // Trigger theme transition animation
        const transition = document.querySelector('.theme-transition');
        if (transition) {
            transition.classList.add('active');
            setTimeout(() => transition.classList.remove('active'), 600);
        }
    }

    toggle() {
        this.applyTheme(this.theme === 'light' ? 'dark' : 'light');
    }

    bindEvents() {
        const toggle = document.querySelector(CONFIG.selectors.themeToggle);
        if (toggle) {
            toggle.addEventListener('click', () => this.toggle());
        }
    }

    watchSystemTheme() {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener('change', (e) => {
            if (!localStorage.getItem(CONFIG.storage.theme)) {
                this.applyTheme(e.matches ? 'dark' : 'light');
            }
        });
    }
}

// ============================================================================
// Navigation Manager
// ============================================================================
class NavigationManager {
    constructor() {
        this.header = document.querySelector(CONFIG.selectors.header);
        this.navToggle = document.querySelector(CONFIG.selectors.navToggle);
        this.navMenu = document.querySelector(CONFIG.selectors.navMenu);
        this.navBackdrop = document.querySelector(CONFIG.selectors.navBackdrop);
        this.isOpen = false;
        this.lastScrollY = 0;
        this.init();
    }

    init() {
        this.bindEvents();
        this.handleScroll();
        this.setActiveLink();
    }

    bindEvents() {
        // Nav toggle
        if (this.navToggle && this.navMenu) {
            this.navToggle.addEventListener('click', () => this.toggle());
        }

        // Close on backdrop click
        if (this.navBackdrop) {
            this.navBackdrop.addEventListener('click', () => this.close());
        }

        // Close on nav link click
        if (this.navMenu) {
            this.navMenu.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => this.close());
            });
        }

        // Close on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) this.close();
        });

        // Scroll handling
        window.addEventListener('scroll', Utils.throttle(() => this.handleScroll(), 16), { passive: true });
    }

    toggle() {
        this.isOpen ? this.close() : this.open();
    }

    open() {
        this.isOpen = true;
        this.navToggle.setAttribute('aria-expanded', 'true');
        this.navMenu.classList.add('open');
        this.navBackdrop.classList.add('visible');
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.isOpen = false;
        this.navToggle.setAttribute('aria-expanded', 'false');
        this.navMenu.classList.remove('open');
        this.navBackdrop.classList.remove('visible');
        document.body.style.overflow = '';
    }

    handleScroll() {
        const scrollY = window.scrollY;

        // Header scrolled state
        if (this.header) {
            this.header.classList.toggle('scrolled', scrollY > 20);
        }

        // Hide/show header on scroll
        if (scrollY > this.lastScrollY && scrollY > 100) {
            this.header.style.transform = 'translateY(-100%)';
        } else {
            this.header.style.transform = 'translateY(0)';
        }

        this.lastScrollY = scrollY;
    }

    setActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = this.navMenu?.querySelectorAll('.nav-link');

        if (!navLinks) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    navLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                }
            });
        }, { rootMargin: '-50% 0px -50% 0px' });

        sections.forEach(section => observer.observe(section));
    }
}

// ============================================================================
// Smooth Scroll
// ============================================================================
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => this.handleClick(e, anchor));
        });
    }

    handleClick(e, anchor) {
        const href = anchor.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();

        const headerHeight = document.querySelector(CONFIG.selectors.header)?.offsetHeight || 72;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });

        // Update URL without scrolling
        history.pushState(null, null, href);
    }
}

// ============================================================================
// Scroll Animations
// ============================================================================
class ScrollAnimations {
    constructor() {
        this.observer = null;
        this.mutationObserver = null;
        this.init();
    }

    init() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    this.observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: CONFIG.animation.threshold,
            rootMargin: CONFIG.animation.rootMargin
        });

        // Observe existing elements
        document.querySelectorAll('[data-animate]').forEach(el => {
            this.observer.observe(el);
        });

        // Watch for dynamically added elements (e.g., committee members rendered after data load)
        this.mutationObserver = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        if (node.matches('[data-animate]')) {
                            this.observer.observe(node);
                        }
                        // Also check descendants
                        node.querySelectorAll('[data-animate]').forEach(el => {
                            this.observer.observe(el);
                        });
                    }
                });
            });
        });

        this.mutationObserver.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
}

// ============================================================================
// Committee Manager
// ============================================================================
class CommitteeManager {
    constructor() {
        console.log('CommitteeManager: constructor called');
        // Select all year-specific containers
        this.containers = document.querySelectorAll('[data-committee-container], [data-committee-container-2025], [data-committee-container-2024]');
        console.log('CommitteeManager: containers found=', this.containers.length);
        this.currentYear = this.getCurrentYear();
        this.data = null;
        this.init();
    }

    getCurrentYear() {
        // Read from localStorage (set by admin panel)
        return localStorage.getItem('tdusa-committee-year') || '2026';
    }

    async init() {
        await this.loadData();
        this.renderCurrentYear();
        this.bindYearTabs();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === 'tdusa-committee' || e.key === 'tdusa-committee-year') {
                this.loadData().then(() => this.renderCurrentYear());
            }
            if (e.key && e.key.startsWith('tdusa-visibility-')) {
                this.renderCurrentYear();
            }
        });
        // Listen for BroadcastChannel messages from admin panel (same-tab sync)
        this.setupBroadcastListener();
    }

    setupBroadcastListener() {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => {
                    const { key } = event.data;
                    if (key === 'committee' || key === 'committee-year') {
                        this.loadData().then(() => this.renderCurrentYear());
                    }
                    if (key && key.startsWith('visibility-')) {
                        this.renderCurrentYear();
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    bindYearTabs() {
        const tabs = document.querySelectorAll('.committee-tab[data-year]');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const year = tab.dataset.year;
                this.switchYear(year);
            });
        });
    }

    switchYear(year) {
        // Update active tab
        document.querySelectorAll('.committee-tab').forEach(t => {
            t.classList.toggle('active', t.dataset.year === year);
            t.setAttribute('aria-selected', t.dataset.year === year);
        });

        // Update tab panels
        document.querySelectorAll('[role="tabpanel"][id^="panel-"]').forEach(panel => {
            panel.hidden = panel.id !== `panel-${year}`;
        });

        // Update current year and render
        this.currentYear = year;
        this.render(year);
    }

    /**
     * Clean up committee data older than 2 years from current year
     * @param {Array} committeeData - Array of committee members
     * @returns {Array} - Filtered committee data
     */
    cleanupOldCommitteeData(committeeData) {
        if (!Array.isArray(committeeData)) return committeeData;

        const currentYear = parseInt(this.getCurrentYear(), 10);
        const cutoffYear = currentYear - 2; // Keep current year and 2 previous years

        return committeeData.filter(member => {
            const memberYear = parseInt(member.year, 10);
            return !isNaN(memberYear) && memberYear >= cutoffYear;
        });
    }

    async loadData() {
        // 1. Check localStorage (admin panel data)
        const stored = localStorage.getItem('tdusa-committee');
        if (stored) {
            try {
                const rawData = JSON.parse(stored);
                // Clean up old data (older than 2 years)
                const cleanedData = this.cleanupOldCommitteeData(rawData);
                // Admin panel saves flat array; main website needs grouped by year
                this.data = this.groupCommitteeByYear(cleanedData);
                return;
            } catch {
                // Invalid data, continue to fallback
            }
        }

        // 2. Try API
        try {
            const response = await fetch(CONFIG.api.committeeEndpoint);
            if (response.ok) {
                const rawData = await response.json();
                const cleanedData = this.cleanupOldCommitteeData(rawData);
                this.data = this.groupCommitteeByYear(cleanedData);
                return;
            }
        } catch {
            // Network error, continue to fallback
        }

        // 3. Embedded fallback
        this.data = this.getEmbeddedData();
    }

    groupCommitteeByYear(members) {
        // Handle both formats: flat array or already grouped
        if (!Array.isArray(members)) return members; // Already grouped

        const grouped = { '2026': [], '2025': [], '2024': [] };
        members.forEach(member => {
            const year = member.year || '2026';
            // Normalize member data to ensure 'position' field exists
            const normalizedMember = {
                ...member,
                position: member.position || member.title || member.positionId || 'Member',
                // Ensure ID is consistent for visibility matching
                id: member.id || `${(member.positionId || member.position || 'member').toLowerCase().replace(/\s+/g, '-')}-${year}`
            };
            if (grouped[year]) {
                grouped[year].push(normalizedMember);
            } else {
                grouped['2026'].push(normalizedMember); // fallback to current year
            }
        });
        return grouped;
    }

    getEmbeddedData() {
        // Embedded committee data with actual photos from assets
        // IDs must match admin panel default data for visibility controls to work
        // positionId format matches admin panel: president, vice-president, secretary, etc.
        const members2026 = [
            { id: 'president-2026', positionId: 'president', name: 'Braveen Thuraisingam', position: 'President', photo: '/assets/images/committee/braveen.png', year: '2026' },
            { id: 'vice-president-2026', positionId: 'vice-president', name: 'Divejikan Sivakumar', position: 'Vice President', photo: '/assets/images/committee/divejikan.png', year: '2026' },
            { id: 'secretary-2026', positionId: 'secretary', name: 'Dusheepan Tharmalingam', position: 'Secretary', photo: '/assets/images/committee/dusheepan.png', year: '2026' },
            { id: 'treasurer-2026', positionId: 'treasurer', name: 'Gohethan Rajaratnam', position: 'Treasurer', photo: '/assets/images/committee/gohethan.png', year: '2026' },
            { id: 'academic-secretary-2026', positionId: 'academic-secretary', name: 'Lenin Prabhakaran', position: 'Academic Secretary', photo: '/assets/images/committee/lenin.png', year: '2026' },
            { id: 'events-coordinator-2026', positionId: 'events-coordinator', name: 'Sangeetha Mahendran', position: 'Events Coordinator', photo: '/assets/images/committee/sangeetha.png', year: '2026' },
            { id: 'sports-secretary-2026', positionId: 'sports-secretary', name: 'Santhosh Kumar', position: 'Sports Secretary', photo: '/assets/images/committee/santhosh.png', year: '2026' },
            { id: 'media-secretary-2026', positionId: 'media-secretary', name: 'Sathurshan Kanesalingam', position: 'Media Secretary', photo: '/assets/images/committee/sathurshan.png', year: '2026' },
            { id: 'cultural-secretary-2026', positionId: 'cultural-secretary', name: 'Sriyathurshan Navaratnam', position: 'Cultural Secretary', photo: '/assets/images/committee/sriyathurshan.png', year: '2026' },
            { id: 'welfare-secretary-2026', positionId: 'welfare-secretary', name: 'Umasuthan Thavakumar', position: 'Welfare Secretary', photo: '/assets/images/committee/umasuthan.png', year: '2026' },
            { id: 'it-secretary-2026', positionId: 'it-secretary', name: 'Vaikunthan Sivanesan', position: 'IT Secretary', photo: '/assets/images/committee/vaikunthan.png', year: '2026' },
            { id: 'external-affairs-2026', positionId: 'external-affairs', name: 'Vishagan Tharmarajah', position: 'External Affairs', photo: '/assets/images/committee/vishagan.png', year: '2026' },
            { id: 'womens-representative-2026', positionId: 'womens-representative', name: 'Harini Rajendran', position: "Women's Representative", photo: '/assets/images/committee/harini.png', year: '2026' }
        ];

        const members2025 = [
            { id: 'president-2025', positionId: 'president', name: 'Arun Tharmalingam', position: 'President', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: 'vice-president-2025', positionId: 'vice-president', name: 'Priya Sivakumar', position: 'Vice President', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: 'secretary-2025', positionId: 'secretary', name: 'Kumar Rajaratnam', position: 'Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: 'treasurer-2025', positionId: 'treasurer', name: 'Devi Navaratnam', position: 'Treasurer', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: 'academic-secretary-2025', positionId: 'academic-secretary', name: 'Rajesh Kanesalingam', position: 'Academic Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: 'events-coordinator-2025', positionId: 'events-coordinator', name: 'Anjali Mahendran', position: 'Events Coordinator', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: 'sports-secretary-2025', positionId: 'sports-secretary', name: 'Suresh Kumar', position: 'Sports Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: 'media-secretary-2025', positionId: 'media-secretary', name: 'Meera Kanesalingam', position: 'Media Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: 'cultural-secretary-2025', positionId: 'cultural-secretary', name: 'Karthik Navaratnam', position: 'Cultural Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: 'welfare-secretary-2025', positionId: 'welfare-secretary', name: 'Lakshmi Thavakumar', position: 'Welfare Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: 'it-secretary-2025', positionId: 'it-secretary', name: 'Naveen Sivanesan', position: 'IT Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: 'external-affairs-2025', positionId: 'external-affairs', name: 'Divya Tharmarajah', position: 'External Affairs', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: 'womens-representative-2025', positionId: 'womens-representative', name: 'Shalini Rajendran', position: "Women's Representative", photo: '/assets/images/committee/placeholder.svg', year: '2025' }
        ];

        const members2024 = [
            { id: 'president-2024', positionId: 'president', name: 'Sivakumar Thuraisingam', position: 'President', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: 'vice-president-2024', positionId: 'vice-president', name: 'Ganeshan Sivakumar', position: 'Vice President', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: 'secretary-2024', positionId: 'secretary', name: 'Murugan Tharmalingam', position: 'Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: 'treasurer-2024', positionId: 'treasurer', name: 'Ravichandran Rajaratnam', position: 'Treasurer', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: 'academic-secretary-2024', positionId: 'academic-secretary', name: 'Balasubramaniam Prabhakaran', position: 'Academic Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: 'events-coordinator-2024', positionId: 'events-coordinator', name: 'Kamala Mahendran', position: 'Events Coordinator', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: 'sports-secretary-2024', positionId: 'sports-secretary', name: 'Ramesh Kumar', position: 'Sports Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: 'media-secretary-2024', positionId: 'media-secretary', name: 'Sivanesan Kanesalingam', position: 'Media Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: 'cultural-secretary-2024', positionId: 'cultural-secretary', name: 'Natarajan Navaratnam', position: 'Cultural Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: 'welfare-secretary-2024', positionId: 'welfare-secretary', name: 'Lakshmanan Thavakumar', position: 'Welfare Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: 'it-secretary-2024', positionId: 'it-secretary', name: 'Subramaniam Sivanesan', position: 'IT Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: 'external-affairs-2024', positionId: 'external-affairs', name: 'Parvathi Tharmarajah', position: 'External Affairs', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: 'womens-representative-2024', positionId: 'womens-representative', name: 'Saraswathi Rajendran', position: "Women's Representative", photo: '/assets/images/committee/placeholder.svg', year: '2024' }
        ];

        return {
            '2026': members2026,
            '2025': members2025,
            '2024': members2024
        };
    }

    renderCurrentYear() {
        const year = this.getCurrentYear();
        this.currentYear = year;

        // Update year display elements if they exist
        const yearDisplays = document.querySelectorAll('[data-committee-year], [data-committee-year-nav], [data-committee-year-footer]');
        yearDisplays.forEach(el => {
            el.textContent = year;
        });

        // Render committee members for current year
        this.render(year);
    }

    render(year, container = null) {
        console.log('CommitteeManager: render() called for year=', year);
        // Find the container for the specific year
        let targetContainer = container;
        if (!targetContainer) {
            const containerSelector = year === '2026' ? '[data-committee-container]' :
                                     year === '2025' ? '[data-committee-container-2025]' :
                                     '[data-committee-container-2024]';
            targetContainer = document.querySelector(containerSelector);
        }
        if (!targetContainer) targetContainer = this.containers[0];

        console.log('CommitteeManager: targetContainer=', targetContainer);

        const members = this.data[year] || [];
        console.log('CommitteeManager: members=', members);

        // Get visibility settings from localStorage
        const visibility = this.getVisibility('committee', {});

        // Filter members based on visibility
        const visibleMembers = members.filter(member => visibility[member.id] !== false);
        console.log('CommitteeManager: visibleMembers=', visibleMembers);

        if (visibleMembers.length === 0) {
            targetContainer.innerHTML = `
                <div class="committee-empty" style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--color-text-muted);">
                    <svg viewBox="0 0 24 24" width="64" height="64" style="margin: 0 auto 1rem; opacity: 0.3;" aria-hidden="true"><path fill="currentColor" d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
                    <h3>No committee members for ${year}</h3>
                    <p>Data will be available soon</p>
                </div>
            `;
            return;
        }

        targetContainer.innerHTML = visibleMembers.map((member, index) => {
            const photoUrl = Utils.sanitizeHTML(member.photo || '/assets/images/committee/placeholder.svg');
            const isPlaceholder = photoUrl.includes('placeholder');
            const initial = member.name ? member.name.charAt(0).toUpperCase() : '?';

            return `
            <article class="committee-member" style="animation-delay: ${index * 100}ms" data-animate="fade-up">
                <div class="member-avatar avatar avatar-lg avatar-ring">
                    <img src="${photoUrl}"
                         alt="${Utils.sanitizeHTML(member.name)}"
                         loading="lazy"
                         onerror="this.onerror=null; this.src='/assets/images/committee/placeholder.svg'; this.nextElementSibling?.style.setProperty('display', 'flex');"
                         style="${isPlaceholder ? 'display: none;' : ''}">
                    <span class="avatar-initial" style="${!isPlaceholder ? 'display: none;' : 'display: flex;'}">${initial}</span>
                </div>
                <h4 class="member-name">${Utils.sanitizeHTML(member.name)}</h4>
                <p class="member-role">${Utils.sanitizeHTML(member.position)}</p>
            </article>
        `;
        }).join('');
    }

    getVisibility(key, defaultValue = {}) {
        const stored = localStorage.getItem(`tdusa-visibility-${key}`);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch {
                return defaultValue;
            }
        }
        return defaultValue;
    }
}

// ============================================================================
// Monitoring Committee Manager
// ============================================================================
class MonitoringCommitteeManager {
    constructor() {
        this.containers = document.querySelectorAll('[data-monitoring-container], [data-monitoring-container-2025], [data-monitoring-container-2024]');
        this.currentYear = this.getCurrentYear();
        this.data = null;
        this.init();
    }

    getCurrentYear() {
        return localStorage.getItem('tdusa-committee-year') || '2026';
    }

    async init() {
        await this.loadData();
        this.renderCurrentYear();
        this.bindYearTabs();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === 'tdusa-monitoringCommittee' || e.key === 'tdusa-committee-year') {
                this.loadData().then(() => this.renderCurrentYear());
            }
        });
        // Listen for BroadcastChannel messages from admin panel (same-tab sync)
        this.setupBroadcastListener();
    }

    setupBroadcastListener() {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => {
                    const { key } = event.data;
                    if (key === 'monitoringCommittee' || key === 'committee-year') {
                        this.loadData().then(() => this.renderCurrentYear());
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    bindYearTabs() {
        const tabs = document.querySelectorAll('.committee-tab[data-committee-type="monitoring"]');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const year = tab.dataset.year;
                this.switchYear(year);
            });
        });
    }

    switchYear(year) {
        // Update active tab
        document.querySelectorAll('.committee-tab[data-committee-type="monitoring"]').forEach(t => {
            t.classList.toggle('active', t.dataset.year === year);
            t.setAttribute('aria-selected', t.dataset.year === year);
        });

        // Update tab panels
        document.querySelectorAll('[role="tabpanel"][id^="panel-mc-"]').forEach(panel => {
            panel.hidden = panel.id !== `panel-mc-${year}`;
        });

        // Update current year and render
        this.currentYear = year;
        this.render(year);
    }

    async loadData() {
        // 1. Check localStorage (admin panel data)
        const stored = localStorage.getItem('tdusa-monitoringCommittee');
        if (stored) {
            try {
                const rawData = JSON.parse(stored);
                this.data = this.groupMonitoringCommitteeByYear(rawData);
                return;
            } catch {
                // Invalid data, continue to fallback
            }
        }

        // 2. Try API
        try {
            const response = await fetch('/data/monitoring-committee.json');
            if (response.ok) {
                const rawData = await response.json();
                this.data = this.groupMonitoringCommitteeByYear(rawData);
                return;
            }
        } catch {
            // Network error, continue to fallback
        }

        // 3. Embedded fallback
        this.data = this.getEmbeddedData();
    }

    groupMonitoringCommitteeByYear(members) {
        if (!Array.isArray(members)) return members; // Already grouped

        const grouped = { '2026': [], '2025': [], '2024': [] };
        members.forEach(member => {
            const year = member.year || '2026';
            const normalizedMember = {
                ...member,
                position: member.position || member.title || member.positionId || 'Member',
                type: member.type || (member.positionId === 'auditor' ? 'auditor' : 'monitoring'),
                id: member.id || `${(member.positionId || member.position || 'member').toLowerCase().replace(/\s+/g, '-')}-${year}`
            };
            if (grouped[year]) {
                grouped[year].push(normalizedMember);
            } else {
                grouped['2026'].push(normalizedMember);
            }
        });
        return grouped;
    }

    getEmbeddedData() {
        const members2026 = [
            { id: 'mc-1-2026', name: '', position: 'Monitoring Committee Member 1', positionId: 'mc-1', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2026', visible: true },
            { id: 'mc-2-2026', name: '', position: 'Monitoring Committee Member 2', positionId: 'mc-2', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2026', visible: true },
            { id: 'mc-3-2026', name: '', position: 'Monitoring Committee Member 3', positionId: 'mc-3', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2026', visible: true },
            { id: 'mc-4-2026', name: '', position: 'Monitoring Committee Member 4', positionId: 'mc-4', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2026', visible: true },
            { id: 'mc-5-2026', name: '', position: 'Monitoring Committee Member 5', positionId: 'mc-5', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2026', visible: true },
            { id: 'mc-6-2026', name: '', position: 'Monitoring Committee Member 6', positionId: 'mc-6', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2026', visible: true },
            { id: 'mc-7-2026', name: '', position: 'Monitoring Committee Member 7', positionId: 'mc-7', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2026', visible: true },
            { id: 'mc-8-2026', name: '', position: 'Monitoring Committee Member 8', positionId: 'mc-8', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2026', visible: true },
            { id: 'mc-9-2026', name: '', position: 'Monitoring Committee Member 9', positionId: 'mc-9', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2026', visible: true },
            { id: 'auditor-2026', name: '', position: 'Auditor', positionId: 'auditor', type: 'auditor', photo: '/assets/images/committee/placeholder.svg', year: '2026', visible: true }
        ];

        const members2025 = [
            { id: 'mc-1-2025', name: '', position: 'Monitoring Committee Member 1', positionId: 'mc-1', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2025', visible: true },
            { id: 'mc-2-2025', name: '', position: 'Monitoring Committee Member 2', positionId: 'mc-2', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2025', visible: true },
            { id: 'mc-3-2025', name: '', position: 'Monitoring Committee Member 3', positionId: 'mc-3', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2025', visible: true },
            { id: 'mc-4-2025', name: '', position: 'Monitoring Committee Member 4', positionId: 'mc-4', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2025', visible: true },
            { id: 'mc-5-2025', name: '', position: 'Monitoring Committee Member 5', positionId: 'mc-5', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2025', visible: true },
            { id: 'mc-6-2025', name: '', position: 'Monitoring Committee Member 6', positionId: 'mc-6', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2025', visible: true },
            { id: 'mc-7-2025', name: '', position: 'Monitoring Committee Member 7', positionId: 'mc-7', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2025', visible: true },
            { id: 'mc-8-2025', name: '', position: 'Monitoring Committee Member 8', positionId: 'mc-8', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2025', visible: true },
            { id: 'mc-9-2025', name: '', position: 'Monitoring Committee Member 9', positionId: 'mc-9', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2025', visible: true },
            { id: 'auditor-2025', name: '', position: 'Auditor', positionId: 'auditor', type: 'auditor', photo: '/assets/images/committee/placeholder.svg', year: '2025', visible: true }
        ];

        const members2024 = [
            { id: 'mc-1-2024', name: '', position: 'Monitoring Committee Member 1', positionId: 'mc-1', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2024', visible: true },
            { id: 'mc-2-2024', name: '', position: 'Monitoring Committee Member 2', positionId: 'mc-2', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2024', visible: true },
            { id: 'mc-3-2024', name: '', position: 'Monitoring Committee Member 3', positionId: 'mc-3', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2024', visible: true },
            { id: 'mc-4-2024', name: '', position: 'Monitoring Committee Member 4', positionId: 'mc-4', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2024', visible: true },
            { id: 'mc-5-2024', name: '', position: 'Monitoring Committee Member 5', positionId: 'mc-5', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2024', visible: true },
            { id: 'mc-6-2024', name: '', position: 'Monitoring Committee Member 6', positionId: 'mc-6', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2024', visible: true },
            { id: 'mc-7-2024', name: '', position: 'Monitoring Committee Member 7', positionId: 'mc-7', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2024', visible: true },
            { id: 'mc-8-2024', name: '', position: 'Monitoring Committee Member 8', positionId: 'mc-8', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2024', visible: true },
            { id: 'mc-9-2024', name: '', position: 'Monitoring Committee Member 9', positionId: 'mc-9', type: 'monitoring', photo: '/assets/images/committee/placeholder.svg', year: '2024', visible: true },
            { id: 'auditor-2024', name: '', position: 'Auditor', positionId: 'auditor', type: 'auditor', photo: '/assets/images/committee/placeholder.svg', year: '2024', visible: true }
        ];

        return { '2026': members2026, '2025': members2025, '2024': members2024 };
    }

    getVisibility(key, defaultValue = {}) {
        const stored = localStorage.getItem(`tdusa-visibility-${key}`);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch {
                return defaultValue;
            }
        }
        return defaultValue;
    }

    render(year, container = null) {
        // Find the container for the specific year
        let targetContainer = container;
        if (!targetContainer) {
            const containerSelector = year === '2026' ? '[data-monitoring-container]' :
                                     year === '2025' ? '[data-monitoring-container-2025]' :
                                     '[data-monitoring-container-2024]';
            targetContainer = document.querySelector(containerSelector);
        }
        if (!targetContainer) targetContainer = this.containers[0];

        const members = this.data[year] || [];

        // Show all members (visibility controls removed per user request)
        const visibility = this.getVisibility('monitoringCommittee', {});
        const visibleMembers = members.filter(member => visibility[member.id] !== false);
        const displayMembers = visibleMembers.length > 0 ? visibleMembers : members;

        if (displayMembers.length === 0) {
            targetContainer.innerHTML = `
                <div class="committee-empty" style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--color-text-muted);">
                    <svg viewBox="0 0 24 24" width="64" height="64" style="margin: 0 auto 1rem; opacity: 0.3;" aria-hidden="true"><path fill="currentColor" d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
                    <h3>No monitoring committee members for ${year}</h3>
                    <p>Data will be available soon</p>
                </div>
            `;
            return;
        }

        targetContainer.innerHTML = displayMembers.map((member, index) => {
            const isAuditor = member.type === 'auditor';
            const typeClass = isAuditor ? 'type-auditor' : 'type-monitoring';
            const typeLabel = isAuditor ? 'Auditor' : 'Monitoring Committee';
            const photoUrl = Utils.sanitizeHTML(member.photo || '/assets/images/committee/placeholder.svg');
            const isPlaceholder = photoUrl.includes('placeholder');
            const initial = member.name ? member.name.charAt(0).toUpperCase() : '?';

            return `
                <article class="committee-member" style="animation-delay: ${index * 100}ms" data-animate="fade-up">
                    <div class="member-avatar avatar avatar-lg avatar-ring">
                        <img src="${photoUrl}"
                             alt="${Utils.sanitizeHTML(member.name || 'Vacant')}"
                             loading="lazy"
                             onerror="this.onerror=null; this.src='/assets/images/committee/placeholder.svg'; this.nextElementSibling?.style.setProperty('display', 'flex');"
                             style="${isPlaceholder ? 'display: none;' : ''}">
                        <span class="avatar-initial" style="${!isPlaceholder ? 'display: none;' : 'display: flex;'}">${initial}</span>
                    </div>
                    <h4 class="member-name">${Utils.sanitizeHTML(member.name || 'Vacant')}</h4>
                    <p class="member-role">${Utils.sanitizeHTML(member.position || member.title || 'Member')}</p>
                    <span class="type-badge ${typeClass}">${typeLabel}</span>
                </article>
            `;
        }).join('');
    }
}

// ============================================================================
// Events Manager - Vertical Timeline/Roadmap
// Shows 1994 founding at top, then events from 2019+ with photos
// ============================================================================
class EventsManager {
    constructor() {
        this.container = document.querySelector(CONFIG.selectors.eventsContainer);
        this.data = null;
        this.init();
    }

    async init() {
        await this.loadData();
        this.render();
        this.setupScrollAnimation();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === 'tdusa-events') {
                this.loadData().then(() => this.render());
            }
            if (e.key && e.key.startsWith('tdusa-visibility-')) {
                this.render();
            }
        });
        // Listen for BroadcastChannel messages from admin panel (same-tab sync)
        this.setupBroadcastListener();
    }

    setupBroadcastListener() {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => {
                    const { key } = event.data;
                    if (key === 'events') {
                        this.loadData().then(() => this.render());
                    }
                    if (key && key.startsWith('visibility-')) {
                        this.render();
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    async loadData() {
        // 1. Check localStorage (admin panel data)
        const stored = localStorage.getItem('tdusa-events');
        if (stored) {
            try {
                this.data = JSON.parse(stored);
                return;
            } catch {
                // Invalid data, continue to fallback
            }
        }

        // 2. Try API
        try {
            const response = await fetch(CONFIG.api.eventsEndpoint);
            if (response.ok) {
                this.data = await response.json();
                return;
            }
        } catch {
            // Network error, continue to fallback
        }

        // 3. Embedded fallback
        this.data = this.getEmbeddedData();
    }

    getEmbeddedData() {
        return [
            {
                id: 1,
                title: 'TDUSA Pilot Exam 2025',
                category: 'pilot',
                date: '2025-08-15',
                description: 'Annual pilot examination for A/L students across Trincomalee District',
                image: '/assets/images/events/pilot-exam-2025.jpg',
                gallery: [
                    '/assets/images/events/pilot-1.jpg',
                    '/assets/images/events/pilot-2.jpg',
                    '/assets/images/events/pilot-3.jpg'
                ]
            },
            {
                id: 2,
                title: 'Leadership Workshop 2025',
                category: 'academic',
                date: '2025-06-20',
                description: 'Three-day leadership development workshop with industry experts',
                image: '/assets/images/events/leadership-2025.jpg',
                gallery: [
                    '/assets/images/events/leadership-1.jpg',
                    '/assets/images/events/leadership-2.jpg'
                ]
            },
            {
                id: 3,
                title: 'Cultural Night 2025',
                category: 'social',
                date: '2025-04-12',
                description: 'Celebration of Trincomalee heritage with music, dance, and food',
                image: '/assets/images/events/cultural-2025.jpg',
                gallery: [
                    '/assets/images/events/cultural-1.jpg',
                    '/assets/images/events/cultural-2.jpg',
                    '/assets/images/events/cultural-3.jpg'
                ]
            },
            {
                id: 4,
                title: 'Blood Donation Drive 2025',
                category: 'service',
                date: '2025-03-08',
                description: 'Community service blood donation campaign at Trincomalee Hospital',
                image: '/assets/images/events/blood-donation-2025.jpg',
                gallery: [
                    '/assets/images/events/blood-1.jpg',
                    '/assets/images/events/blood-2.jpg'
                ]
            },
            {
                id: 5,
                title: 'Career Guidance Fair 2024',
                category: 'academic',
                date: '2024-11-25',
                description: 'University and career guidance fair with 20+ institutions',
                image: '/assets/images/events/career-fair-2024.jpg',
                gallery: []
            },
            {
                id: 6,
                title: 'Annual General Meeting 2024',
                category: 'academic',
                date: '2024-09-15',
                description: 'AGM with election of new committee members for 2025',
                image: '/assets/images/events/agm-2024.jpg',
                gallery: []
            },
            {
                id: 7,
                title: 'TDUSA Sports Tournament 2024',
                category: 'social',
                date: '2024-07-20',
                description: 'Inter-university sports tournament - cricket, football, volleyball',
                image: '/assets/images/events/sports-2024.jpg',
                gallery: [
                    '/assets/images/events/sports-1.jpg',
                    '/assets/images/events/sports-2.jpg'
                ]
            },
            {
                id: 8,
                title: 'Environmental Cleanup 2024',
                category: 'service',
                date: '2024-05-05',
                description: 'Beach cleanup at Nilaveli and Uppuveli beaches',
                image: '/assets/images/events/cleanup-2024.jpg',
                gallery: []
            }
        ];
    }

    render() {
        if (!this.container) return;

        // Get visibility settings from localStorage
        const visibility = this.getVisibility('events', {});

        // Filter by visibility
        const visibleEvents = this.data.filter(event => visibility[event.id] !== false);

        // Sort events by date descending (newest first)
        const sortedEvents = [...visibleEvents].sort((a, b) => new Date(b.date) - new Date(a.date));

        // Build timeline HTML
        // Start with founding entry (1994)
        let html = `
            <div class="timeline-founding" data-animate="fade-up">
                <div class="timeline-founding-icon">
                    <svg viewBox="0 0 24 24" width="36" height="36" aria-hidden="true"><path fill="currentColor" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                </div>
                <div class="timeline-founding-year">1994</div>
                <h2 class="timeline-founding-title">TDUSA Founded</h2>
                <p class="timeline-founding-description">Trincomalee District University Students' Association was established with a vision to empower students and uplift educational standards across the district.</p>
            </div>
            <div class="timeline" role="list" aria-label="TDUSA Events Timeline">
        `;

        // Add events as timeline items
        sortedEvents.forEach((event, index) => {
            const year = new Date(event.date).getFullYear();
            const hasImage = event.image && event.image.trim() !== '';
            const imageClass = hasImage ? 'has-image' : '';

            html += `
                <article class="timeline-item" role="listitem" style="animation-delay: ${index * 150}ms" data-animate="fade-up">
                    <div class="timeline-marker" aria-hidden="true"></div>
                    <div class="timeline-year" aria-hidden="true">${year}</div>
                    <div class="timeline-content ${imageClass}">
                        ${hasImage ? `
                            <div class="timeline-image">
                                <img src="${Utils.sanitizeHTML(event.image)}"
                                     alt="${Utils.sanitizeHTML(event.title)}"
                                     loading="lazy"
                                     onerror="this.style.display='none'; this.parentElement.style.display='none';">
                            </div>
                        ` : ''}
                        <div class="timeline-header">
                            <h3 class="timeline-title">${Utils.sanitizeHTML(event.title)}</h3>
                            <span class="timeline-category ${event.category}">${this.formatCategory(event.category)}</span>
                        </div>
                        <div class="timeline-date">
                            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>
                            ${Utils.formatDate(event.date)}
                        </div>
                        <p class="timeline-description">${Utils.sanitizeHTML(event.description)}</p>
                    </div>
                </article>
            `;
        });

        html += `
            </div>
            <div class="timeline-scroll-indicator" aria-hidden="true">
                <p>Scroll to explore our journey</p>
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
            </div>
        `;

        this.container.innerHTML = html;
    }

    setupScrollAnimation() {
        // IntersectionObserver for timeline items
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observe timeline items after render
        setTimeout(() => {
            this.container.querySelectorAll('.timeline-item').forEach(item => {
                observer.observe(item);
            });
        }, 100);
    }

    getVisibility(key, defaultValue = {}) {
        const stored = localStorage.getItem(`tdusa-visibility-${key}`);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch {
                return defaultValue;
            }
        }
        return defaultValue;
    }

    formatCategory(category) {
        const categories = {
            pilot: 'Pilot Exam',
            academic: 'Academic',
            social: 'Social & Cultural',
            service: 'Community Service'
        };
        return categories[category] || category;
    }
}

// ============================================================================
// Gallery Manager
// ============================================================================
class GalleryManager {
    constructor() {
        this.container = document.querySelector(CONFIG.selectors.gallery);
        this.data = null;
        this.init();
    }

    async init() {
        await this.loadData();
        this.render();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === 'tdusa-gallery') {
                this.loadData().then(() => this.render());
            }
            if (e.key && e.key.startsWith('tdusa-visibility-')) {
                this.render();
            }
        });
        // Listen for BroadcastChannel messages from admin panel (same-tab sync)
        this.setupBroadcastListener();
    }

    setupBroadcastListener() {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => {
                    const { key } = event.data;
                    if (key === 'gallery') {
                        this.loadData().then(() => this.render());
                    }
                    if (key && key.startsWith('visibility-')) {
                        this.render();
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    async loadData() {
        // 1. Check localStorage (admin panel data)
        const stored = localStorage.getItem('tdusa-gallery');
        if (stored) {
            try {
                this.data = JSON.parse(stored);
                return;
            } catch {
                // Invalid data, continue to fallback
            }
        }

        // 2. Try API
        try {
            const response = await fetch(CONFIG.api.galleryEndpoint);
            if (response.ok) {
                this.data = await response.json();
                return;
            }
        } catch {
            // Network error, continue to fallback
        }

        // 3. Embedded fallback
        this.data = this.getEmbeddedData();
    }

    getEmbeddedData() {
        // IDs must match admin panel default data for visibility controls to work
        // Admin panel uses 'image' field, main website uses 'src' - handle both in render()
        return [
            { id: '1', src: '/assets/images/moments/moment-1.jpg', caption: 'TDUSA Annual Conference 2025' },
            { id: '2', src: '/assets/images/moments/moment-2.jpg', caption: 'Leadership Workshop Participants' },
            { id: '3', src: '/assets/images/moments/moment-3.jpg', caption: 'Cultural Night Performance' },
            { id: '4', src: '/assets/images/moments/moment-4.jpg', caption: 'Blood Donation Drive' },
            { id: '5', src: '/assets/images/moments/moment-5.jpg', caption: 'Sports Tournament Winners' },
            { id: '6', src: '/assets/images/moments/moment-6.jpg', caption: 'Beach Cleanup Volunteers' },
            { id: '7', src: '/assets/images/moments/moment-7.jpg', caption: 'Career Fair Networking' },
            { id: '8', src: '/assets/images/moments/moment-8.jpg', caption: 'Committee Meeting 2025' },
            { id: '9', src: '/assets/images/moments/moment-9.jpg', caption: 'Alumni Reunion 2024' },
            { id: '10', src: '/assets/images/moments/moment-10.jpg', caption: 'Pilot Exam Preparation Session' },
            { id: '11', src: '/assets/images/moments/moment-11.jpg', caption: 'Community Service Project' },
            { id: '12', src: '/assets/images/moments/moment-12.jpg', caption: 'Graduation Celebration' }
        ];
    }

    render() {
        if (!this.container) return;

        // Get visibility settings from localStorage
        const visibility = this.getVisibility('gallery', {});

        // Filter by visibility (using index as ID if no explicit ID)
        const visibleItems = this.data.filter((item, index) => visibility[item.id || index] !== false);

        if (visibleItems.length === 0) {
            this.container.innerHTML = `
                <div class="gallery-empty" style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--color-text-muted);">
                    <svg viewBox="0 0 24 24" width="64" height="64" style="margin: 0 auto 1rem; opacity: 0.3;" aria-hidden="true"><path fill="currentColor" d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>
                    <h3>No gallery images</h3>
                    <p>No images available</p>
                </div>
            `;
            return;
        }

        // Handle both 'src' (embedded) and 'image' (admin panel) fields
        this.container.innerHTML = visibleItems.map((item, index) => {
            const imageSrc = item.src || item.image || '';
            return `
            <figure class="gallery-item" role="listitem" style="animation-delay: ${index * 50}ms" data-animate="fade-up">
                <img src="${Utils.sanitizeHTML(imageSrc)}"
                     alt="${Utils.sanitizeHTML(item.caption)}"
                     loading="lazy"
                     onerror="this.src='/assets/images/moments/placeholder.svg'">
                <figcaption class="gallery-overlay">
                    <span class="gallery-title">${Utils.sanitizeHTML(item.caption)}</span>
                </figcaption>
            </figure>
        `;
        }).join('');

        // Add click to view full size
        this.container.querySelectorAll('.gallery-item').forEach(item => {
            item.addEventListener('click', () => this.openLightbox(item));
        });
    }

    getVisibility(key, defaultValue = {}) {
        const stored = localStorage.getItem(`tdusa-visibility-${key}`);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch {
                return defaultValue;
            }
        }
        return defaultValue;
    }

    openLightbox(item) {
        const img = item.querySelector('img');
        const caption = item.querySelector('.gallery-title')?.textContent || '';

        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-backdrop" data-close></div>
            <div class="lightbox-content" role="dialog" aria-modal="true" aria-label="${Utils.sanitizeHTML(caption)}">
                <button class="lightbox-close" aria-label="Close" data-close>
                    <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                </button>
                <img src="${img.src}" alt="${Utils.sanitizeHTML(caption)}">
                <figcaption class="lightbox-caption">${Utils.sanitizeHTML(caption)}</figcaption>
            </div>
        `;

        // Add lightbox styles if not present
        if (!document.getElementById('lightbox-styles')) {
            const style = document.createElement('style');
            style.id = 'lightbox-styles';
            style.textContent = `
                .lightbox {
                    position: fixed;
                    inset: 0;
                    z-index: 1000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem;
                    animation: fadeIn 0.3s ease-out;
                    touch-action: pan-y; /* Allow vertical scroll on mobile */
                }
                .lightbox-backdrop {
                    position: absolute;
                    inset: 0;
                    background: rgba(0,0,0,0.95);
                }
                .lightbox-content {
                    position: relative;
                    max-width: 90vw;
                    max-height: 90vh;
                    text-align: center;
                }
                .lightbox-content img {
                    max-width: 100%;
                    max-height: 80vh;
                    border-radius: var(--radius-md);
                    box-shadow: var(--shadow-xl);
                }
                .lightbox-close {
                    position: absolute;
                    top: -50px;
                    right: 0;
                    width: 44px;
                    height: 44px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    background: rgba(255,255,255,0.1);
                    border-radius: 50%;
                    backdrop-filter: blur(10px);
                }
                .lightbox-close:hover { background: rgba(255,255,255,0.2); }
                .lightbox-caption {
                    margin-top: 1rem;
                    color: white;
                    font-size: 1rem;
                }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';

        // Track current lightbox for touch swipe support
        window.currentGalleryLightbox = lightbox;

        const closeLightbox = () => {
            lightbox.style.animation = 'fadeIn 0.3s ease-out reverse';
            setTimeout(() => {
                lightbox.remove();
                document.body.style.overflow = '';
                window.currentGalleryLightbox = null;
            }, 300);
        };

        lightbox.querySelectorAll('[data-close]').forEach(el => {
            el.addEventListener('click', closeLightbox);
        });

        document.addEventListener('keydown', function handleKeydown(e) {
            if (e.key === 'Escape') {
                closeLightbox();
                document.removeEventListener('keydown', handleKeydown);
            }
        });

        // Prevent touch events on lightbox content from bubbling to gallery
        lightbox.querySelector('.lightbox-content')?.addEventListener('touchstart', (e) => {
            e.stopPropagation();
        }, { passive: true });
    }
}

// ============================================================================
// Content Manager (reads dynamic content from admin panel)
// ============================================================================
class ContentManager {
    constructor() {
        this.init();
    }

    init() {
        this.applyContent();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === 'tdusa-content') {
                this.applyContent();
            }
        });
        // Listen for BroadcastChannel messages from admin panel (same-tab sync)
        this.setupBroadcastListener();
    }

    setupBroadcastListener() {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => {
                    const { key } = event.data;
                    if (key === 'content') {
                        this.applyContent();
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    applyContent() {
        let content;
        const stored = localStorage.getItem('tdusa-content');

        // Handle case where stored value is the string "undefined"
        if (stored && stored !== 'undefined') {
            try {
                content = JSON.parse(stored);
            } catch (e) {
                console.warn('Failed to parse stored content, using defaults:', e);
                content = CONFIG.defaultData.content;
            }
        } else {
            // Use default data if nothing in localStorage or value is "undefined"
            content = CONFIG.defaultData.content;
        }

        // Hero section
        if (content.hero) {
            this.updateHero(content.hero);
        }

        // Pilot exam year
        if (content.pilotExam && content.pilotExam.year) {
            this.updatePilotExamYear(content.pilotExam.year);
        }
    }

    updateHero(hero) {
        const badge = document.querySelector('.hero-badge');
        if (badge && hero.badge) {
            badge.innerHTML = `<span class="badge-dot" aria-hidden="true"></span>${Utils.sanitizeHTML(hero.badge)}`;
        }

        const title = document.getElementById('hero-title');
        if (title && hero.title) {
            // Safely render title with line breaks: split by \n, sanitize each line, join with <br>
            const lines = hero.title.split('\n');
            title.innerHTML = lines.map(line => Utils.sanitizeHTML(line)).join('<br>');
        }

        const subtitle = document.querySelector('.hero-subtitle');
        if (subtitle && hero.subtitle) {
            subtitle.textContent = Utils.sanitizeHTML(hero.subtitle);
        }

        const btnPrimary = document.getElementById('check-results-btn');
        if (btnPrimary && hero.btnPrimary) {
            btnPrimary.innerHTML = `<span>${Utils.sanitizeHTML(hero.btnPrimary)}</span><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M9 11l3 3L22 4"/></svg>`;
        }

        const btnSecondary = document.querySelector('.hero-actions .btn-outline');
        if (btnSecondary && hero.btnSecondary) {
            btnSecondary.innerHTML = `<span>${Utils.sanitizeHTML(hero.btnSecondary)}</span><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M5 12h14M12 5l7 7-7 7"/></svg>`;
        }
    }

    updatePilotExamYear(year) {
        const yearDisplays = document.querySelectorAll('[data-pilot-exam-year]');
        yearDisplays.forEach(el => {
            el.textContent = year;
        });
    }
}

// ============================================================================
// Section Visibility Manager
// ============================================================================
class SectionVisibilityManager {
    constructor() {
        this.init();
    }

    init() {
        this.applySectionVisibility();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key && e.key.startsWith('tdusa-visibility-')) {
                this.applySectionVisibility();
            }
        });
        // Listen for BroadcastChannel messages from admin panel (same-tab sync)
        this.setupBroadcastListener();
    }

    setupBroadcastListener() {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => {
                    const { key } = event.data;
                    if (key && key.startsWith('visibility-')) {
                        this.applySectionVisibility();
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    getVisibility(key, defaultValue = {}) {
        const stored = localStorage.getItem(`tdusa-visibility-${key}`);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch {
                return defaultValue;
            }
        }
        return defaultValue;
    }

    applySectionVisibility() {
        const visibility = this.getVisibility('sections', {});

        // Map section keys to section IDs
        const sectionMap = {
            'hero': 'hero',
            'about': 'about',
            'committee': 'committee',
            'events': 'events',
            'pilot-exam': 'pilot-exam',
            'contact': 'contact'
        };

        Object.entries(sectionMap).forEach(([key, sectionId]) => {
            const section = document.getElementById(sectionId);
            if (section) {
                const isVisible = visibility[key] !== false;
                section.hidden = !isVisible;
                section.style.display = isVisible ? '' : 'none';
            }
        });

        // Also handle pilot exam section visibility from pilotExam visibility
        const pilotExamVisibility = this.getVisibility('pilotExam', {});
        const pilotExamSection = document.getElementById('pilot-exam');
        if (pilotExamSection) {
            const isVisible = pilotExamVisibility.section !== false;
            pilotExamSection.hidden = !isVisible;
            pilotExamSection.style.display = isVisible ? '' : 'none';
        }
    }
}

// ============================================================================
// Pilot Exam Results Manager (Enhanced with Stream Selection)
// ============================================================================
class PilotExamManager {
    constructor() {
        this.form = document.querySelector(CONFIG.selectors.pilotExamForm);
        this.resultContainer = document.querySelector(CONFIG.selectors.pilotExamResult);
        this.indexInput = document.querySelector(CONFIG.selectors.indexNumberInput);
        this.streamSelect = document.getElementById('exam-stream');
        this.checkBtn = document.querySelector(CONFIG.selectors.checkResultsBtn);
        this.resultModal = document.querySelector(CONFIG.selectors.resultModal);
        this.modalBody = document.querySelector(CONFIG.selectors.modalBody);
        this.modalCloseBtns = document.querySelectorAll(CONFIG.selectors.modalClose);
        this.data = null;
        this.cache = new Map();
        this.currentStream = 'Bio'; // Default stream
        this.init();
    }

    async init() {
        await this.loadData();
        this.updateExamYearDisplay();
        this.bindEvents();
        this.checkSectionVisibility();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === 'tdusa-pilot-exam' || e.key === 'tdusa-pilot-exam-year') {
                this.loadData().then(() => {
                    this.updateExamYearDisplay();
                    this.checkSectionVisibility();
                });
            }
            if (e.key && e.key.startsWith('tdusa-visibility-')) {
                this.checkSectionVisibility();
            }
        });
        // Listen for BroadcastChannel messages from admin panel (same-tab sync)
        this.setupBroadcastListener();
    }

    setupBroadcastListener() {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => {
                    const { key } = event.data;
                    if (key === 'pilotExam' || key === 'pilot-exam-year') {
                        this.loadData().then(() => {
                            this.updateExamYearDisplay();
                            this.checkSectionVisibility();
                        });
                    }
                    if (key && key.startsWith('visibility-')) {
                        this.checkSectionVisibility();
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    checkSectionVisibility() {
        const pilotExamSection = document.getElementById('pilot-exam');
        if (pilotExamSection) {
            const visibility = this.getVisibility('pilotExam', {});
            const isVisible = visibility.section !== false;
            pilotExamSection.hidden = !isVisible;
            pilotExamSection.style.display = isVisible ? '' : 'none';
        }
    }

    getVisibility(key, defaultValue = {}) {
        const stored = localStorage.getItem(`tdusa-visibility-${key}`);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch {
                return defaultValue;
            }
        }
        return defaultValue;
    }

    updateExamYearDisplay() {
        // Read exam year from localStorage (set by admin panel)
        // Default to latest exam year in data or current year
        let examYear = localStorage.getItem('tdusa-pilot-exam-year');

        if (!examYear && this.data) {
            // Try to get year from data (examYear field)
            const entries = Object.values(this.data);
            if (entries.length > 0 && entries[0].examYear) {
                examYear = entries[0].examYear;
            } else {
                examYear = new Date().getFullYear().toString();
            }
        } else if (!examYear) {
            examYear = new Date().getFullYear().toString();
        }

        const yearDisplays = document.querySelectorAll('[data-pilot-exam-year]');
        yearDisplays.forEach(el => {
            el.textContent = examYear;
        });
    }

    // ============================================================================
    // Stream Configuration Methods (TDUSApre style)
    // ============================================================================

    /**
     * Get stream configuration
     * @returns {Object} Stream configuration object
     */
    getStreamConfig() {
        return STREAM_CONFIG;
    }

    /**
     * Get subjects for a specific stream
     * @param {string} streamKey - Stream key (e.g., 'Bio', 'Maths', 'Commerce')
     * @returns {Array} Array of subject names
     */
    getSubjectsForStream(streamKey) {
        const config = STREAM_CONFIG[streamKey];
        return config ? config.subjects : [];
    }

    /**
     * Get subject codes for a specific stream
     * @param {string} streamKey - Stream key
     * @returns {Array} Array of subject codes
     */
    getSubjectCodesForStream(streamKey) {
        const config = STREAM_CONFIG[streamKey];
        return config ? config.subjectCodes : [];
    }

    /**
     * Get stream color for theming
     * @param {string} streamKey - Stream key
     * @returns {string} Hex color
     */
    getStreamColor(streamKey) {
        const config = STREAM_CONFIG[streamKey];
        return config ? config.color : '#0553f1';
    }

    // ============================================================================
    // Modal Management Methods (TDUSApre Material-UI Dialog style)
    // ============================================================================

    /**
     * Open modal with stream selection form (for Hero/Nav buttons)
     */
    openModalWithForm() {
        if (!this.resultModal || !this.modalBody) return;

        // Get exam year
        let examYear = localStorage.getItem('tdusa-pilot-exam-year') || new Date().getFullYear().toString();

        // Build stream selector form
        const streamOptions = Object.entries(STREAM_CONFIG).map(([key, config]) =>
            `<option value="${key}">${config.name}</option>`
        ).join('');

        this.modalBody.innerHTML = `
            <div class="stream-selector-form" id="stream-selector-form">
                <div class="modal-result-header">
                    <h4>TDUSA Pilot Exam ${examYear}</h4>
                    <p>Select your stream and enter your index number to view results</p>
                </div>
                <form id="modal-stream-form" novalidate>
                    <div class="form-group">
                        <label for="modal-exam-stream">Stream <span class="required" aria-hidden="true">*</span></label>
                        <select id="modal-exam-stream" name="examStream" required>
                            <option value="">Select your stream</option>
                            ${streamOptions}
                        </select>
                        <span class="form-error" aria-live="polite"></span>
                    </div>
                    <div class="form-group">
                        <label for="modal-index-number">Index Number <span class="required" aria-hidden="true">*</span></label>
                        <input type="text" id="modal-index-number" name="indexNumber" required inputmode="numeric" pattern="[0-9]*" autocomplete="one-time-code" placeholder="Enter your index number (e.g., 20251234)">
                        <span class="form-error" aria-live="polite"></span>
                    </div>
                    <button type="submit" class="btn btn-primary btn-lg btn-full"><span>Check Results</span><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M9 11l3 3L22 4"/></svg></button>
                </form>
            </div>
        `;

        // Bind form submission
        const form = this.modalBody.querySelector('#modal-stream-form');
        if (form) {
            form.addEventListener('submit', (e) => this.handleModalSubmit(e));
        }

        // Real-time error clearing for modal form
        const modalStreamSelect = this.modalBody.querySelector('#modal-exam-stream');
        const modalIndexInput = this.modalBody.querySelector('#modal-index-number');
        if (modalStreamSelect) {
            modalStreamSelect.addEventListener('change', () => this.clearError(modalStreamSelect));
        }
        if (modalIndexInput) {
            modalIndexInput.addEventListener('input', () => this.clearError(modalIndexInput));
        }

        // Show modal
        this.resultModal.hidden = false;
        document.body.style.overflow = 'hidden';

        // Focus first input
        setTimeout(() => {
            const streamSelect = this.modalBody.querySelector('#modal-exam-stream');
            streamSelect?.focus();
        }, 100);
    }

    /**
     * Handle modal form submission
     * @param {Event} e - Submit event
     */
    handleModalSubmit(e) {
        e.preventDefault();

        const form = e.target;
        const streamSelect = form.querySelector('#modal-exam-stream');
        const indexInput = form.querySelector('#modal-index-number');

        const stream = streamSelect?.value;
        const indexNumber = indexInput?.value?.trim();

        // Validate
        if (!stream) {
            this.showError(streamSelect, 'Please select your stream');
            return;
        }
        if (!indexNumber) {
            this.showError(indexInput, 'Please enter your index number');
            return;
        }

        this.clearError(streamSelect);
        this.clearError(indexInput);

        // Set current stream and lookup
        this.currentStream = stream;
        this.lookupResult(indexNumber, stream);
    }

    /**
     * Reset modal back to stream selection form
     */
    resetModalToForm() {
        this.openModalWithForm();
    }

    // ============================================================================
    // Data Loading & Lookup
    // ============================================================================

    async loadData() {
        // 1. Check localStorage (admin panel data) - primary source
        const stored = localStorage.getItem('tdusa-pilot-exam');
        if (stored) {
            try {
                this.data = JSON.parse(stored);
                // Update cache
                localStorage.setItem(CONFIG.storage.pilotExamCache, JSON.stringify({
                    data: this.data,
                    timestamp: Date.now()
                }));
                return;
            } catch {
                // Invalid data, continue to fallback
            }
        }

        // 2. Check cache
        try {
            const cached = localStorage.getItem(CONFIG.storage.pilotExamCache);
            if (cached) {
                const { data, timestamp } = JSON.parse(cached);
                if (Date.now() - timestamp < 24 * 60 * 60 * 1000) {
                    this.data = data;
                    return;
                }
            }
        } catch {
            // Invalid cache, continue
        }

        // 3. Try API
        try {
            const response = await fetch(CONFIG.api.pilotExamEndpoint);
            if (response.ok) {
                this.data = await response.json();
                localStorage.setItem(CONFIG.storage.pilotExamCache, JSON.stringify({
                    data: this.data,
                    timestamp: Date.now()
                }));
                return;
            }
        } catch {
            // Network error, continue to fallback
        }

        // 4. Embedded fallback
        this.data = this.getEmbeddedData();
    }

    getEmbeddedData() {
        // Sample pilot exam results data - stream-specific
        // In production, this would come from an Excel sheet uploaded via admin panel
        return {
            // Biology stream
            "20251234": { stream: 'Bio', biology: 85, physics: 78, chemistry: 92, zscore: 1.847, rank: 12, examYear: '2025' },
            "20251235": { stream: 'Bio', biology: 92, physics: 88, chemistry: 85, zscore: 2.103, rank: 5, examYear: '2025' },
            "20251236": { stream: 'Bio', biology: 78, physics: 82, chemistry: 75, zscore: 0.923, rank: 45, examYear: '2025' },
            "20251237": { stream: 'Bio', biology: 88, physics: 91, chemistry: 89, zscore: 2.341, rank: 3, examYear: '2025' },
            "20251238": { stream: 'Bio', biology: 72, physics: 68, chemistry: 70, zscore: 0.456, rank: 78, examYear: '2025' },
            "20251239": { stream: 'Bio', biology: 95, physics: 94, chemistry: 96, zscore: 2.876, rank: 1, examYear: '2025' },
            "20251240": { stream: 'Bio', biology: 81, physics: 79, chemistry: 83, zscore: 1.234, rank: 28, examYear: '2025' },
            "20251241": { stream: 'Bio', biology: 69, physics: 71, chemistry: 65, zscore: 0.123, rank: 112, examYear: '2025' },
            "20251242": { stream: 'Bio', biology: 87, physics: 85, chemistry: 90, zscore: 2.012, rank: 8, examYear: '2025' },
            "20251243": { stream: 'Bio', biology: 76, physics: 74, chemistry: 78, zscore: 0.678, rank: 62, examYear: '2025' },

            // Physical Science stream
            "20252234": { stream: 'Maths', maths: 85, physics: 78, chemistry: 92, zscore: 1.847, rank: 12, examYear: '2025' },
            "20252235": { stream: 'Maths', maths: 92, physics: 88, chemistry: 85, zscore: 2.103, rank: 5, examYear: '2025' },
            "20252236": { stream: 'Maths', maths: 78, physics: 82, chemistry: 75, zscore: 0.923, rank: 45, examYear: '2025' },
            "20252237": { stream: 'Maths', maths: 88, physics: 91, chemistry: 89, zscore: 2.341, rank: 3, examYear: '2025' },
            "20252238": { stream: 'Maths', maths: 72, physics: 68, chemistry: 70, zscore: 0.456, rank: 78, examYear: '2025' },
            "20252239": { stream: 'Maths', maths: 95, physics: 94, chemistry: 96, zscore: 2.876, rank: 1, examYear: '2025' },
            "20252240": { stream: 'Maths', maths: 81, physics: 79, chemistry: 83, zscore: 1.234, rank: 28, examYear: '2025' },
            "20252241": { stream: 'Maths', maths: 69, physics: 71, chemistry: 65, zscore: 0.123, rank: 112, examYear: '2025' },
            "20252242": { stream: 'Maths', maths: 87, physics: 85, chemistry: 90, zscore: 2.012, rank: 8, examYear: '2025' },
            "20252243": { stream: 'Maths', maths: 76, physics: 74, chemistry: 78, zscore: 0.678, rank: 62, examYear: '2025' },

            // Commerce stream
            "20253234": { stream: 'Commerce', business: 85, accounting: 78, economics: 92, zscore: 1.847, rank: 12, examYear: '2025' },
            "20253235": { stream: 'Commerce', business: 92, accounting: 88, economics: 85, zscore: 2.103, rank: 5, examYear: '2025' },
            "20253236": { stream: 'Commerce', business: 78, accounting: 82, economics: 75, zscore: 0.923, rank: 45, examYear: '2025' },
            "20253237": { stream: 'Commerce', business: 88, accounting: 91, economics: 89, zscore: 2.341, rank: 3, examYear: '2025' },
            "20253238": { stream: 'Commerce', business: 72, accounting: 68, economics: 70, zscore: 0.456, rank: 78, examYear: '2025' },
            "20253239": { stream: 'Commerce', business: 95, accounting: 94, economics: 96, zscore: 2.876, rank: 1, examYear: '2025' },

            // Bio Technology stream
            "20254234": { stream: 'BioTechnology', biology: 85, chemistry: 78, biotechnology: 92, zscore: 1.847, rank: 12, examYear: '2025' },
            "20254235": { stream: 'BioTechnology', biology: 92, chemistry: 88, biotechnology: 85, zscore: 2.103, rank: 5, examYear: '2025' },

            // Engineering Technology stream
            "20255234": { stream: 'ETechnology', engineering: 85, science: 78, maths: 92, zscore: 1.847, rank: 12, examYear: '2025' },
            "20255235": { stream: 'ETechnology', engineering: 92, science: 88, maths: 85, zscore: 2.103, rank: 5, examYear: '2025' },

            // Arts stream
            "20256234": { stream: 'Arts', logic: 85, political: 78, geography: 92, zscore: 1.847, rank: 12, examYear: '2025' },
            "20256235": { stream: 'Arts', logic: 92, political: 88, geography: 85, zscore: 2.103, rank: 5, examYear: '2025' }
        };
    }

    bindEvents() {
        // Form submission (main page form)
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }

        // Clear error on input for main page form
        if (this.indexInput) {
            this.indexInput.addEventListener('input', () => this.clearError(this.indexInput));
        }

        // Stream select change
        if (this.streamSelect) {
            this.streamSelect.addEventListener('change', (e) => {
                this.currentStream = e.target.value;
                this.clearError(this.streamSelect);
            });
        }

        // Check results button in hero
        if (this.checkBtn) {
            this.checkBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.openModalWithForm();
            });
        }

        // Modal close
        this.modalCloseBtns.forEach(btn => {
            btn.addEventListener('click', () => this.closeModal());
        });

        // Close on backdrop click
        if (this.resultModal) {
            this.resultModal.querySelector('.modal-backdrop')?.addEventListener('click', () => this.closeModal());
        }

        // Close on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.resultModal && !this.resultModal.hidden) {
                this.closeModal();
            }
        });
    }

    handleSubmit(e) {
        e.preventDefault();

        const indexNumber = this.indexInput?.value?.trim();
        const stream = this.streamSelect?.value || this.currentStream;

        if (!indexNumber) {
            this.showError(this.indexInput, 'Please enter your index number');
            return;
        }

        this.clearError(this.indexInput);
        this.lookupResult(indexNumber, stream);
    }

    lookupResult(indexNumber, stream = this.currentStream) {
        // Show loading state
        const submitBtn = this.form?.querySelector('button[type="submit"]') ||
                          this.modalBody?.querySelector('button[type="submit"]');
        const originalText = submitBtn?.innerHTML;
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <span class="spinner" style="width: 20px; height: 20px; border: 2px solid rgba(255,255,255,0.3); border-top-color: white; border-radius: 50%; animation: spin 1s linear infinite;"></span>
                <span>Checking...</span>
            `;
        }

        // Simulate API delay
        setTimeout(() => {
            // Filter data by stream if available
            let result = this.data[indexNumber];

            // If result exists but stream doesn't match, still show it (for backward compatibility)
            // In production, you might want strict stream matching

            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }

            if (result) {
                this.showResult(result, indexNumber, stream);
            } else {
                this.showError(this.indexInput, 'No results found for this index number. Please verify and try again.');
                Utils.showToast('No results found for this index number', 'error');
            }
        }, 800);
    }

    showResult(result, indexNumber, stream = this.currentStream) {
        // Get stream config for display
        const streamConfig = STREAM_CONFIG[stream] || STREAM_CONFIG.Bio;
        const subjects = streamConfig.subjects;
        const subjectCodes = streamConfig.subjectCodes;

        // Extract subject scores from result
        const subjectScores = subjects.map((subject, i) => {
            const code = subjectCodes[i]?.toLowerCase();
            return {
                name: subject,
                code: subjectCodes[i],
                score: result[code] || result[subject.toLowerCase()] || 0
            };
        });

        const validScores = subjectScores.filter(s => s.score > 0);
        const average = validScores.length > 0
            ? validScores.reduce((sum, s) => sum + s.score, 0) / validScores.length
            : 0;
        const isPass = average >= 60;

        // Show inline result
        if (this.resultContainer) {
            this.resultContainer.hidden = false;
            this.resultContainer.innerHTML = this.buildResultHTML(result, indexNumber, stream, subjectScores, average, isPass);

            // Add print functionality
            this.resultContainer.querySelector('[data-print-result]')?.addEventListener('click', () => {
                this.printResult(result, indexNumber, stream, subjectScores, average, isPass);
            });

            // Add check another button
            this.resultContainer.querySelector('[data-check-another]')?.addEventListener('click', () => {
                this.resetInlineResult();
            });
        }

        // Also show in modal
        this.showModalResult(result, indexNumber, stream, subjectScores, average, isPass);

        Utils.showToast('Results found!', 'success');
    }

    buildResultHTML(result, indexNumber, stream, subjectScores, average, isPass) {
        const streamConfig = STREAM_CONFIG[stream] || STREAM_CONFIG.Bio;
        const streamName = streamConfig.name;

        const subjectItems = subjectScores.map(s => `
            <div class="result-item">
                <span class="result-label">${Utils.sanitizeHTML(s.name)}</span>
                <span class="result-value">${s.score}</span>
            </div>
        `).join('');

        return `
            <div class="result-header">
                <h4>Results for Index: ${Utils.sanitizeHTML(indexNumber)}</h4>
                <span class="badge ${isPass ? 'badge-success' : 'badge-accent'}">${isPass ? 'Pass' : 'Needs Improvement'}</span>
            </div>
            <div class="stream-badge" style="background: ${streamConfig.color}20; color: ${streamConfig.color};">${streamName}</div>
            <div class="result-grid">
                ${subjectItems}
                <div class="result-item">
                    <span class="result-label">Average</span>
                    <span class="result-value">${average.toFixed(1)}</span>
                </div>
                <div class="result-item">
                    <span class="result-label">Z-Score</span>
                    <span class="result-value zscore">${(result.zscore || 0).toFixed(3)}</span>
                </div>
                <div class="result-item">
                    <span class="result-label">District Rank</span>
                    <span class="result-value rank">${result.rank || 'N/A'}</span>
                </div>
            </div>
            <div class="result-actions">
                <button type="button" class="btn btn-outline" data-check-another>
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M17 11l-5 5-5-5"/></svg>
                    Check Another
                </button>
                <button type="button" class="btn btn-primary" data-print-result>
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-6 12c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0-4c-.55 0-1-.45-1-1V7c0-.55.45-1 1-1s1 .45 1 1v8c0 .55-.45 1-1 1z"/></svg>
                    Print Result
                </button>
            </div>
        `;
    }

    resetInlineResult() {
        if (this.resultContainer) {
            this.resultContainer.hidden = true;
            this.resultContainer.innerHTML = '';
        }
        if (this.indexInput) {
            this.indexInput.value = '';
            this.clearError(this.indexInput);
        }
        if (this.streamSelect) {
            this.streamSelect.value = 'Bio';
            this.currentStream = 'Bio';
            this.clearError(this.streamSelect);
        }
    }

    showModalResult(result, indexNumber, stream, subjectScores, average, isPass) {
        if (!this.modalBody || !this.resultModal) return;

        // Get exam year from localStorage
        let examYear = localStorage.getItem('tdusa-pilot-exam-year');
        if (!examYear && this.data) {
            const entries = Object.values(this.data);
            if (entries.length > 0 && entries[0].examYear) {
                examYear = entries[0].examYear;
            } else {
                examYear = new Date().getFullYear().toString();
            }
        } else if (!examYear) {
            examYear = new Date().getFullYear().toString();
        }

        const streamConfig = STREAM_CONFIG[stream] || STREAM_CONFIG.Bio;
        const streamName = streamConfig.name;

        const subjectItems = subjectScores.map(s => `
            <div class="result-item">
                <span class="result-label">${Utils.sanitizeHTML(s.name)}</span>
                <span class="result-value">${s.score}</span>
            </div>
        `).join('');

        this.modalBody.innerHTML = `
            <div class="modal-result">
                <div class="modal-result-header">
                    <h4>TDUSA Pilot Exam ${examYear}</h4>
                    <p>Index Number: ${Utils.sanitizeHTML(indexNumber)}</p>
                    <span class="stream-badge" style="background: ${streamConfig.color}20; color: ${streamConfig.color};">${streamName}</span>
                    <span class="badge ${isPass ? 'badge-success' : 'badge-accent'}">${isPass ? 'Pass' : 'Needs Improvement'}</span>
                </div>
                <div class="modal-result-grid">
                    ${subjectItems}
                    <div class="result-item">
                        <span class="result-label">Average</span>
                        <span class="result-value">${average.toFixed(1)}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">Z-Score</span>
                        <span class="result-value zscore">${(result.zscore || 0).toFixed(3)}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">District Rank</span>
                        <span class="result-value rank">${result.rank || 'N/A'}</span>
                    </div>
                </div>
                <div class="modal-result-actions">
                    <button type="button" class="btn btn-outline" data-print-modal>
                        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-6 12c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0-4c-.55 0-1-.45-1-1V7c0-.55.45-1 1-1s1 .45 1 1v8c0 .55-.45 1-1 1z"/></svg>
                        Print
                    </button>
                    <button type="button" class="btn btn-primary" data-close-modal>Close</button>
                    <button type="button" class="btn btn-outline" data-check-another-modal>
                        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M17 11l-5 5-5-5"/></svg>
                        Check Another
                    </button>
                </div>
            </div>
        `;

        this.resultModal.hidden = false;
        document.body.style.overflow = 'hidden';

        // Bind modal actions
        this.modalBody.querySelector('[data-print-modal]')?.addEventListener('click', () => {
            this.printResult(result, indexNumber, stream, subjectScores, average, isPass);
        });
        this.modalBody.querySelector('[data-close-modal]')?.addEventListener('click', () => this.closeModal());
        this.modalBody.querySelector('[data-check-another-modal]')?.addEventListener('click', () => {
            this.resetModalToForm();
        });
    }

    printResult(result, indexNumber, stream, subjectScores, average, isPass) {
        const streamConfig = STREAM_CONFIG[stream] || STREAM_CONFIG.Bio;
        const streamName = streamConfig.name;

        const subjectRows = subjectScores.map(s => `
            <div class="result-item"><span class="result-label">${s.name}</span><span class="result-value">${s.score}</span></div>
        `).join('');

        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>TDUSA Pilot Exam Result - ${indexNumber}</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 2rem; max-width: 600px; margin: 0 auto; }
                    .header { text-align: center; border-bottom: 2px solid #0553f1; padding-bottom: 1rem; margin-bottom: 2rem; }
                    .logo { color: #0553f1; font-size: 2rem; font-weight: bold; }
                    .tagline { color: #666; font-size: 0.9rem; }
                    .result-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
                    .result-item { padding: 1rem; background: #f5f5f5; border-radius: 8px; text-align: center; }
                    .result-label { display: block; font-size: 0.8rem; color: #666; text-transform: uppercase; }
                    .result-value { font-size: 1.5rem; font-weight: bold; color: #333; }
                    .zscore { color: #0553f1 !important; }
                    .rank { color: #ff6b35 !important; }
                    .badge { display: inline-block; padding: 0.5rem 1rem; border-radius: 20px; font-weight: bold; }
                    .pass { background: #d4edda; color: #155724; }
                    .fail { background: #f8d7da; color: #721c24; }
                    .stream-badge { display: inline-block; padding: 0.375rem 1rem; border-radius: 20px; font-weight: 600; font-size: 0.875rem; margin: 1rem 0; }
                    .footer { margin-top: 2rem; text-align: center; color: #666; font-size: 0.8rem; }
                    @media print { body { padding: 0; } .no-print { display: none; } }
                </style>
            </head>
            <body onload="window.print()">
                <div class="header">
                    <div class="logo">TDUSA</div>
                    <div class="tagline">Studies Determine Future</div>
                    <h2>Pilot Exam Result ${examYear}</h2>
                    <div class="stream-badge" style="background: ${streamConfig.color}20; color: ${streamConfig.color};">${streamName}</div>
                </div>
                <p><strong>Index Number:</strong> ${indexNumber}</p>
                <span class="badge ${isPass ? 'pass' : 'fail'}">${isPass ? 'Pass' : 'Needs Improvement'}</span>
                <div class="result-grid">
                    ${subjectRows}
                    <div class="result-item"><span class="result-label">Average</span><span class="result-value">${average.toFixed(1)}</span></div>
                    <div class="result-item"><span class="result-label">Z-Score</span><span class="result-value zscore">${(result.zscore || 0).toFixed(3)}</span></div>
                    <div class="result-item"><span class="result-label">District Rank</span><span class="result-value rank">${result.rank || 'N/A'}</span></div>
                </div>
                <div class="footer">
                    <p>Trincomalee District University Students' Association</p>
                    <p>This is an official TDUSA pilot exam result document.</p>
                </div>
            </body>
            </html>
        `);
        printWindow.document.close();
    }

    closeModal() {
        if (this.resultModal) {
            this.resultModal.hidden = true;
            document.body.style.overflow = '';
        }
    }

    showError(input, message) {
        if (!input) return;
        input.style.borderColor = 'var(--color-error)';
        const errorEl = input.parentElement?.querySelector('.form-error');
        if (errorEl) {
            // Create error message with close button
            errorEl.innerHTML = `
                <span class="form-error-message">${Utils.sanitizeHTML(message)}</span>
                <button type="button" class="form-error-close" aria-label="Dismiss error" title="Dismiss">
                    <svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                </button>
            `;
            // Add click handler for close button
            const closeBtn = errorEl.querySelector('.form-error-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.clearError(input);
                });
            }
            // Auto-dismiss after 4 seconds
            clearTimeout(input._errorTimeout);
            input._errorTimeout = setTimeout(() => {
                this.clearError(input);
            }, 4000);
        }
    }

    clearError(input) {
        if (!input) return;
        input.style.borderColor = '';
        const errorEl = input.parentElement?.querySelector('.form-error');
        if (errorEl) errorEl.textContent = '';
        // Clear any pending auto-dismiss timeout
        if (input._errorTimeout) {
            clearTimeout(input._errorTimeout);
            input._errorTimeout = null;
        }
    }
}

// ============================================================================
// Contact Form Manager
// ============================================================================
class ContactFormManager {
    constructor() {
        this.form = document.querySelector(CONFIG.selectors.contactForm);
        this.init();
    }

    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));

            // Real-time validation
            this.form.querySelectorAll('input, select, textarea').forEach(input => {
                input.addEventListener('blur', () => this.validateField(input));
                input.addEventListener('input', () => this.clearError(input));
            });
        }
    }

    validateField(input) {
        const value = input.value.trim();
        let isValid = true;
        let message = '';

        if (input.required && !value) {
            isValid = false;
            message = `${input.labels[0]?.textContent?.replace('*', '') || 'This field'} is required`;
        } else if (input.type === 'email' && value && !Utils.isValidEmail(value)) {
            isValid = false;
            message = 'Please enter a valid email address';
        } else if (input.type === 'tel' && value && !Utils.isValidPhone(value)) {
            isValid = false;
            message = 'Please enter a valid phone number';
        }

        if (!isValid) {
            this.showError(input, message);
        } else {
            this.clearError(input);
        }

        return isValid;
    }

    handleSubmit(e) {
        e.preventDefault();

        let isValid = true;
        const formData = {};
        this.form.querySelectorAll('input, select, textarea').forEach(input => {
            if (!this.validateField(input)) isValid = false;
            formData[input.name] = input.value.trim();
        });

        if (!isValid) {
            Utils.showToast('Please fix the errors above', 'error');
            return;
        }

        // Build mailto link with form data
        const subject = `TDUSA Contact: ${formData.subject || 'General Inquiry'}`;
        const body = `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'Not provided'}\nUniversity: ${formData.university || 'Not specified'}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`;

        const mailtoLink = `mailto:info@tdusasl.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        // Show brief sending state
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <span class="spinner" style="width: 20px; height: 20px; border: 2px solid rgba(255,255,255,0.3); border-top-color: white; border-radius: 50%; animation: spin 1s linear infinite;"></span>
            <span>Opening Gmail...</span>
        `;

        // Redirect to Gmail via mailto
        setTimeout(() => {
            window.location.href = mailtoLink;

            // Reset button after a short delay
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                this.form.reset();
                Utils.showToast('Redirecting to Gmail... Please send the email from your email client.', 'success');
            }, 500);
        }, 500);
    }

    showError(input, message) {
        input.style.borderColor = 'var(--color-error)';
        const errorEl = input.parentElement?.querySelector('.form-error');
        if (errorEl) {
            // Create error message with close button
            errorEl.innerHTML = `
                <span class="form-error-message">${Utils.sanitizeHTML(message)}</span>
                <button type="button" class="form-error-close" aria-label="Dismiss error" title="Dismiss">
                    <svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                </button>
            `;
            // Add click handler for close button
            const closeBtn = errorEl.querySelector('.form-error-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.clearError(input);
                });
            }
            // Auto-dismiss after 4 seconds
            clearTimeout(input._errorTimeout);
            input._errorTimeout = setTimeout(() => {
                this.clearError(input);
            }, 4000);
        }
    }

    clearError(input) {
        input.style.borderColor = '';
        const errorEl = input.parentElement?.querySelector('.form-error');
        if (errorEl) errorEl.textContent = '';
        // Clear any pending auto-dismiss timeout
        if (input._errorTimeout) {
            clearTimeout(input._errorTimeout);
            input._errorTimeout = null;
        }
    }
}

// ============================================================================
// Hero Stats Counter
// ============================================================================
class HeroStatsCounter {
    constructor() {
        this.stats = document.querySelectorAll('.stat-value[data-count]');
        this.observer = null;
        this.init();
    }

    init() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.dataset.count, 10);
                    Utils.animateNumber(entry.target, target);
                    this.observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        this.stats.forEach(stat => this.observer.observe(stat));
    }
}

// ============================================================================
// Cookie Consent Manager
// ============================================================================
class CookieConsentManager {
    constructor() {
        this.banner = null;
        this.init();
    }

    init() {
        const consent = localStorage.getItem(CONFIG.storage.cookieConsent);
        if (!consent) {
            this.showBanner();
        }
    }

    showBanner() {
        this.banner = document.createElement('div');
        this.banner.className = 'cookie-banner';
        this.banner.setAttribute('role', 'dialog');
        this.banner.setAttribute('aria-label', 'Cookie consent');
        this.banner.innerHTML = `
            <div class="cookie-content">
                <p>We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.</p>
                <div class="cookie-actions">
                    <button class="btn btn-primary btn-sm" data-accept>Accept All</button>
                    <button class="btn btn-outline btn-sm" data-decline>Decline</button>
                    <a href="/privacy" class="btn btn-outline btn-sm">Learn More</a>
                </div>
            </div>
        `;

        // Add styles
        if (!document.getElementById('cookie-styles')) {
            const style = document.createElement('style');
            style.id = 'cookie-styles';
            style.textContent = `
                .cookie-banner {
                    position: fixed;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    background: var(--color-bg-elevated);
                    border-top: 1px solid var(--color-border);
                    padding: 1rem var(--container-padding);
                    box-shadow: var(--shadow-xl);
                    z-index: 999;
                    animation: slideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
                }
                @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
                .cookie-content { max-width: var(--container-max); margin: 0 auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; }
                .cookie-content p { margin: 0; font-size: 0.9375rem; color: var(--color-text); max-width: none; }
                .cookie-actions { display: flex; gap: 0.5rem; flex-wrap: wrap; }
                @media (max-width: 600px) { .cookie-content { flex-direction: column; text-align: center; } .cookie-actions { width: 100%; justify-content: center; } }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(this.banner);

        this.banner.querySelector('[data-accept]')?.addEventListener('click', () => this.accept());
        this.banner.querySelector('[data-decline]')?.addEventListener('click', () => this.decline());
    }

    accept() {
        localStorage.setItem(CONFIG.storage.cookieConsent, 'accepted');
        this.hideBanner();
    }

    decline() {
        localStorage.setItem(CONFIG.storage.cookieConsent, 'declined');
        this.hideBanner();
    }

    hideBanner() {
        if (this.banner) {
            this.banner.style.animation = 'slideUp 0.3s ease-in reverse';
            setTimeout(() => this.banner.remove(), 300);
        }
    }
}

// ============================================================================
// Visual Effects
// ============================================================================
class VisualEffects {
    constructor() {
        this.isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.init();
    }

    init() {
        // Skip heavy visual effects on touch devices or if reduced motion
        if (!this.isTouchDevice && !this.prefersReducedMotion) {
            this.initParallax();
            this.initMouseGlow();
        }
        // Always init touch-friendly gallery
        this.initTouchGallery();
    }

    initParallax() {
        const orbs = document.querySelectorAll('.orb');
        if (orbs.length === 0) return;

        let ticking = false;
        window.addEventListener('mousemove', (e) => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const x = (e.clientX / window.innerWidth - 0.5) * 2;
                    const y = (e.clientY / window.innerHeight - 0.5) * 2;

                    orbs.forEach((orb, index) => {
                        const factor = (index + 1) * 15;
                        orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
                    });
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    initMouseGlow() {
        // Use correct selectors from actual HTML
        const cards = document.querySelectorAll('.illustration-card, .benefit-card, .committee-member, .event-card, .value-card, .contact-card');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });

            // Reset on mouse leave
            card.addEventListener('mouseleave', () => {
                card.style.removeProperty('--mouse-x');
                card.style.removeProperty('--mouse-y');
            });
        });
    }

    initTouchGallery() {
        // Add touch swipe support for gallery lightbox
        const gallery = document.querySelector('[data-gallery]');
        if (!gallery) return;

        let touchStartX = 0;
        let currentLightbox = null;

        gallery.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].clientX;
        }, { passive: true });

        gallery.addEventListener('touchend', (e) => {
            if (!currentLightbox) return;
            const touchEndX = e.changedTouches[0].clientX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                // Swipe detected - could navigate between images
                // For now, just close on swipe
                currentLightbox.remove();
                document.body.style.overflow = '';
                currentLightbox = null;
            }
        }, { passive: true });
    }
}

// ============================================================================
// Performance Monitor
// ============================================================================
// ============================================================================
// Patrons Manager
// ============================================================================
class PatronsManager {
    constructor() {
        this.container = document.querySelector('[data-patrons-container]');
        this.data = null;
        this.init();
    }

    async init() {
        await this.loadData();
        this.render();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === 'tdusa-patrons') {
                this.loadData().then(() => this.render());
            }
        });
        // Listen for BroadcastChannel messages from admin panel (same-tab sync)
        this.setupBroadcastListener();
    }

    setupBroadcastListener() {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => {
                    const { key } = event.data;
                    if (key === 'patrons') {
                        this.loadData().then(() => this.render());
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    async loadData() {
        // 1. Check localStorage (admin panel data)
        const stored = localStorage.getItem('tdusa-patrons');
        if (stored) {
            try {
                this.data = JSON.parse(stored);
                return;
            } catch {
                // Invalid data, continue to fallback
            }
        }

        // 2. Try API
        try {
            const response = await fetch('/data/patrons.json');
            if (response.ok) {
                this.data = await response.json();
                return;
            }
        } catch {
            // Network error, continue to fallback
        }

        // 3. Embedded fallback
        this.data = this.getEmbeddedData();
    }

    getEmbeddedData() {
        return [
            { id: 'p1', name: 'Prof. S. Srisatkunarajah', position: 'Vice Chancellor, Eastern University', photo: '/assets/images/patron/patron1.jpg' },
            { id: 'p2', name: 'Prof. V. Kanagasingam', position: 'Dean, Faculty of Science', photo: '/assets/images/patron/patron2.jpg' },
            { id: 'p3', name: 'Prof. T. Mugunthan', position: 'Dean, Faculty of Commerce', photo: '/assets/images/patron/placeholder.svg' },
            { id: 'p4', name: 'Dr. S. Tharmalingam', position: 'Senior Lecturer, Dept. of Physics', photo: '/assets/images/patron/placeholder.svg' }
        ];
    }

    render() {
        if (!this.container) return;

        const patrons = this.data || [];

        if (patrons.length === 0) {
            this.container.innerHTML = `
                <div class="patrons-empty" style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--color-text-muted);">
                    <svg viewBox="0 0 24 24" width="64" height="64" style="margin: 0 auto 1rem; opacity: 0.3;" aria-hidden="true"><path fill="currentColor" d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
                    <h3>No patrons available</h3>
                    <p>Patron data will be available soon</p>
                </div>
            `;
            return;
        }

        this.container.innerHTML = patrons.map((patron, index) => {
            const photoUrl = Utils.sanitizeHTML(patron.photo || '/assets/images/patron/placeholder.svg');
            const isPlaceholder = photoUrl.includes('placeholder');
            const initial = patron.name ? patron.name.charAt(0).toUpperCase() : '?';

            return `
            <article class="patron-card" style="animation-delay: ${index * 100}ms" data-animate="fade-up">
                <div class="patron-avatar avatar avatar-lg avatar-ring">
                    <img src="${photoUrl}"
                         alt="${Utils.sanitizeHTML(patron.name)}"
                         loading="lazy"
                         onerror="this.onerror=null; this.src='/assets/images/patron/placeholder.svg'; this.nextElementSibling?.style.setProperty('display', 'flex');"
                         style="${isPlaceholder ? 'display: none;' : ''}">
                    <span class="avatar-initial" style="${!isPlaceholder ? 'display: none;' : 'display: flex;'}">${initial}</span>
                </div>
                <h4 class="patron-name">${Utils.sanitizeHTML(patron.name)}</h4>
                <p class="patron-position">${Utils.sanitizeHTML(patron.position)}</p>
            </article>
        `;
        }).join('');
    }
}

class AuditorManager {
    constructor() {
        this.container = document.querySelector('[data-auditor-container]');
        this.data = null;
        this.init();
    }

    async init() {
        await this.loadData();
        this.render();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === 'tdusa-auditor') {
                this.loadData().then(() => this.render());
            }
            if (e.key && e.key.startsWith('tdusa-visibility-')) {
                this.render();
            }
        });
        // Listen for BroadcastChannel messages from admin panel (same-tab sync)
        this.setupBroadcastListener();
    }

    setupBroadcastListener() {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => {
                    const { key } = event.data;
                    if (key === 'auditor') {
                        this.loadData().then(() => this.render());
                    }
                    if (key && key.startsWith('visibility-')) {
                        this.render();
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    async loadData() {
        // 1. Check localStorage (admin panel data)
        const stored = localStorage.getItem('tdusa-auditor');
        if (stored) {
            try {
                this.data = JSON.parse(stored);
                return;
            } catch {
                // Invalid data, continue to fallback
            }
        }

        // 2. Try API
        try {
            const response = await fetch('/data/auditor.json');
            if (response.ok) {
                this.data = await response.json();
                return;
            }
        } catch {
            // Network error, continue to fallback
        }

        // 3. Embedded fallback
        this.data = this.getEmbeddedData();
    }

    getEmbeddedData() {
        return {
            id: 'aud-1',
            name: 'Mr. S. Thavakumar',
            position: 'Auditor',
            photo: '/assets/images/patron/auditor.jpg'
        };
    }

    getVisibility(key, defaultValue = {}) {
        const stored = localStorage.getItem(`tdusa-visibility-${key}`);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch {
                return defaultValue;
            }
        }
        return defaultValue;
    }

    render() {
        if (!this.container) return;

        const auditor = this.data;

        // Get visibility settings from localStorage
        const visibility = this.getVisibility('auditor', {});

        // Check if auditor is visible
        if (auditor && visibility[auditor.id] === false) {
            this.container.innerHTML = '';
            return;
        }

        if (auditor) {
            const photoUrl = Utils.sanitizeHTML(auditor.photo || '/assets/images/patron/placeholder.svg');
            const isPlaceholder = photoUrl.includes('placeholder');
            const initial = auditor.name ? auditor.name.charAt(0).toUpperCase() : '?';

            this.container.innerHTML = `
                <div class="auditor-card" data-animate="fade-up">
                    <div class="auditor-avatar avatar avatar-lg avatar-ring">
                        <img src="${photoUrl}"
                             alt="${Utils.sanitizeHTML(auditor.name)}"
                             loading="lazy"
                             onerror="this.onerror=null; this.src='/assets/images/patron/placeholder.svg'; this.nextElementSibling?.style.setProperty('display', 'flex');"
                             style="${isPlaceholder ? 'display: none;' : ''}">
                        <span class="avatar-initial" style="${!isPlaceholder ? 'display: none;' : 'display: flex;'}">${initial}</span>
                    </div>
                    <div class="auditor-info">
                        <h4 class="auditor-name">${Utils.sanitizeHTML(auditor.name)}</h4>
                        <p class="auditor-role">${Utils.sanitizeHTML(auditor.position)}</p>
                    </div>
                </div>
            `;
        } else {
            this.container.innerHTML = `
                <div class="auditor-card" style="text-align: center; padding: 2rem; color: var(--color-text-muted);" data-animate="fade-up">
                    <svg viewBox="0 0 24 24" width="64" height="64" style="margin: 0 auto 1rem; opacity: 0.3;" aria-hidden="true"><path fill="currentColor" d="M12 4.5C7 4.5 2.73 7.61 1 11.5 2.73 15.39 7 18.5 12 18.5s9.27-3.11 11-7C21.27 7.61 17 4.5 12 4.5zM12 17c-3.86 0-7-2.34-7-7s3.14-7 7 7-3.14 7-7 7z"/></svg>
                    <h3>Auditor information not available</h3>
                    <p>Data will be available soon</p>
                </div>
            `;
        }
    }
}

// ============================================================================
// Vizhuthuhal / Magazine Manager
// ============================================================================
class VizhuthuhalManager {
    constructor() {
        this.container = document.querySelector('[data-vizhuthuhal-container]');
        this.data = null;
        this.init();
    }

    async init() {
        await this.loadData();
        this.render();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === 'tdusa-vizhuthuhal') {
                this.loadData().then(() => this.render());
            }
        });
        // Listen for BroadcastChannel messages from admin panel (same-tab sync)
        this.setupBroadcastListener();
    }

    setupBroadcastListener() {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => {
                    const { key } = event.data;
                    if (key === 'vizhuthuhal') {
                        this.loadData().then(() => this.render());
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    async loadData() {
        // 1. Check localStorage (admin panel data)
        const stored = localStorage.getItem('tdusa-vizhuthuhal');
        if (stored) {
            try {
                this.data = JSON.parse(stored);
                return;
            } catch {
                // Invalid data, continue to fallback
            }
        }

        // 2. Try API
        try {
            const response = await fetch('/data/vizhuthuhal.json');
            if (response.ok) {
                this.data = await response.json();
                return;
            }
        } catch {
            // Network error, continue to fallback
        }

        // 3. Embedded fallback
        this.data = this.getEmbeddedData();
    }

    getEmbeddedData() {
        return {
            title: 'THIGAZHOZHI',
            subtitle: 'TDUSA\'s Annual Magazine - A collection of memories, achievements, and student voices',
            coverImage: 'https://tdusaimages.blob.core.windows.net/eventimgs/book.gif',
            downloadUrl: 'https://drive.google.com/drive/folders/1M9Naha--CE4kdcpD_5UbjW8R2kJRGe3W?usp=sharing',
            downloadText: 'GET YOUR E-BOOK HERE'
        };
    }

    render() {
        // The vizhuthuhal section is mostly static HTML in index.html
        // This manager could be used for dynamic content updates if needed
        // For now, the HTML in index.html handles the display
        console.log('VizhuthuhalManager: Section rendered via static HTML');
    }
}

// ============================================================================
// Event Slide Manager
// ============================================================================
class EventSlideManager {
    constructor() {
        this.container = document.querySelector('[data-event-slide-container]');
        this.data = null;
        this.init();
    }

    async init() {
        await this.loadData();
        this.render();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === 'tdusa-event-slide') {
                this.loadData().then(() => this.render());
            }
        });
        // Listen for BroadcastChannel messages from admin panel (same-tab sync)
        this.setupBroadcastListener();
    }

    setupBroadcastListener() {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => {
                    const { key } = event.data;
                    if (key === 'eventSlide') {
                        this.loadData().then(() => this.render());
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    async loadData() {
        // 1. Check localStorage (admin panel data)
        const stored = localStorage.getItem('tdusa-event-slide');
        if (stored) {
            try {
                this.data = JSON.parse(stored);
                return;
            } catch {
                // Invalid data, continue to fallback
            }
        }

        // 2. Try API
        try {
            const response = await fetch('/data/event-slide.json');
            if (response.ok) {
                this.data = await response.json();
                return;
            }
        } catch {
            // Network error, continue to fallback
        }

        // 3. Embedded fallback
        this.data = this.getEmbeddedData();
    }

    getEmbeddedData() {
        return {
            title: 'Upcoming Event',
            description: 'Stay tuned for our next major event. We\'re planning something exciting for the TDUSA community!',
            image: '/assets/images/events/event-slide.jpg',
            ctaText: 'View All Events',
            ctaLink: '#events'
        };
    }

    render() {
        if (!this.container) return;

        const eventSlide = this.data;

        if (eventSlide) {
            // Find the event slide elements and update them
            const contentEl = document.querySelector('.event-slide-content');
            const imageEl = document.querySelector('.event-slide-image img');

            if (contentEl) {
                const titleEl = contentEl.querySelector('h3');
                const descEl = contentEl.querySelector('p');
                const linkEl = contentEl.querySelector('a');

                if (titleEl && eventSlide.title) titleEl.textContent = eventSlide.title;
                if (descEl && eventSlide.description) descEl.textContent = eventSlide.description;
                if (linkEl && eventSlide.ctaText) {
                    linkEl.innerHTML = `<span>${Utils.sanitizeHTML(eventSlide.ctaText)}</span><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M5 12h14M12 5l7 7-7 7"/></svg>`;
                }
            }

            if (imageEl && eventSlide.image) {
                imageEl.src = eventSlide.image;
                imageEl.alt = eventSlide.title || 'TDUSA Event';
            }
        }
    }
}

// ============================================================================
// Particles Manager (tsparticles)
// ============================================================================
class ParticlesManager {
    constructor() {
        this.container = document.getElementById('tsparticles');
        this.init();
    }

    async init() {
        if (!this.container) return;

        // Check if tsparticles is loaded
        if (typeof tsParticles === 'undefined') {
            console.warn('tsparticles not loaded, skipping particle initialization');
            return;
        }

        // Check reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            console.log('Reduced motion preferred, skipping particles');
            return;
        }

        try {
            await tsParticles.load('tsparticles', {
                fullScreen: { enable: true, zIndex: 1 },
                background: { color: 'transparent' },
                particles: {
                    number: { value: 50, density: { enable: true, area: 800 } },
                    color: { value: ['#4F46E5', '#0891B2', '#EA580C'] },
                    shape: { type: 'circle' },
                    opacity: { value: { min: 0.1, max: 0.5 }, animation: { enable: true, speed: 1, minimumValue: 0.1, sync: false } },
                    size: { value: { min: 1, max: 3 }, animation: { enable: true, speed: 2, minimumValue: 0.1, sync: false } },
                    move: { enable: true, speed: 1, direction: 'none', random: true, straight: false, outModes: { default: 'bounce' } },
                    links: { enable: true, distance: 150, color: '#4F46E5', opacity: 0.2, width: 1 }
                },
                interactivity: {
                    events: {
                        onHover: { enable: true, mode: 'grab' },
                        onClick: { enable: true, mode: 'push' }
                    },
                    modes: {
                        grab: { distance: 200, links: { opacity: 0.5 } },
                        push: { quantity: 4 }
                    }
                },
                detectRetina: true
            });
            console.log('✅ tsparticles initialized');
        } catch (error) {
            console.warn('Failed to initialize tsparticles:', error);
        }
    }
}

// ============================================================================
// Past Papers Manager (Enhanced with Google Drive CSV via PapaParse)
// 4 Categories in Grid Layout: Maths & Bio, Commerce, Arts, Technology
// ============================================================================
class PastPapersManager {
    constructor() {
        this.containers = {
            'maths-bio': document.querySelector('[data-past-papers-container]'),
            commerce: document.querySelector('[data-past-papers-container-commerce]'),
            arts: document.querySelector('[data-past-papers-container-arts]'),
            technology: document.querySelector('[data-past-papers-container-technology]')
        };
        this.panels = {
            'maths-bio': document.getElementById('panel-maths-bio'),
            commerce: document.getElementById('panel-commerce'),
            arts: document.getElementById('panel-arts'),
            technology: document.getElementById('panel-technology')
        };
        this.tabs = {
            'maths-bio': document.getElementById('tab-maths-bio'),
            commerce: document.getElementById('tab-commerce'),
            arts: document.getElementById('tab-arts'),
            technology: document.getElementById('tab-technology')
        };
        this.data = {};
        this.csvCache = new Map();
        this.loadingStates = new Set();
        this.currentStream = 'maths-bio';
        this.init();
    }

    async init() {
        await this.loadData();
        // Bind tab events
        this.bindTabs();
        // Render current stream
        this.renderCategory(this.currentStream);
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === 'tdusa-past-papers') {
                this.loadData().then(() => this.renderCategory(this.currentStream));
            }
            if (e.key && e.key.startsWith('tdusa-visibility-')) {
                this.renderCategory(this.currentStream);
            }
        });
        // Listen for BroadcastChannel messages from admin panel (same-tab sync)
        this.setupBroadcastListener();
    }

    bindTabs() {
        Object.keys(this.tabs).forEach(stream => {
            const tab = this.tabs[stream];
            if (tab) {
                tab.addEventListener('click', () => this.switchStream(stream));
            }
        });
    }

    switchStream(stream) {
        if (!this.containers[stream]) return;

        // Update tabs
        Object.keys(this.tabs).forEach(s => {
            const tab = this.tabs[s];
            const panel = this.panels[s];
            if (tab) {
                tab.classList.toggle('active', s === stream);
                tab.setAttribute('aria-selected', s === stream);
            }
            if (panel) {
                panel.hidden = s !== stream;
                panel.classList.toggle('active', s === stream);
            }
        });

        this.currentStream = stream;
        this.renderCategory(stream);
    }

    setupBroadcastListener() {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => {
                    const { key } = event.data;
                    if (key === 'pastPapers') {
                        this.loadData().then(() => this.renderCategory(this.currentStream));
                    }
                    if (key && key.startsWith('visibility-')) {
                        this.renderCategory(this.currentStream);
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    async loadData() {
        // 1. Check localStorage (admin panel data)
        const stored = localStorage.getItem('tdusa-past-papers');
        if (stored) {
            try {
                this.data = JSON.parse(stored);
                return;
            } catch {
                // Invalid data, continue to fallback
            }
        }

        // 2. Try fetching from Google Drive CSV (TDUSApre style with PapaParse)
        try {
            console.log('Fetching past papers from Google Drive CSV...');
            const categories = Object.keys(this.containers);
            const fetchedData = {};

            for (const category of categories) {
                const papers = await this.fetchFromGoogleDrive(category);
                if (papers.length > 0) {
                    fetchedData[category] = papers;
                }
            }

            // If we got data from Google Drive for any category, use it
            if (Object.keys(fetchedData).length > 0) {
                // Merge with embedded data for categories that didn't have Google Drive data
                const embeddedData = this.getEmbeddedData();
                for (const category of categories) {
                    if (!fetchedData[category] && embeddedData[category]) {
                        fetchedData[category] = embeddedData[category];
                    }
                }
                this.data = fetchedData;
                return;
            }
        } catch (error) {
            console.warn('Failed to fetch from Google Drive CSV:', error);
            // Continue to next fallback
        }

        // 3. Try API
        try {
            const response = await fetch(CONFIG.api.pastPapersEndpoint);
            if (response.ok) {
                this.data = await response.json();
                return;
            }
        } catch {
            // Network error, continue to fallback
        }

        // 4. Embedded fallback
        this.data = this.getEmbeddedData();
    }

    getEmbeddedData() {
        // Google Drive folder URLs from the website
        const driveUrls = {
            'maths-bio': 'https://drive.google.com/drive/folders/1ne2TmxnNiB7fgSJ_o0kJO3ED_MBiVl1w?usp=drive_link',
            commerce: 'https://drive.google.com/drive/folders/1N5CwKS5Up-oHfCwzNxlBr_GBHkIN_2f-?usp=sharing',
            arts: 'https://drive.google.com/drive/folders/1o2X5kIcM_1Xe8bo9s5lD75x7pn_iqH4B?usp=share_link',
            technology: 'https://drive.google.com/drive/folders/1XJvGB0H_vkoGpLz9yN8aZG0JXTunqVbY?usp=share_link'
        };

        return {
            'maths-bio': [
                { id: 'maths-bio-2025', title: 'TDUSA Pilot Exam - Mathematics 2025', year: '2025', url: driveUrls['maths-bio'], subject: 'Mathematics', driveFolder: true },
                { id: 'maths-bio-2024', title: 'TDUSA Pilot Exam - Biology 2025', year: '2025', url: driveUrls['maths-bio'], subject: 'Biology', driveFolder: true },
                { id: 'maths-bio-2023', title: 'TDUSA Pilot Exam - Mathematics 2024', year: '2024', url: driveUrls['maths-bio'], subject: 'Mathematics', driveFolder: true },
                { id: 'maths-bio-2022', title: 'TDUSA Pilot Exam - Biology 2024', year: '2024', url: driveUrls['maths-bio'], subject: 'Biology', driveFolder: true },
                { id: 'maths-bio-2021', title: 'TDUSA Pilot Exam - Mathematics 2023', year: '2023', url: driveUrls['maths-bio'], subject: 'Mathematics', driveFolder: true },
                { id: 'maths-bio-2020', title: 'TDUSA Pilot Exam - Biology 2023', year: '2023', url: driveUrls['maths-bio'], subject: 'Biology', driveFolder: true }
            ],
            commerce: [
                { id: 'commerce-2025', title: 'TDUSA Pilot Exam - Commerce 2025', year: '2025', url: driveUrls.commerce, driveFolder: true },
                { id: 'commerce-2024', title: 'TDUSA Pilot Exam - Commerce 2024', year: '2024', url: driveUrls.commerce, driveFolder: true },
                { id: 'commerce-2023', title: 'TDUSA Pilot Exam - Commerce 2023', year: '2023', url: driveUrls.commerce, driveFolder: true },
                { id: 'commerce-2022', title: 'TDUSA Pilot Exam - Commerce 2022', year: '2022', url: driveUrls.commerce, driveFolder: true }
            ],
            arts: [
                { id: 'arts-2025', title: 'TDUSA Pilot Exam - Arts 2025', year: '2025', url: driveUrls.arts, driveFolder: true },
                { id: 'arts-2024', title: 'TDUSA Pilot Exam - Arts 2024', year: '2024', url: driveUrls.arts, driveFolder: true },
                { id: 'arts-2023', title: 'TDUSA Pilot Exam - Arts 2023', year: '2023', url: driveUrls.arts, driveFolder: true }
            ],
            technology: [
                { id: 'tech-2025', title: 'TDUSA Pilot Exam - Bio Technology 2025', year: '2025', url: driveUrls.technology, subject: 'Bio Technology', driveFolder: true },
                { id: 'tech-2024', title: 'TDUSA Pilot Exam - Engineering Technology 2025', year: '2025', url: driveUrls.technology, subject: 'Engineering Technology', driveFolder: true },
                { id: 'tech-2023', title: 'TDUSA Pilot Exam - Bio Technology 2024', year: '2024', url: driveUrls.technology, subject: 'Bio Technology', driveFolder: true },
                { id: 'tech-2022', title: 'TDUSA Pilot Exam - Engineering Technology 2024', year: '2024', url: driveUrls.technology, subject: 'Engineering Technology', driveFolder: true },
                { id: 'tech-2021', title: 'TDUSA Pilot Exam - Bio Technology 2023', year: '2023', url: driveUrls.technology, subject: 'Bio Technology', driveFolder: true },
                { id: 'tech-2020', title: 'TDUSA Pilot Exam - Engineering Technology 2023', year: '2023', url: driveUrls.technology, subject: 'Engineering Technology', driveFolder: true }
            ]
        };
    }

    getVisibility(key, defaultValue = {}) {
        const stored = localStorage.getItem(`tdusa-visibility-${key}`);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch {
                return defaultValue;
            }
        }
        return defaultValue;
    }

    formatCategory(category) {
        const categories = {
            'maths-bio': 'Mathematics & Biology',
            commerce: 'Commerce',
            arts: 'Arts',
            technology: 'Technology'
        };
        return categories[category] || category;
    }

    // ============================================================================
    // Google Drive CSV Fetching (TDUSApre style with PapaParse)
    // ============================================================================

    /**
     * Fetch and parse CSV from Google Drive
     * @param {string} category - Category key (bio, maths, commerce, etc.)
     * @returns {Promise<Array>} Array of paper objects
     */
    async fetchFromGoogleDrive(category) {
        // Check cache first
        if (this.csvCache.has(category)) {
            return this.csvCache.get(category);
        }

        // Check if already loading
        if (this.loadingStates.has(category)) {
            // Wait for existing fetch to complete
            await new Promise(resolve => {
                const checkInterval = setInterval(() => {
                    if (!this.loadingStates.has(category)) {
                        clearInterval(checkInterval);
                        resolve();
                    }
                }, 100);
            });
            return this.csvCache.get(category) || [];
        }

        this.loadingStates.add(category);

        try {
            // Try to get CSV URL from localStorage (admin configurable)
            const storedUrls = localStorage.getItem('tdusa-past-papers-csv-urls');
            let csvUrls = PAST_PAPERS_CSV_URLS;

            if (storedUrls) {
                try {
                    csvUrls = { ...PAST_PAPERS_CSV_URLS, ...JSON.parse(storedUrls) };
                } catch {
                    // Use defaults
                }
            }

            const csvUrl = csvUrls[category];
            if (!csvUrl) {
                console.warn(`No CSV URL configured for category: ${category}`);
                this.loadingStates.delete(category);
                return [];
            }

            console.log(`Fetching past papers from Google Drive for ${category}...`);

            const response = await fetch(csvUrl);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            const csvText = await response.text();
            const parsedData = Utils.parseCSV(csvText);

            // Transform CSV data to paper objects
            const papers = parsedData.map((row, index) => {
                // Expected CSV columns: id, title, year, url, drive_url, thumbnail
                return {
                    id: row.id || `${category}-${row.year || '2025'}-${index}`,
                    title: row.title || `TDUSA Pilot Exam - ${this.formatCategory(category)} ${row.year || '2025'}`,
                    year: row.year || '2025',
                    url: row.url || row.drive_url || row.download_url || '',
                    thumbnail: row.thumbnail || '',
                    source: 'google-drive'
                };
            }).filter(paper => paper.url); // Only include papers with valid URLs

            // Cache the result
            this.csvCache.set(category, papers);
            this.loadingStates.delete(category);

            console.log(`✅ Loaded ${papers.length} past papers from Google Drive for ${category}`);
            return papers;
        } catch (error) {
            console.warn(`Failed to fetch from Google Drive for ${category}:`, error);
            this.loadingStates.delete(category);
            return [];
        }
    }

    /**
     * Merge local data with Google Drive data
     * @param {string} category - Category key
     * @param {Array} localData - Local/embedded data
     * @returns {Array} Merged and deduplicated papers
     */
    mergeData(category, localData) {
        // For now, return local data. In production, you could merge with CSV data.
        // This method is available for future enhancement when CSV URLs are configured.
        return localData;
    }

    renderCategory(category) {
        const container = this.containers[category];
        if (!container) return;

        const papers = this.data[category] || [];
        const visibility = this.getVisibility('pastPapers', {});

        // Filter by visibility
        const visiblePapers = papers.filter(paper => visibility[paper.id] !== false);

        if (visiblePapers.length === 0) {
            container.innerHTML = `
                <div class="past-papers-empty" style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--color-text-muted);">
                    <svg viewBox="0 0 24 24" width="64" height="64" style="margin: 0 auto 1rem; opacity: 0.3;" aria-hidden="true"><path fill="currentColor" d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14H6v-2h6v2zm4-4H6v-2h10v2zm0-4H6V7h10v2z"/></svg>
                    <h3>No past papers available</h3>
                    <p>Past papers for ${this.formatCategory(category)} will be available soon</p>
                </div>
            `;
            return;
        }

        // Build 4-tile grid HTML (TDUSApre style - separate tiles with gaps)
        // Show max 4 papers per category in a responsive grid
        const displayPapers = visiblePapers.slice(0, 4);
        container.innerHTML = displayPapers.map((paper, index) => {
            const isDriveLink = paper.url && paper.url.includes('drive.google.com');
            const linkText = isDriveLink ? 'Open in Drive' : 'Download';
            const linkIcon = isDriveLink
                ? '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>'
                : '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>';

            const subjectDisplay = paper.subject ? `<span class="past-paper-subject">${Utils.sanitizeHTML(paper.subject)}</span>` : '';

            return `
                <article class="past-paper-tile" style="animation-delay: ${index * 100}ms" data-animate="fade-up">
                    <div class="past-paper-tile-header">
                        <span class="past-paper-stream">${this.formatCategory(category)}</span>
                        <span class="past-paper-year-badge">${Utils.sanitizeHTML(paper.year)}</span>
                    </div>
                    <div class="past-paper-tile-body">
                        <h4 class="past-paper-title">${Utils.sanitizeHTML(paper.title)}</h4>
                        ${subjectDisplay ? `<div class="past-paper-meta" style="margin-bottom: 0.5rem;">${subjectDisplay}</div>` : ''}
                        <div class="past-paper-meta">
                            <span><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg> ${Utils.sanitizeHTML(paper.year)}</span>
                            ${paper.source === 'google-drive' ? '<span class="drive-badge"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg> Google Drive</span>' : ''}
                        </div>
                    </div>
                    <footer class="past-paper-tile-footer">
                        <a href="${Utils.sanitizeHTML(paper.url)}" class="past-paper-tile-link" target="_blank" rel="noopener noreferrer" ${isDriveLink ? 'data-drive-link="true"' : ''}>
                            <span>${linkText}</span>
                            ${linkIcon}
                        </a>
                    </footer>
                </article>
            `;
        }).join('');
    }
}

class PerformanceMonitor {
    constructor() {
        this.metrics = {};
        this.init();
    }

    init() {
        // Measure page load performance
        window.addEventListener('load', () => {
            setTimeout(() => this.reportMetrics(), 0);
        });

        // Monitor long tasks
        if ('PerformanceObserver' in window) {
            try {
                const observer = new PerformanceObserver((list) => {
                    list.getEntries().forEach(entry => {
                        if (entry.duration > 50) {
                            console.warn(`Long task detected: ${entry.name} took ${entry.duration.toFixed(2)}ms`);
                        }
                    });
                });
                observer.observe({ entryTypes: ['longtask'] });
            } catch (e) {
                // Not supported
            }
        }
    }

    reportMetrics() {
        const navigation = performance.getEntriesByType('navigation')[0];
        if (navigation) {
            this.metrics = {
                dns: navigation.domainLookupEnd - navigation.domainLookupStart,
                tcp: navigation.connectEnd - navigation.connectStart,
                ttfb: navigation.responseStart - navigation.requestStart,
                download: navigation.responseEnd - navigation.responseStart,
                domParse: navigation.domInteractive - navigation.responseEnd,
                domReady: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
                load: navigation.loadEventEnd - navigation.loadEventStart,
                total: navigation.loadEventEnd - navigation.fetchStart
            };

            // Log in development
            if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
                console.group('🚀 TDUSA Performance Metrics');
                console.table(this.metrics);
                console.groupEnd();
            }
        }
    }
}

// ============================================================================
// Service Worker Registration
// ============================================================================
class ServiceWorkerManager {
    constructor() {
        this.init();
    }

    async init() {
        if ('serviceWorker' in navigator) {
            try {
                const registration = await navigator.serviceWorker.register('/sw.js');
                console.log('SW registered:', registration.scope);

                // Check for updates
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            Utils.showToast('New version available! Refresh to update.', 'info', 10000);
                        }
                    });
                });
            } catch (error) {
                console.warn('SW registration failed:', error);
            }
        }
    }
}

// ============================================================================
// Testimonials Manager (TDUSApre inspired sliding carousel)
// Auto-slides every 3 seconds, shows one testimonial at a time
// ============================================================================
class TestimonialsManager {
    constructor() {
        console.log('TestimonialsManager: constructor called');
        this.track = document.getElementById('testimonial-track');
        this.dotsContainer = document.getElementById('testimonial-dots');
        this.prevBtn = document.getElementById('testimonial-prev');
        this.nextBtn = document.getElementById('testimonial-next');
        this.testimonials = this.getTestimonialsData();
        this.currentIndex = 0;
        this.autoSlideInterval = null;
        this.autoSlideDelay = 3000; // 3 seconds
        this.isAnimating = false;

        console.log('TestimonialsManager: track=', this.track, 'dots=', this.dotsContainer);

        // Ensure elements exist, retry if needed
        if (!this.track || !this.dotsContainer) {
            console.log('TestimonialsManager: elements not found, retrying in 100ms');
            // Retry after a short delay
            setTimeout(() => {
                this.track = document.getElementById('testimonial-track');
                this.dotsContainer = document.getElementById('testimonial-dots');
                this.prevBtn = document.getElementById('testimonial-prev');
                this.nextBtn = document.getElementById('testimonial-next');
                console.log('TestimonialsManager: retry - track=', this.track, 'dots=', this.dotsContainer);
                this.init();
            }, 100);
        } else {
            this.init();
        }
    }

    getTestimonialsData() {
        // Testimonials from TDUSApre reference
        return [
            {
                name: 'Mrs. J.J. Muraleetharan',
                role: 'Secretary Ministry of Health, Indigenous Medicine, Probation and Child Care, Social Welfare and Rural Electrification, Eastern Province, Trincomalee',
                image: '/assets/images/testimonial/muraleetharan.jpeg',
                quote: 'I really admire the services rendered by TDUSA to upgrade the education level of students in GCE(O/L), GCE(A/L) and to the students in need. The members of this association are hard working and committed to their vision. I wish them success in all their endeavours.'
            },
            {
                name: 'Rt. Rev. Dr. Christian Noel Emmanuel',
                role: 'Bishop of Trincomalee',
                image: '/assets/images/testimonial/bishop.png',
                quote: 'I am immensely proud to wish the Trincomalee District University Students\' Organisation on their first issue of the book "Thihazholi". The organisation strives to uplift the educational standards of Trincomalee students. It\'s a timely need for O/L, A/L and University students, which helps them get proper guidance. The issue of the book "Thihazholi" in order to depict their service over the past 25 years and to appreciate the members who worked their best, is a highly appreciatable act. I wish all the best for the organisation\'s growth and for the betterment of the students and society.'
            },
            {
                name: 'Mrs. N. Pillainayagam',
                role: 'Provincial Education Director, Eastern Province',
                image: '/assets/images/testimonial/PDE.jpg',
                quote: 'In the year 2021, the eastern province achieved the places of 1st for the O/L examination and 4th for the A/L examination. I strongly believe that TDUSA has made a considerable amount of impact on this achievement. I am proud that the organisation is doing many impressive acts including academic development, encouraging extra-curricular activities, conducting cultural events like Thai Pongal, conducting competitions and giving aid to students with financial needs. I wish the very best on the release of "Thihazholi" and immensely wish for the continuous development of TDUSA.'
            }
        ];
    }

    init() {
        this.render();
        this.bindEvents();
        this.startAutoSlide();
        this.setupBroadcastListener();

        // Force re-render after a short delay to ensure DOM is ready
        setTimeout(() => this.render(), 200);
    }

    setupBroadcastListener() {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => {
                    const { key } = event.data;
                    if (key === 'testimonials') {
                        this.testimonials = this.getTestimonialsData();
                        this.currentIndex = 0;
                        this.render();
                        this.goToSlide(0);
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available for testimonials:', e);
        }
    }

    render() {
        console.log('TestimonialsManager: render() called');
        // Re-find elements in case they weren't available at construction
        if (!this.track) this.track = document.getElementById('testimonial-track');
        if (!this.dotsContainer) this.dotsContainer = document.getElementById('testimonial-dots');
        if (!this.prevBtn) this.prevBtn = document.getElementById('testimonial-prev');
        if (!this.nextBtn) this.nextBtn = document.getElementById('testimonial-next');

        console.log('TestimonialsManager: render - track=', this.track, 'dots=', this.dotsContainer);

        if (!this.track) {
            console.warn('TestimonialsManager: track element not found');
            return;
        }

        try {
            this.track.innerHTML = this.testimonials.map((testimonial, index) => `
                <div class="testimonial-slide" data-index="${index}">
                    <article class="testimonial-card" data-animate="fade-up">
                        <div class="testimonial-avatar">
                            <img src="${Utils.sanitizeHTML(testimonial.image)}"
                                 alt="${Utils.sanitizeHTML(testimonial.name)}"
                                 loading="lazy"
                                 onerror="this.src='/assets/images/testimonial/placeholder.jpg'; this.onerror=null;">
                        </div>
                        <div class="testimonial-content">
                            <p>"${Utils.sanitizeHTML(testimonial.quote)}"</p>
                            <p class="testimonial-cite"><strong>${Utils.sanitizeHTML(testimonial.name)}</strong><br><span>${Utils.sanitizeHTML(testimonial.role)}</span></p>
                        </div>
                    </article>
                </div>
            `).join('');

            // Render dots
            if (this.dotsContainer) {
                this.dotsContainer.innerHTML = this.testimonials.map((_, index) => `
                    <button class="testimonial-dot ${index === 0 ? 'active' : ''}"
                            role="tab"
                            aria-label="Go to testimonial ${index + 1}"
                            aria-selected="${index === 0}"
                            data-index="${index}"></button>
                `).join('');
            }
        } catch (error) {
            console.error('TestimonialsManager.render error:', error);
        }
    }

    bindEvents() {
        // Navigation buttons
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }

        // Dot navigation
        if (this.dotsContainer) {
            this.dotsContainer.addEventListener('click', (e) => {
                const dot = e.target.closest('.testimonial-dot');
                if (dot) {
                    const index = parseInt(dot.dataset.index, 10);
                    this.goToSlide(index);
                }
            });
        }

        // Pause auto-slide on hover
        const carousel = document.querySelector('.testimonial-carousel');
        if (carousel) {
            carousel.addEventListener('mouseenter', () => this.stopAutoSlide());
            carousel.addEventListener('mouseleave', () => this.startAutoSlide());

            // Pause on focus (accessibility)
            carousel.addEventListener('focusin', () => this.stopAutoSlide());
            carousel.addEventListener('focusout', () => this.startAutoSlide());
        }

        // Touch/swipe support
        this.setupTouchSupport();
    }

    setupTouchSupport() {
        let startX = 0;
        let startY = 0;
        let isDragging = false;

        this.track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            isDragging = true;
            this.stopAutoSlide();
        }, { passive: true });

        this.track.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            const deltaX = e.touches[0].clientX - startX;
            const deltaY = e.touches[0].clientY - startY;

            // Only handle horizontal swipes
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 30) {
                e.preventDefault();
            }
        }, { passive: false });

        this.track.addEventListener('touchend', (e) => {
            if (!isDragging) return;
            isDragging = false;

            const deltaX = e.changedTouches[0].clientX - startX;
            if (Math.abs(deltaX) > 50) {
                if (deltaX > 0) {
                    this.prevSlide();
                } else {
                    this.nextSlide();
                }
            }
            this.startAutoSlide();
        }, { passive: true });
    }

    goToSlide(index) {
        if (this.isAnimating || index === this.currentIndex) return;
        if (index < 0) index = this.testimonials.length - 1;
        if (index >= this.testimonials.length) index = 0;

        this.isAnimating = true;
        this.currentIndex = index;

        // Update track position
        const translateX = -index * 100;
        this.track.style.transform = `translateX(${translateX}%)`;

        // Update dots
        if (this.dotsContainer) {
            this.dotsContainer.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
                const isActive = i === index;
                dot.classList.toggle('active', isActive);
                dot.setAttribute('aria-selected', isActive);
            });
        }

        // Reset animation flag after transition
        setTimeout(() => {
            this.isAnimating = false;
        }, 500);
    }

    nextSlide() {
        const nextIndex = (this.currentIndex + 1) % this.testimonials.length;
        this.goToSlide(nextIndex);
    }

    prevSlide() {
        const prevIndex = (this.currentIndex - 1 + this.testimonials.length) % this.testimonials.length;
        this.goToSlide(prevIndex);
    }

    startAutoSlide() {
        this.stopAutoSlide();
        this.autoSlideInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoSlideDelay);
    }

    stopAutoSlide() {
        if (this.autoSlideInterval) {
            clearInterval(this.autoSlideInterval);
            this.autoSlideInterval = null;
        }
    }
}

// ============================================================================
// Main Application Initialization
// ============================================================================
class TDUSAApp {
    constructor() {
        this.modules = {};
        this.init();
    }

    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.boot());
        } else {
            this.boot();
        }
    }

    boot() {
        console.log('🚀 TDUSA App initializing...');
        console.log('🚀 document.readyState =', document.readyState);

        // Create visible debug indicator
        const debugDiv = document.createElement('div');
        debugDiv.id = 'debug-init-status';
        debugDiv.style.cssText = 'position:fixed;bottom:10px;left:10px;background:#1a1a2e;color:#0f0;padding:10px;z-index:9999;font-family:monospace;font-size:11px;max-width:300px;border-radius:4px;border:1px solid #0f0;';
        debugDiv.innerHTML = '🚀 TDUSA App initializing...<br>document.readyState = ' + document.readyState;
        document.body.appendChild(debugDiv);

        const logToDebug = (msg) => {
            console.log(msg);
            debugDiv.innerHTML += '<br>' + msg;
        };

        // Core modules
        logToDebug('🚀 Initializing core modules...');
        this.modules.theme = new ThemeManager(); logToDebug('✅ ThemeManager');
        this.modules.navigation = new NavigationManager(); logToDebug('✅ NavigationManager');
        this.modules.smoothScroll = new SmoothScroll(); logToDebug('✅ SmoothScroll');
        this.modules.scrollAnimations = new ScrollAnimations(); logToDebug('✅ ScrollAnimations');
        this.modules.heroStats = new HeroStatsCounter(); logToDebug('✅ HeroStatsCounter');
        this.modules.visualEffects = new VisualEffects(); logToDebug('✅ VisualEffects');
        this.modules.performance = new PerformanceMonitor(); logToDebug('✅ PerformanceMonitor');
        this.modules.serviceWorker = new ServiceWorkerManager(); logToDebug('✅ ServiceWorkerManager');

        // Feature modules
        logToDebug('🚀 Initializing feature modules...');
        this.modules.content = new ContentManager(); logToDebug('✅ ContentManager');
        this.modules.committee = new CommitteeManager(); logToDebug('✅ CommitteeManager');
        this.modules.monitoringCommittee = new MonitoringCommitteeManager(); logToDebug('✅ MonitoringCommitteeManager');
        this.modules.events = new EventsManager(); logToDebug('✅ EventsManager');
        this.modules.gallery = new GalleryManager(); logToDebug('✅ GalleryManager');
        this.modules.pilotExam = new PilotExamManager(); logToDebug('✅ PilotExamManager');
        this.modules.pastPapers = new PastPapersManager(); logToDebug('✅ PastPapersManager');
        this.modules.testimonials = new TestimonialsManager(); logToDebug('✅ TestimonialsManager');
        this.modules.sectionVisibility = new SectionVisibilityManager(); logToDebug('✅ SectionVisibilityManager');
        this.modules.contactForm = new ContactFormManager(); logToDebug('✅ ContactFormManager');
        this.modules.cookieConsent = new CookieConsentManager(); logToDebug('✅ CookieConsentManager');

        // Update footer year
        this.updateFooterYear();

        // Add spinner animation styles
        this.addGlobalStyles();

        logToDebug('✅ TDUSA App initialized successfully');
    }

    updateFooterYear() {
        const footerYear = document.querySelector('[data-footer-year]');
        if (footerYear) {
            footerYear.textContent = new Date().getFullYear();
        }
    }

    addGlobalStyles() {
        if (!document.getElementById('global-dynamic-styles')) {
            const style = document.createElement('style');
            style.id = 'global-dynamic-styles';
            style.textContent = `
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .spinner { display: inline-block; }
            `;
            document.head.appendChild(style);
        }
    }
}

// Initialize the app
const app = new TDUSAApp();

// Export for debugging
window.TDUSA = {
    app,
    modules: app.modules,
    Utils,
    STREAM_CONFIG,
    PAST_PAPERS_CSV_URLS
};