/**
 * TDUSA - Admin Panel JavaScript
 * Complete admin functionality with data persistence
 */

// ============================================================================
// Configuration & Constants
// ============================================================================
const ADMIN_CONFIG = {
    credentials: {
        username: 'TDUSA',
        password: '123'
    },
    storage: {
        auth: 'tdusa-admin-auth',
        theme: 'tdusa-theme',
        content: 'tdusa-content',
        committee: 'tdusa-committee',
        monitoringCommittee: 'tdusa-monitoring-committee',
        events: 'tdusa-events',
        gallery: 'tdusa-gallery',
        pilotExam: 'tdusa-pilot-exam',
        activity: 'tdusa-activity'
    },
    selectors: {
        authScreen: '#auth-screen',
        authForm: '#auth-form',
        adminApp: '#admin-app',
        sidebar: '.admin-sidebar',
        sidebarToggle: '#sidebar-toggle',
        sidebarBackdrop: '#sidebar-backdrop',
        navItems: '.nav-item',
        sections: '.admin-section',
        logoutBtn: '#logout-btn',
        themeToggle: '#theme-toggle',
        toastContainer: '#toast-container'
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
            about: {
                title: 'Empowering Trincomalee\'s University Students',
                description: 'TDUSA is a non-profit organization dedicated to uniting and empowering university students from Trincomalee District, Sri Lanka. Since our establishment in 1994, we\'ve been bridging gaps and creating opportunities.',
                mission: 'To create a vibrant community where every university student from Trincomalee District can access quality education resources, leadership opportunities, and a supportive network that extends beyond graduation.',
                activities: [
                    'Pilot Exam Support: Conduct pilot exams and publish results for A/L students',
                    'Leadership Development: Workshops, seminars, and mentorship programs',
                    'Career Guidance: Job fairs, CV workshops, and alumni networking',
                    'Community Service: Blood donations, environmental drives, social services',
                    'Cultural Preservation: Events celebrating Trincomalee\'s heritage',
                    'Academic Excellence: Study groups, resource sharing, exam preparation'
                ],
                values: [
                    { icon: 'heart', title: 'Compassion', description: 'We care deeply about every student\'s journey and well-being' },
                    { icon: 'award', title: 'Excellence', description: 'Striving for the highest standards in everything we do' },
                    { icon: 'users', title: 'Community', description: 'Building lasting connections that span generations' },
                    { icon: 'zap', title: 'Innovation', description: 'Embracing new ideas to solve old challenges' }
                ]
            },
            advantages: {
                title: 'Advantages of Being a TDUSA Member',
                description: 'Join a network of 500+ university students from Trincomalee District. Access exclusive events, mentorship, career resources, and lifelong connections.',
                benefits: [
                    { icon: 'users', title: 'Networking Events', description: 'Exclusive access to mixers, alumni meetups, and industry networking sessions' },
                    { icon: 'zap', title: 'Skill Workshops', description: 'Regular workshops on leadership, communication, technical skills, and career development' },
                    { icon: 'check-circle', title: 'Mentorship Program', description: 'Connect with successful alumni mentors from your field of study' },
                    { icon: 'briefcase', title: 'Career Resources', description: 'Job boards, internship opportunities, CV reviews, and interview preparation' },
                    { icon: 'file-text', title: 'Certificate & Recognition', description: 'Official membership certificate and recognition for active participation' },
                    { icon: 'clock', title: 'Lifetime Access', description: 'Alumni network access continues after graduation with exclusive benefits' },
                    { icon: 'shield', title: 'Pilot Exam Access', description: 'Priority access to pilot exams, past papers, and result notifications' },
                    { icon: 'book', title: 'Resource Library', description: 'Access to past papers, study materials, and exclusive educational content' }
                ]
            },
            contact: {
                address: 'TDUSA Office\nTrincomalee District Secretariat\nInner Harbour Road\nTrincomalee 31000, Sri Lanka',
                phones: ['+94 77 123 4567', '+94 26 222 3344'],
                emails: ['info@tdusasl.com', 'pilotexam@tdusasl.com'],
                mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.5!2d81.23!3d8.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae5e8b8b8b8b8b%3A0x123456789!2sTrincomalee%20District%20Secretariat!5e0!3m2!1sen!2slk!4v123456789'
            }
        },
        committee: [
            { id: '1', name: 'Braveen Thuraisingam', position: 'President', photo: '/assets/images/committee/braveen.png', year: '2026' },
            { id: '2', name: 'Divejikan Sivakumar', position: 'Vice President', photo: '/assets/images/committee/divejikan.png', year: '2026' },
            { id: '3', name: 'Dusheepan Tharmalingam', position: 'Secretary', photo: '/assets/images/committee/dusheepan.png', year: '2026' },
            { id: '4', name: 'Gohethan Rajaratnam', position: 'Treasurer', photo: '/assets/images/committee/gohethan.png', year: '2026' },
            { id: '5', name: 'Lenin Prabhakaran', position: 'Academic Secretary', photo: '/assets/images/committee/lenin.png', year: '2026' },
            { id: '6', name: 'Sangeetha Mahendran', position: 'Events Coordinator', photo: '/assets/images/committee/sangeetha.png', year: '2026' },
            { id: '7', name: 'Santhosh Kumar', position: 'Sports Secretary', photo: '/assets/images/committee/santhosh.png', year: '2026' },
            { id: '8', name: 'Sathurshan Kanesalingam', position: 'Media Secretary', photo: '/assets/images/committee/sathurshan.png', year: '2026' },
            { id: '9', name: 'Sriyathurshan Navaratnam', position: 'Cultural Secretary', photo: '/assets/images/committee/sriyathurshan.png', year: '2026' },
            { id: '10', name: 'Umasuthan Thavakumar', position: 'Welfare Secretary', photo: '/assets/images/committee/umasuthan.png', year: '2026' },
            { id: '11', name: 'Vaikunthan Sivanesan', position: 'IT Secretary', photo: '/assets/images/committee/vaikunthan.png', year: '2026' },
            { id: '12', name: 'Vishagan Tharmarajah', position: 'External Affairs', photo: '/assets/images/committee/vishagan.png', year: '2026' },
            { id: '13', name: 'Harini Rajendran', position: 'Women\'s Representative', photo: '/assets/images/committee/harini.png', year: '2026' }
        ],
        monitoringCommittee: [
            { id: 'm1', name: 'Arun Tharmalingam', position: 'Chief Monitor', photo: '/assets/images/committee/placeholder.svg' },
            { id: 'm2', name: 'Priya Sivakumar', position: 'Senior Monitor', photo: '/assets/images/committee/placeholder.svg' },
            { id: 'm3', name: 'Kumar Rajaratnam', position: 'Monitor', photo: '/assets/images/committee/placeholder.svg' },
            { id: 'm4', name: 'Devi Navaratnam', position: 'Monitor', photo: '/assets/images/committee/placeholder.svg' }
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
            "20251234": { maths: 85, physics: 78, chemistry: 92, zscore: 1.847, rank: 12 },
            "20251235": { maths: 92, physics: 88, chemistry: 85, zscore: 2.103, rank: 5 },
            "20251236": { maths: 78, physics: 82, chemistry: 75, zscore: 0.923, rank: 45 },
            "20251237": { maths: 88, physics: 91, chemistry: 89, zscore: 2.341, rank: 3 },
            "20251238": { maths: 72, physics: 68, chemistry: 70, zscore: 0.456, rank: 78 },
            "20251239": { maths: 95, physics: 94, chemistry: 96, zscore: 2.876, rank: 1 },
            "20251240": { maths: 81, physics: 79, chemistry: 83, zscore: 1.234, rank: 28 },
            "20251241": { maths: 69, physics: 71, chemistry: 65, zscore: 0.123, rank: 112 },
            "20251242": { maths: 87, physics: 85, chemistry: 90, zscore: 2.012, rank: 8 },
            "20251243": { maths: 76, physics: 74, chemistry: 78, zscore: 0.678, rank: 62 }
        }
    }
};

// ============================================================================
// Utility Functions
// ============================================================================
const AdminUtils = {
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
    },

    sanitizeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    },

    formatDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    },

    getUniversityName(value) {
        const universities = {
            eastern: 'Eastern University, Sri Lanka',
            ruhuna: 'University of Ruhuna',
            peradeniya: 'University of Peradeniya',
            colombo: 'University of Colombo',
            moratuwa: 'University of Moratuwa',
            jayewardenepura: 'University of Sri Jayewardenepura',
            kelaniya: 'University of Kelaniya',
            sabaragamuwa: 'Sabaragamuwa University',
            wayamba: 'Wayamba University',
            rajrata: 'Rajarata University',
            uvawellassa: 'Uva Wellassa University',
            visual: 'University of the Visual & Performing Arts',
            jaffna: 'University of Jaffna',
            other: 'Other'
        };
        return universities[value] || value;
    },

    getCategoryBadge(category) {
        const badges = {
            pilot: 'Pilot Exam',
            academic: 'Academic',
            social: 'Social & Cultural',
            service: 'Community Service'
        };
        return badges[category] || category;
    },

    showToast(message, type = 'info', duration = 4000) {
        const container = document.querySelector(ADMIN_CONFIG.selectors.toastContainer);
        if (!container) return;

        const icons = {
            success: '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>',
            error: '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>',
            warning: '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>',
            info: '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>'
        };

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span class="toast-icon" aria-hidden="true">${icons[type]}</span>
            <span class="toast-message">${AdminUtils.sanitizeHTML(message)}</span>
            <button class="toast-close" aria-label="Dismiss"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg></button>
        `;

        container.appendChild(toast);

        const removeToast = () => {
            toast.classList.add('removing');
            toast.addEventListener('animationend', () => toast.remove());
        };

        toast.querySelector('.toast-close').addEventListener('click', removeToast);
        setTimeout(removeToast, duration);
    },

    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.hidden = false;
            document.body.style.overflow = 'hidden';
            modal.querySelector('[autofocus]')?.focus();
        }
    },

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.hidden = true;
            document.body.style.overflow = '';
        }
    },

    confirmAction(message) {
        return new Promise((resolve) => {
            const modal = document.getElementById('confirm-modal');
            const messageEl = modal.querySelector('#confirm-message');
            const confirmBtn = modal.querySelector('#confirm-action');

            messageEl.textContent = message;
            modal.hidden = false;
            document.body.style.overflow = 'hidden';

            const cleanup = (result) => {
                modal.hidden = true;
                document.body.style.overflow = '';
                confirmBtn.removeEventListener('click', onConfirm);
                modal.querySelector('[data-close]').removeEventListener('click', onCancel);
                modal.querySelector('.modal-backdrop').removeEventListener('click', onCancel);
                resolve(result);
            };

            const onConfirm = () => cleanup(true);
            const onCancel = () => cleanup(false);

            confirmBtn.addEventListener('click', onConfirm);
            modal.querySelector('[data-close]').addEventListener('click', onCancel);
            modal.querySelector('.modal-backdrop').addEventListener('click', onCancel);
        });
    },

    readFileAsDataURL(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    },

    readFileAsArrayBuffer(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsArrayBuffer(file);
        });
    },

    debounce(fn, delay) {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn.apply(this, args), delay);
        };
    }
};

// ============================================================================
// Data Store
// ============================================================================
class DataStore {
    constructor() {
        this.data = {};
        this.listeners = new Map();
    }

    async init() {
        // Load all data from localStorage
        for (const [key, storageKey] of Object.entries(ADMIN_CONFIG.storage)) {
            if (key === 'auth' || key === 'theme') continue;

            try {
                const stored = localStorage.getItem(storageKey);
                if (stored) {
                    this.data[key] = JSON.parse(stored);
                } else {
                    this.data[key] = ADMIN_CONFIG.defaultData[key] || [];
                    await this.save(key);
                }
            } catch (e) {
                console.warn(`Failed to load ${key}, using defaults:`, e);
                this.data[key] = ADMIN_CONFIG.defaultData[key] || [];
            }
        }
    }

    get(key) {
        return this.data[key];
    }

    set(key, value) {
        this.data[key] = value;
        this.save(key);
        this.notify(key, value);
    }

    async save(key) {
        const storageKey = ADMIN_CONFIG.storage[key];
        if (storageKey) {
            localStorage.setItem(storageKey, JSON.stringify(this.data[key]));
        }
    }

    subscribe(key, callback) {
        if (!this.listeners.has(key)) {
            this.listeners.set(key, new Set());
        }
        this.listeners.get(key).add(callback);
        return () => this.listeners.get(key).delete(callback);
    }

    notify(key, value) {
        const callbacks = this.listeners.get(key);
        if (callbacks) {
            callbacks.forEach(cb => cb(value));
        }
    }
}

// ============================================================================
// Auth Manager (Simplified - No login screen)
// ============================================================================
class AuthManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.adminApp = document.querySelector(ADMIN_CONFIG.selectors.adminApp);
        this.logoutBtn = document.querySelector(ADMIN_CONFIG.selectors.logoutBtn);
        this.isAuthenticated = true; // Always authenticated
        this.init();
    }

    init() {
        // Admin app is always visible (no login screen in HTML)
        if (this.adminApp) {
            this.adminApp.hidden = false;
            this.adminApp.classList.remove('is-hidden');
        }
        this.bindEvents();
        console.log('✅ AuthManager initialized - no login required');
    }

    bindEvents() {
        this.logoutBtn?.addEventListener('click', () => this.logout());
    }

    logout() {
        localStorage.removeItem(ADMIN_CONFIG.storage.auth);
        AdminUtils.showToast('Logged out successfully', 'info');
        // Page reload to reset state (since no login screen exists)
        window.location.reload();
    }
}

// ============================================================================
// Theme Manager
// ============================================================================
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem(ADMIN_CONFIG.storage.theme) ||
                     (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        this.toggle = document.querySelector(ADMIN_CONFIG.selectors.themeToggle);
        this.init();
    }

    init() {
        this.applyTheme(this.theme);
        this.bindEvents();
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(ADMIN_CONFIG.storage.theme, theme);
        this.theme = theme;
    }

    toggle() {
        this.applyTheme(this.theme === 'light' ? 'dark' : 'light');
    }

    bindEvents() {
        this.toggle?.addEventListener('click', () => this.toggle());
    }
}

// ============================================================================
// Sidebar Manager
// ============================================================================
class SidebarManager {
    constructor() {
        this.sidebar = document.querySelector(ADMIN_CONFIG.selectors.sidebar);
        this.toggle = document.querySelector(ADMIN_CONFIG.selectors.sidebarToggle);
        this.backdrop = document.querySelector(ADMIN_CONFIG.selectors.sidebarBackdrop);
        this.navItems = document.querySelectorAll(ADMIN_CONFIG.selectors.navItems);
        this.sections = document.querySelectorAll(ADMIN_CONFIG.selectors.sections);
        this.pageTitle = document.getElementById('page-title');
        this.currentSection = 'dashboard';
        this.init();
    }

    init() {
        this.bindEvents();
        this.showSection('dashboard');
    }

    bindEvents() {
        // Sidebar toggle
        this.toggle?.addEventListener('click', () => this.toggleSidebar());
        this.backdrop?.addEventListener('click', () => this.closeSidebar());

        // Navigation items
        this.navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = item.dataset.section;
                this.showSection(section);
                this.closeSidebar();
            });
        });

        // Quick action buttons
        document.querySelectorAll('[data-section]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const section = btn.dataset.section;
                this.showSection(section);
            });
        });
    }

    toggleSidebar() {
        this.sidebar.classList.toggle('open');
        this.backdrop.classList.toggle('visible');
        this.toggle.setAttribute('aria-expanded', this.sidebar.classList.contains('open'));
    }

    closeSidebar() {
        this.sidebar.classList.remove('open');
        this.backdrop.classList.remove('visible');
        this.toggle.setAttribute('aria-expanded', 'false');
    }

    showSection(sectionId) {
        // Update nav items
        this.navItems.forEach(item => {
            const isActive = item.dataset.section === sectionId;
            item.classList.toggle('active', isActive);
            item.setAttribute('aria-selected', isActive);
        });

        // Update sections
        this.sections.forEach(section => {
            const isActive = section.id === sectionId;
            section.hidden = !isActive;
            section.setAttribute('aria-hidden', !isActive);
        });

        // Update page title
        const titles = {
            dashboard: 'Dashboard',
            content: 'Page Content',
            committee: 'Committee Members',
            events: 'Events & Gallery',
            'pilot-exam': 'Pilot Exam Results',
            settings: 'Settings'
        };
        this.pageTitle.textContent = titles[sectionId] || 'Dashboard';
        this.currentSection = sectionId;
    }
}

// ============================================================================
// Content Manager
// ============================================================================
class ContentManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.currentPanel = 'hero';
        this.init();
    }

    init() {
        this.bindTabs();
        this.bindForms();
        this.loadData();
        this.renderValuesEditor();
        this.renderBenefitsEditor();
    }

    bindTabs() {
        document.querySelectorAll('.content-tab').forEach(tab => {
            tab.addEventListener('click', () => this.switchTab(tab.dataset.panel));
        });
    }

    switchTab(panel) {
        document.querySelectorAll('.content-tab').forEach(tab => {
            const isActive = tab.dataset.panel === panel;
            tab.classList.toggle('active', isActive);
            tab.setAttribute('aria-selected', isActive);
        });

        document.querySelectorAll('.tab-panel').forEach(p => {
            const isActive = p.id === `panel-${panel}`;
            p.hidden = !isActive;
            p.setAttribute('aria-hidden', !isActive);
        });

        this.currentPanel = panel;
    }

    bindForms() {
        // Hero form
        document.getElementById('hero-form')?.addEventListener('submit', (e) => this.saveHero(e));
        document.getElementById('hero-reset')?.addEventListener('click', () => this.resetHero());

        // About form
        document.getElementById('about-form')?.addEventListener('submit', (e) => this.saveAbout(e));
        document.getElementById('about-reset')?.addEventListener('click', () => this.resetAbout());
        document.getElementById('add-value')?.addEventListener('click', () => this.addValue());

        // Advantages form
        document.getElementById('advantages-form')?.addEventListener('submit', (e) => this.saveAdvantages(e));
        document.getElementById('advantages-reset')?.addEventListener('click', () => this.resetAdvantages());
        document.getElementById('add-benefit')?.addEventListener('click', () => this.addBenefit());

        // Contact form
        document.getElementById('contact-form-admin')?.addEventListener('submit', (e) => this.saveContact(e));
        document.getElementById('contact-reset')?.addEventListener('click', () => this.resetContact());
    }

    loadData() {
        const content = this.dataStore.get('content');
        if (content) {
            this.populateHero(content.hero);
            this.populateAbout(content.about);
            this.populateAdvantages(content.advantages);
            this.populateContact(content.contact);
        }
    }

    // Hero
    populateHero(hero) {
        document.getElementById('hero-badge').value = hero.badge;
        document.getElementById('hero-title').value = hero.title;
        document.getElementById('hero-subtitle').value = hero.subtitle;
        document.getElementById('hero-btn-primary').value = hero.btnPrimary;
        document.getElementById('hero-btn-secondary').value = hero.btnSecondary;
    }

    saveHero(e) {
        e.preventDefault();
        const content = this.dataStore.get('content');
        content.hero = {
            badge: document.getElementById('hero-badge').value,
            title: document.getElementById('hero-title').value,
            subtitle: document.getElementById('hero-subtitle').value,
            btnPrimary: document.getElementById('hero-btn-primary').value,
            btnSecondary: document.getElementById('hero-btn-secondary').value
        };
        this.dataStore.set('content', content);
        this.addActivity('Hero section updated');
        AdminUtils.showToast('Hero section saved successfully', 'success');
    }

    resetHero() {
        const defaults = ADMIN_CONFIG.defaultData.content.hero;
        this.populateHero(defaults);
    }

    // About
    populateAbout(about) {
        document.getElementById('about-title').value = about.title;
        document.getElementById('about-description').value = about.description;
        document.getElementById('about-mission').value = about.mission;
        document.getElementById('about-activities').value = about.activities.join('\n');
    }

    saveAbout(e) {
        e.preventDefault();
        const content = this.dataStore.get('content');
        content.about = {
            title: document.getElementById('about-title').value,
            description: document.getElementById('about-description').value,
            mission: document.getElementById('about-mission').value,
            activities: document.getElementById('about-activities').value.split('\n').filter(a => a.trim()),
            values: this.getValuesFromEditor()
        };
        this.dataStore.set('content', content);
        this.addActivity('About section updated');
        AdminUtils.showToast('About section saved successfully', 'success');
    }

    resetAbout() {
        const defaults = ADMIN_CONFIG.defaultData.content.about;
        this.populateAbout(defaults);
        this.renderValuesEditor(defaults.values);
    }

    // Values Editor
    renderValuesEditor(values = null) {
        const container = document.getElementById('values-editor');
        const data = values || this.dataStore.get('content')?.about?.values || ADMIN_CONFIG.defaultData.content.about.values;

        container.innerHTML = data.map((value, index) => `
            <div class="value-item" data-index="${index}">
                <input type="text" class="value-icon" placeholder="Icon (heart, award, users, zap)" value="${AdminUtils.sanitizeHTML(value.icon)}">
                <input type="text" class="value-title" placeholder="Title" value="${AdminUtils.sanitizeHTML(value.title)}">
                <textarea class="value-desc" placeholder="Description" rows="2">${AdminUtils.sanitizeHTML(value.description)}</textarea>
                <button type="button" class="btn-icon" data-delete="${index}" aria-label="Delete value"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
            </div>
        `).join('');

        container.querySelectorAll('[data-delete]').forEach(btn => {
            btn.addEventListener('click', () => this.deleteValue(parseInt(btn.dataset.delete)));
        });
    }

    getValuesFromEditor() {
        const items = document.querySelectorAll('#values-editor .value-item');
        return Array.from(items).map(item => ({
            icon: item.querySelector('.value-icon').value || 'heart',
            title: item.querySelector('.value-title').value || 'Value',
            description: item.querySelector('.value-desc').value || ''
        }));
    }

    addValue() {
        const container = document.getElementById('values-editor');
        const index = container.children.length;
        const div = document.createElement('div');
        div.className = 'value-item';
        div.dataset.index = index;
        div.innerHTML = `
            <input type="text" class="value-icon" placeholder="Icon" value="heart">
            <input type="text" class="value-title" placeholder="Title" value="New Value">
            <textarea class="value-desc" placeholder="Description" rows="2"></textarea>
            <button type="button" class="btn-icon" data-delete="${index}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
        `;
        container.appendChild(div);
        div.querySelector('[data-delete]').addEventListener('click', () => this.deleteValue(index));
    }

    deleteValue(index) {
        const container = document.getElementById('values-editor');
        const item = container.querySelector(`[data-index="${index}"]`);
        if (item) {
            item.remove();
            // Re-index remaining items
            container.querySelectorAll('.value-item').forEach((el, i) => {
                el.dataset.index = i;
                el.querySelector('[data-delete]')?.setAttribute('data-delete', i);
            });
        }
    }

    // Advantages
    populateAdvantages(adv) {
        document.getElementById('advantages-title').value = adv.title;
        document.getElementById('advantages-description').value = adv.description;
    }

    saveAdvantages(e) {
        e.preventDefault();
        const content = this.dataStore.get('content');
        content.advantages = {
            title: document.getElementById('advantages-title').value,
            description: document.getElementById('advantages-description').value,
            benefits: this.getBenefitsFromEditor()
        };
        this.dataStore.set('content', content);
        this.addActivity('Advantages section updated');
        AdminUtils.showToast('Advantages saved successfully', 'success');
    }

    resetAdvantages() {
        const defaults = ADMIN_CONFIG.defaultData.content.advantages;
        this.populateAdvantages(defaults);
        this.renderBenefitsEditor(defaults.benefits);
    }

    renderBenefitsEditor(benefits = null) {
        const container = document.getElementById('benefits-editor');
        const data = benefits || this.dataStore.get('content')?.advantages?.benefits || ADMIN_CONFIG.defaultData.content.advantages.benefits;

        container.innerHTML = data.map((benefit, index) => `
            <div class="benefit-item" data-index="${index}">
                <input type="text" class="benefit-icon" placeholder="Icon" value="${AdminUtils.sanitizeHTML(benefit.icon)}">
                <input type="text" class="benefit-title" placeholder="Title" value="${AdminUtils.sanitizeHTML(benefit.title)}">
                <textarea class="benefit-desc" placeholder="Description" rows="2">${AdminUtils.sanitizeHTML(benefit.description)}</textarea>
                <button type="button" class="btn-icon" data-delete="${index}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
            </div>
        `).join('');

        container.querySelectorAll('[data-delete]').forEach(btn => {
            btn.addEventListener('click', () => this.deleteBenefit(parseInt(btn.dataset.delete)));
        });
    }

    getBenefitsFromEditor() {
        const items = document.querySelectorAll('#benefits-editor .benefit-item');
        return Array.from(items).map(item => ({
            icon: item.querySelector('.benefit-icon').value || 'check-circle',
            title: item.querySelector('.benefit-title').value || 'Benefit',
            description: item.querySelector('.benefit-desc').value || ''
        }));
    }

    addBenefit() {
        const container = document.getElementById('benefits-editor');
        const index = container.children.length;
        const div = document.createElement('div');
        div.className = 'benefit-item';
        div.dataset.index = index;
        div.innerHTML = `
            <input type="text" class="benefit-icon" placeholder="Icon" value="check-circle">
            <input type="text" class="benefit-title" placeholder="Title" value="New Benefit">
            <textarea class="benefit-desc" placeholder="Description" rows="2"></textarea>
            <button type="button" class="btn-icon" data-delete="${index}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
        `;
        container.appendChild(div);
        div.querySelector('[data-delete]').addEventListener('click', () => this.deleteBenefit(index));
    }

    deleteBenefit(index) {
        const container = document.getElementById('benefits-editor');
        const item = container.querySelector(`[data-index="${index}"]`);
        if (item) {
            item.remove();
            container.querySelectorAll('.benefit-item').forEach((el, i) => {
                el.dataset.index = i;
                el.querySelector('[data-delete]')?.setAttribute('data-delete', i);
            });
        }
    }

    // Contact
    populateContact(contact) {
        document.getElementById('contact-address').value = contact.address;
        document.getElementById('contact-phones').value = contact.phones.join('\n');
        document.getElementById('contact-emails').value = contact.emails.join('\n');
        document.getElementById('contact-map').value = contact.mapUrl;
    }

    saveContact(e) {
        e.preventDefault();
        const content = this.dataStore.get('content');
        content.contact = {
            address: document.getElementById('contact-address').value,
            phones: document.getElementById('contact-phones').value.split('\n').filter(p => p.trim()),
            emails: document.getElementById('contact-emails').value.split('\n').filter(e => e.trim()),
            mapUrl: document.getElementById('contact-map').value
        };
        this.dataStore.set('content', content);
        this.addActivity('Contact information updated');
        AdminUtils.showToast('Contact information saved successfully', 'success');
    }

    resetContact() {
        const defaults = ADMIN_CONFIG.defaultData.content.contact;
        this.populateContact(defaults);
    }

    addActivity(action) {
        const activities = JSON.parse(localStorage.getItem(ADMIN_CONFIG.storage.activity) || '[]');
        activities.unshift({
            action,
            time: new Date().toISOString()
        });
        localStorage.setItem(ADMIN_CONFIG.storage.activity, JSON.stringify(activities.slice(0, 50)));
    }
}

// ============================================================================
// Committee Manager
// ============================================================================
class CommitteeManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadCurrentYear();
        this.renderTable();
    }

    bindEvents() {
        // Current year selector
        const yearSelector = document.getElementById('current-committee-year');
        yearSelector?.addEventListener('change', (e) => this.onYearChange(e.target.value));

        // Add member button
        document.getElementById('add-member-btn')?.addEventListener('click', () => this.openModal());

        // Member form
        document.getElementById('member-form')?.addEventListener('submit', (e) => this.saveMember(e));

        // Photo upload
        document.getElementById('member-photo-btn')?.addEventListener('click', () => {
            document.getElementById('member-photo')?.click();
        });
        document.getElementById('member-photo')?.addEventListener('change', (e) => this.handlePhotoPreview(e, 'member-photo-preview'));

        // Modal close
        document.querySelectorAll('#member-modal [data-close]').forEach(btn => {
            btn.addEventListener('click', () => AdminUtils.hideModal('member-modal'));
        });
    }

    loadCurrentYear() {
        const savedYear = localStorage.getItem('tdusa-committee-year') || '2026';
        this.currentYear = savedYear;
        const yearSelector = document.getElementById('current-committee-year');
        if (yearSelector) {
            yearSelector.value = savedYear;
        }
        this.updateYearSelectOptions(savedYear);
    }

    onYearChange(year) {
        this.currentYear = year;
        localStorage.setItem('tdusa-committee-year', year);
        this.updateYearSelectOptions(year);
        this.renderTable();
        // Update visibility controls year display
        this.updateVisibilityControlsYearDisplay(year);
        AdminUtils.showToast(`Committee year changed to ${year}`, 'success');
    }

    updateVisibilityControlsYearDisplay(year) {
        const yearDisplays = document.querySelectorAll('[data-committee-year-visibility]');
        yearDisplays.forEach(el => {
            el.textContent = year;
        });
    }

    updateYearSelectOptions(year) {
        const select = document.getElementById('member-year-select');
        if (!select) return;

        // Only show the current committee year in the dropdown
        select.innerHTML = `<option value="${year}" selected>${year}</option>`;
        select.value = year;
        document.getElementById('member-year').value = year;
    }

    getCurrentYear() {
        return this.currentYear;
    }

    renderTable() {
        const committee = this.dataStore.get('committee') || [];
        const filtered = committee.filter(m => m.year === this.currentYear);
        const tbody = document.getElementById('committee-tbody');

        if (filtered.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 3rem; color: var(--color-text-muted);">
                        No committee members for ${this.currentYear}
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = filtered.map(member => `
            <tr data-id="${member.id}">
                <td>
                    <img src="${AdminUtils.sanitizeHTML(member.photo)}" alt="${AdminUtils.sanitizeHTML(member.name)}" class="member-photo" onerror="this.src='/assets/images/committee/placeholder.svg'">
                </td>
                <td>${AdminUtils.sanitizeHTML(member.name)}</td>
                <td>${AdminUtils.sanitizeHTML(member.position)}</td>
                <td>
                    <label class="toggle-switch" title="Toggle visibility on website">
                        <input type="checkbox" class="visibility-toggle" data-id="${member.id}" data-type="committee" ${member.visible !== false ? 'checked' : ''} aria-label="Show ${AdminUtils.sanitizeHTML(member.name)} on website">
                        <span class="toggle-slider"></span>
                    </label>
                </td>
                <td>
                    <div class="table-actions">
                        <button class="btn-icon" data-edit="${member.id}" aria-label="Edit"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path fill="currentColor" d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
                        <button class="btn-icon delete" data-delete="${member.id}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
                    </div>
                </td>
            </tr>
        `).join('');

        // Bind edit/delete buttons
        tbody.querySelectorAll('[data-edit]').forEach(btn => {
            btn.addEventListener('click', () => this.openModal(btn.dataset.edit));
        });
        tbody.querySelectorAll('[data-delete]').forEach(btn => {
            btn.addEventListener('click', () => this.deleteMember(btn.dataset.delete));
        });

        // Bind visibility toggles
        tbody.querySelectorAll('.visibility-toggle').forEach(toggle => {
            toggle.addEventListener('change', (e) => this.toggleVisibility(e.target));
        });
    }

    toggleVisibility(toggle) {
        const id = toggle.dataset.id;
        const type = toggle.dataset.type;
        const visible = toggle.checked;

        let storageKey;
        switch (type) {
            case 'committee':
                storageKey = 'committee';
                break;
            case 'monitoringCommittee':
                storageKey = 'monitoringCommittee';
                break;
            case 'events':
                storageKey = 'events';
                break;
            case 'gallery':
                storageKey = 'gallery';
                break;
        }

        if (storageKey) {
            const items = this.dataStore.get(storageKey) || [];
            const item = items.find(m => m.id === id);
            if (item) {
                item.visible = visible;
                this.dataStore.set(storageKey, items);
                AdminUtils.showToast(`${type} visibility updated`, 'success');
            }
        }
    }

    openModal(id = null) {
        const form = document.getElementById('member-form');
        form.reset();
        document.getElementById('member-id').value = '';
        // Set year to current committee year
        document.getElementById('member-year-select').value = this.currentYear;
        document.getElementById('member-year').value = this.currentYear;
        document.getElementById('member-photo-preview').innerHTML = '';

        const title = document.getElementById('member-modal-title');

        if (id) {
            const member = (this.dataStore.get('committee') || []).find(m => m.id === id);
            if (member) {
                title.textContent = 'Edit Committee Member';
                document.getElementById('member-id').value = member.id;
                document.getElementById('member-name').value = member.name;
                document.getElementById('member-position').value = member.position;
                // Year is already set to current year
                if (member.photo) {
                    document.getElementById('member-photo-preview').innerHTML = `
                        <img src="${AdminUtils.sanitizeHTML(member.photo)}" alt="Preview" style="width: 48px; height: 48px; border-radius: var(--radius-md); object-fit: cover;">
                    `;
                }
            }
        } else {
            title.textContent = 'Add Committee Member';
        }

        AdminUtils.showModal('member-modal');
    }

    async saveMember(e) {
        e.preventDefault();

        const id = document.getElementById('member-id').value;
        const photoInput = document.getElementById('member-photo');
        let photo = '';

        if (photoInput.files[0]) {
            photo = await AdminUtils.readFileAsDataURL(photoInput.files[0]);
        } else if (id) {
            // Keep existing photo
            const existing = (this.dataStore.get('committee') || []).find(m => m.id === id);
            photo = existing?.photo || '';
        }

        // Preserve visibility when editing
        let visible = true;
        if (id) {
            const existing = (this.dataStore.get('committee') || []).find(m => m.id === id);
            visible = existing?.visible !== false;
        }

        const member = {
            id: id || AdminUtils.generateId(),
            name: document.getElementById('member-name').value,
            position: document.getElementById('member-position').value,
            year: this.currentYear, // Always use current committee year
            photo,
            visible
        };

        const committee = this.dataStore.get('committee') || [];
        const index = committee.findIndex(m => m.id === member.id);

        if (index >= 0) {
            committee[index] = member;
        } else {
            committee.push(member);
        }

        this.dataStore.set('committee', committee);
        this.renderTable();
        AdminUtils.hideModal('member-modal');
        AdminUtils.showToast(id ? 'Member updated' : 'Member added', 'success');
    }

    async deleteMember(id) {
        const confirmed = await AdminUtils.confirmAction('Are you sure you want to delete this committee member?');
        if (!confirmed) return;

        const committee = (this.dataStore.get('committee') || []).filter(m => m.id !== id);
        this.dataStore.set('committee', committee);
        this.renderTable();
        AdminUtils.showToast('Member deleted', 'success');
    }

    handlePhotoPreview(e, previewId) {
        const file = e.target.files[0];
        if (!file) return;

        const preview = document.getElementById(previewId);
        const url = URL.createObjectURL(file);
        preview.innerHTML = `<img src="${url}" alt="Preview" style="width: 48px; height: 48px; border-radius: var(--radius-md); object-fit: cover;">`;
    }
}

// ============================================================================
// Monitoring Committee Manager
// ============================================================================
class MonitoringCommitteeManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.init();
    }

    init() {
        this.bindEvents();
        this.renderTable();
    }

    bindEvents() {
        // Add member button
        document.getElementById('add-monitoring-member-btn')?.addEventListener('click', () => this.openModal());

        // Member form
        document.getElementById('monitoring-member-form')?.addEventListener('submit', (e) => this.saveMember(e));

        // Photo upload
        document.getElementById('monitoring-member-photo-btn')?.addEventListener('click', () => {
            document.getElementById('monitoring-member-photo')?.click();
        });
        document.getElementById('monitoring-member-photo')?.addEventListener('change', (e) => this.handlePhotoPreview(e, 'monitoring-member-photo-preview'));

        // Modal close
        document.querySelectorAll('#monitoring-member-modal [data-close]').forEach(btn => {
            btn.addEventListener('click', () => AdminUtils.hideModal('monitoring-member-modal'));
        });
    }

    renderTable() {
        const monitoringCommittee = this.dataStore.get('monitoringCommittee') || [];
        const tbody = document.getElementById('monitoring-committee-tbody');

        if (monitoringCommittee.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 3rem; color: var(--color-text-muted);">
                        No monitoring committee members
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = monitoringCommittee.map(member => `
            <tr data-id="${member.id}">
                <td>
                    <img src="${AdminUtils.sanitizeHTML(member.photo)}" alt="${AdminUtils.sanitizeHTML(member.name)}" class="member-photo" onerror="this.src='/assets/images/committee/placeholder.svg'">
                </td>
                <td>${AdminUtils.sanitizeHTML(member.name)}</td>
                <td>${AdminUtils.sanitizeHTML(member.position)}</td>
                <td>
                    <label class="toggle-switch" title="Toggle visibility on website">
                        <input type="checkbox" class="visibility-toggle" data-id="${member.id}" data-type="monitoringCommittee" ${member.visible !== false ? 'checked' : ''} aria-label="Show ${AdminUtils.sanitizeHTML(member.name)} on website">
                        <span class="toggle-slider"></span>
                    </label>
                </td>
                <td>
                    <div class="table-actions">
                        <button class="btn-icon" data-edit="${member.id}" aria-label="Edit"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path fill="currentColor" d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
                        <button class="btn-icon delete" data-delete="${member.id}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
                    </div>
                </td>
            </tr>
        `).join('');

        // Bind edit/delete buttons
        tbody.querySelectorAll('[data-edit]').forEach(btn => {
            btn.addEventListener('click', () => this.openModal(btn.dataset.edit));
        });
        tbody.querySelectorAll('[data-delete]').forEach(btn => {
            btn.addEventListener('click', () => this.deleteMember(btn.dataset.delete));
        });

        // Bind visibility toggles
        tbody.querySelectorAll('.visibility-toggle').forEach(toggle => {
            toggle.addEventListener('change', (e) => this.toggleVisibility(e.target));
        });
    }

    openModal(id = null) {
        const form = document.getElementById('monitoring-member-form');
        form.reset();
        document.getElementById('monitoring-member-id').value = '';
        document.getElementById('monitoring-member-photo-preview').innerHTML = '';

        const title = document.getElementById('monitoring-member-modal-title');

        if (id) {
            const member = (this.dataStore.get('monitoringCommittee') || []).find(m => m.id === id);
            if (member) {
                title.textContent = 'Edit Monitoring Committee Member';
                document.getElementById('monitoring-member-id').value = member.id;
                document.getElementById('monitoring-member-name').value = member.name;
                document.getElementById('monitoring-member-position').value = member.position;
                if (member.photo) {
                    document.getElementById('monitoring-member-photo-preview').innerHTML = `
                        <img src="${AdminUtils.sanitizeHTML(member.photo)}" alt="Preview" style="width: 48px; height: 48px; border-radius: var(--radius-md); object-fit: cover;">
                    `;
                }
            }
        } else {
            title.textContent = 'Add Monitoring Committee Member';
        }

        AdminUtils.showModal('monitoring-member-modal');
    }

    async saveMember(e) {
        e.preventDefault();

        const id = document.getElementById('monitoring-member-id').value;
        const photoInput = document.getElementById('monitoring-member-photo');
        let photo = '';

        if (photoInput.files[0]) {
            photo = await AdminUtils.readFileAsDataURL(photoInput.files[0]);
        } else if (id) {
            // Keep existing photo
            const existing = (this.dataStore.get('monitoringCommittee') || []).find(m => m.id === id);
            photo = existing?.photo || '';
        } else {
            // Default placeholder for monitoring committee members
            photo = '/assets/images/committee/placeholder.svg';
        }

        const member = {
            id: id || AdminUtils.generateId(),
            name: document.getElementById('monitoring-member-name').value,
            position: document.getElementById('monitoring-member-position').value,
            photo
        };

        const monitoringCommittee = this.dataStore.get('monitoringCommittee') || [];
        const index = monitoringCommittee.findIndex(m => m.id === member.id);

        if (index >= 0) {
            monitoringCommittee[index] = member;
        } else {
            monitoringCommittee.push(member);
        }

        this.dataStore.set('monitoringCommittee', monitoringCommittee);
        this.renderTable();
        AdminUtils.hideModal('monitoring-member-modal');
        AdminUtils.showToast(id ? 'Member updated' : 'Member added', 'success');
    }

    async deleteMember(id) {
        const confirmed = await AdminUtils.confirmAction('Are you sure you want to delete this monitoring committee member?');
        if (!confirmed) return;

        const monitoringCommittee = (this.dataStore.get('monitoringCommittee') || []).filter(m => m.id !== id);
        this.dataStore.set('monitoringCommittee', monitoringCommittee);
        this.renderTable();
        AdminUtils.showToast('Member deleted', 'success');
    }

    handlePhotoPreview(e, previewId) {
        const file = e.target.files[0];
        if (!file) return;

        const preview = document.getElementById(previewId);
        const url = URL.createObjectURL(file);
        preview.innerHTML = `<img src="${url}" alt="Preview" style="width: 48px; height: 48px; border-radius: var(--radius-md); object-fit: cover;">`;
    }
}

// ============================================================================
// Events Manager
// ============================================================================
class EventsManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.currentPanel = 'events-list';
        this.init();
    }

    init() {
        this.bindTabs();
        this.bindEvents();
        this.renderEventsTable();
        this.renderGallery();
    }

    bindTabs() {
        document.querySelectorAll('.events-tab').forEach(tab => {
            tab.addEventListener('click', () => this.switchTab(tab.dataset.panel));
        });
    }

    switchTab(panel) {
        this.currentPanel = panel;

        document.querySelectorAll('.events-tab').forEach(tab => {
            const isActive = tab.dataset.panel === panel;
            tab.classList.toggle('active', isActive);
            tab.setAttribute('aria-selected', isActive);
        });

        document.querySelectorAll('#events .tab-panel').forEach(p => {
            const isActive = p.id === panel;
            p.hidden = !isActive;
            p.setAttribute('aria-hidden', !isActive);
        });
    }

    bindEvents() {
        // Add event
        document.getElementById('add-event-btn')?.addEventListener('click', () => this.openEventModal());

        // Add gallery
        document.getElementById('add-gallery-btn')?.addEventListener('click', () => this.openGalleryModal());

        // Event form
        document.getElementById('event-form')?.addEventListener('submit', (e) => this.saveEvent(e));

        // Gallery form
        document.getElementById('gallery-form')?.addEventListener('submit', (e) => this.saveGallery(e));

        // Photo uploads
        this.bindPhotoUpload('event-image-btn', 'event-image', 'event-image-preview', false);
        this.bindPhotoUpload('event-gallery-btn', 'event-gallery', 'event-gallery-preview', true);
        this.bindPhotoUpload('gallery-image-btn', 'gallery-image', 'gallery-image-preview', false);

        // Modal close
        document.querySelectorAll('#event-modal [data-close], #gallery-modal [data-close]').forEach(btn => {
            btn.addEventListener('click', () => {
                AdminUtils.hideModal('event-modal');
                AdminUtils.hideModal('gallery-modal');
            });
        });
    }

    bindPhotoUpload(btnId, inputId, previewId, multiple) {
        const btn = document.getElementById(btnId);
        const input = document.getElementById(inputId);
        const preview = document.getElementById(previewId);

        btn?.addEventListener('click', () => input?.click());

        input?.addEventListener('change', async (e) => {
            const files = Array.from(e.target.files);
            preview.innerHTML = '';

            for (const file of files) {
                const url = URL.createObjectURL(file);
                if (multiple) {
                    const div = document.createElement('div');
                    div.className = 'gallery-preview-item';
                    div.innerHTML = `
                        <img src="${url}" alt="Preview">
                        <button type="button" class="remove-btn" aria-label="Remove"><svg viewBox="0 0 24 24" width="12" height="12"><path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg></button>
                    `;
                    div.querySelector('.remove-btn').addEventListener('click', () => div.remove());
                    preview.appendChild(div);
                } else {
                    preview.innerHTML = `<img src="${url}" alt="Preview" style="width: 48px; height: 48px; border-radius: var(--radius-md); object-fit: cover;">`;
                }
            }
        });
    }

    renderEventsTable() {
        const events = this.dataStore.get('events') || [];
        const tbody = document.getElementById('events-tbody');

        if (events.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 3rem; color: var(--color-text-muted);">No events</td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = events.map(event => `
            <tr data-id="${event.id}">
                <td><img src="${AdminUtils.sanitizeHTML(event.image)}" alt="" class="event-thumb" onerror="this.src='/assets/images/events/placeholder.svg'"></td>
                <td>${AdminUtils.sanitizeHTML(event.title)}</td>
                <td><span class="category-badge ${event.category}">${AdminUtils.getCategoryBadge(event.category)}</span></td>
                <td>${AdminUtils.formatDate(event.date)}</td>
                <td>${event.gallery?.length || 0} images</td>
                <td>
                    <div class="table-actions">
                        <button class="btn-icon" data-edit="${event.id}" aria-label="Edit"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/></svg></button>
                        <button class="btn-icon delete" data-delete="${event.id}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
                    </div>
                </td>
            </tr>
        `).join('');

        tbody.querySelectorAll('[data-edit]').forEach(btn => {
            btn.addEventListener('click', () => this.openEventModal(btn.dataset.edit));
        });
        tbody.querySelectorAll('[data-delete]').forEach(btn => {
            btn.addEventListener('click', () => this.deleteEvent(btn.dataset.delete));
        });
    }

    renderGallery() {
        const gallery = this.dataStore.get('gallery') || [];
        const container = document.getElementById('gallery-grid');

        if (gallery.length === 0) {
            container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--color-text-muted); padding: 2rem;">No gallery images</p>';
            return;
        }

        container.innerHTML = gallery.map(item => `
            <div class="gallery-admin-item" data-id="${item.id}">
                <img src="${AdminUtils.sanitizeHTML(item.image)}" alt="${AdminUtils.sanitizeHTML(item.caption)}" onerror="this.src='/assets/images/moments/placeholder.svg'">
                <div class="gallery-admin-overlay">
                    <span class="gallery-admin-caption">${AdminUtils.sanitizeHTML(item.caption) || 'No caption'}</span>
                    <div class="gallery-admin-actions">
                        <button class="btn-icon" data-edit="${item.id}" aria-label="Edit"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/></svg></button>
                        <button class="btn-icon delete" data-delete="${item.id}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
                    </div>
                </div>
            </div>
        `).join('');

        container.querySelectorAll('[data-edit]').forEach(btn => {
            btn.addEventListener('click', () => this.openGalleryModal(btn.dataset.edit));
        });
        container.querySelectorAll('[data-delete]').forEach(btn => {
            btn.addEventListener('click', () => this.deleteGallery(btn.dataset.delete));
        });
    }

    openEventModal(id = null) {
        const form = document.getElementById('event-form');
        form.reset();
        document.getElementById('event-id').value = '';
        document.getElementById('event-image-preview').innerHTML = '';
        document.getElementById('event-gallery-preview').innerHTML = '';

        const title = document.getElementById('event-modal-title');

        if (id) {
            const event = (this.dataStore.get('events') || []).find(e => e.id === id);
            if (event) {
                title.textContent = 'Edit Event';
                document.getElementById('event-id').value = event.id;
                document.getElementById('event-title').value = event.title;
                document.getElementById('event-category').value = event.category;
                document.getElementById('event-date').value = event.date;
                document.getElementById('event-description').value = event.description;
                if (event.image) {
                    document.getElementById('event-image-preview').innerHTML = `<img src="${AdminUtils.sanitizeHTML(event.image)}" alt="Preview" style="width: 48px; height: 48px; border-radius: var(--radius-md); object-fit: cover;">`;
                }
                if (event.gallery) {
                    const preview = document.getElementById('event-gallery-preview');
                    event.gallery.forEach((img, i) => {
                        const div = document.createElement('div');
                        div.className = 'gallery-preview-item';
                        div.innerHTML = `<img src="${AdminUtils.sanitizeHTML(img)}" alt="Preview"><button type="button" class="remove-btn" data-index="${i}" aria-label="Remove"><svg viewBox="0 0 24 24" width="12" height="12"><path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg></button>`;
                        div.querySelector('.remove-btn').addEventListener('click', () => {
                            event.gallery.splice(i, 1);
                            div.remove();
                        });
                        preview.appendChild(div);
                    });
                }
            }
        } else {
            title.textContent = 'Add Event';
        }

        AdminUtils.showModal('event-modal');
    }

    openGalleryModal(id = null) {
        const form = document.getElementById('gallery-form');
        form.reset();
        document.getElementById('gallery-id').value = '';
        document.getElementById('gallery-image-preview').innerHTML = '';

        const title = document.getElementById('gallery-modal-title');

        if (id) {
            const item = (this.dataStore.get('gallery') || []).find(g => g.id === id);
            if (item) {
                title.textContent = 'Edit Gallery Image';
                document.getElementById('gallery-id').value = item.id;
                document.getElementById('gallery-caption').value = item.caption;
                if (item.image) {
                    document.getElementById('gallery-image-preview').innerHTML = `<img src="${AdminUtils.sanitizeHTML(item.image)}" alt="Preview" style="width: 48px; height: 48px; border-radius: var(--radius-md); object-fit: cover;">`;
                }
            }
        } else {
            title.textContent = 'Add Gallery Image';
        }

        AdminUtils.showModal('gallery-modal');
    }

    async saveEvent(e) {
        e.preventDefault();

        const id = document.getElementById('event-id').value;
        const imageInput = document.getElementById('event-image');
        const galleryInput = document.getElementById('event-gallery');

        let image = '';
        if (imageInput.files[0]) {
            image = await AdminUtils.readFileAsDataURL(imageInput.files[0]);
        } else if (id) {
            const existing = (this.dataStore.get('events') || []).find(ev => ev.id === id);
            image = existing?.image || '';
        }

        const gallery = [];
        const galleryPreview = document.getElementById('event-gallery-preview');
        galleryPreview.querySelectorAll('img').forEach(img => {
            gallery.push(img.src);
        });

        // Also include newly selected files
        if (galleryInput.files.length > 0) {
            for (const file of galleryInput.files) {
                gallery.push(await AdminUtils.readFileAsDataURL(file));
            }
        }

        const event = {
            id: id || AdminUtils.generateId(),
            title: document.getElementById('event-title').value,
            category: document.getElementById('event-category').value,
            date: document.getElementById('event-date').value,
            description: document.getElementById('event-description').value,
            image,
            gallery
        };

        const events = this.dataStore.get('events') || [];
        const index = events.findIndex(ev => ev.id === event.id);

        if (index >= 0) {
            events[index] = event;
        } else {
            events.push(event);
        }

        this.dataStore.set('events', events);
        this.renderEventsTable();
        AdminUtils.hideModal('event-modal');
        AdminUtils.showToast(id ? 'Event updated' : 'Event added', 'success');
    }

    async deleteEvent(id) {
        const confirmed = await AdminUtils.confirmAction('Are you sure you want to delete this event?');
        if (!confirmed) return;

        const events = (this.dataStore.get('events') || []).filter(ev => ev.id !== id);
        this.dataStore.set('events', events);
        this.renderEventsTable();
        AdminUtils.showToast('Event deleted', 'success');
    }

    async saveGallery(e) {
        e.preventDefault();

        const id = document.getElementById('gallery-id').value;
        const imageInput = document.getElementById('gallery-image');

        let image = '';
        if (imageInput.files[0]) {
            image = await AdminUtils.readFileAsDataURL(imageInput.files[0]);
        } else if (id) {
            const existing = (this.dataStore.get('gallery') || []).find(g => g.id === id);
            image = existing?.image || '';
        }

        if (!image) {
            AdminUtils.showToast('Please select an image', 'error');
            return;
        }

        const item = {
            id: id || AdminUtils.generateId(),
            caption: document.getElementById('gallery-caption').value,
            image
        };

        const gallery = this.dataStore.get('gallery') || [];
        const index = gallery.findIndex(g => g.id === item.id);

        if (index >= 0) {
            gallery[index] = item;
        } else {
            gallery.push(item);
        }

        this.dataStore.set('gallery', gallery);
        this.renderGallery();
        AdminUtils.hideModal('gallery-modal');
        AdminUtils.showToast(id ? 'Gallery image updated' : 'Gallery image added', 'success');
    }

    async deleteGallery(id) {
        const confirmed = await AdminUtils.confirmAction('Are you sure you want to delete this gallery image?');
        if (!confirmed) return;

        const gallery = (this.dataStore.get('gallery') || []).filter(g => g.id !== id);
        this.dataStore.set('gallery', gallery);
        this.renderGallery();
        AdminUtils.showToast('Gallery image deleted', 'success');
    }
}

// ============================================================================
// Pilot Exam Manager
// ============================================================================
class PilotExamManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.previewData = null;
        this.init();
    }

    init() {
        this.initPilotExamYearSelector();
        this.bindEvents();
        this.renderResultsTable();
        this.updateCount();
    }

    initPilotExamYearSelector() {
        const selector = document.getElementById('pilot-exam-year-select');
        if (!selector) return;

        // Populate years 2026-2040
        const currentYear = new Date().getFullYear();
        const startYear = 2026;
        const endYear = 2040;

        selector.innerHTML = '';
        for (let year = startYear; year <= endYear; year++) {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            selector.appendChild(option);
        }

        // Load saved year
        const savedYear = localStorage.getItem('tdusa-pilot-exam-year') || currentYear.toString();
        selector.value = savedYear;
        this.currentPilotExamYear = savedYear;

        // Listen for changes
        selector.addEventListener('change', (e) => this.onPilotExamYearChange(e.target.value));
    }

    onPilotExamYearChange(year) {
        this.currentPilotExamYear = year;
        localStorage.setItem('tdusa-pilot-exam-year', year);
        this.renderResultsTable();
        this.updateCount();
        AdminUtils.showToast(`Pilot exam year changed to ${year}`, 'success');
    }

    bindEvents() {
        // Upload area
        const uploadArea = document.getElementById('upload-area');
        const fileInput = document.getElementById('excel-file');
        const browseBtn = document.getElementById('browse-files');
        const preview = document.getElementById('upload-preview');

        uploadArea?.addEventListener('click', (e) => {
            if (e.target === uploadArea || e.target.closest('.upload-area') === uploadArea) {
                fileInput?.click();
            }
        });

        browseBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            fileInput?.click();
        });

        fileInput?.addEventListener('change', (e) => this.handleFileSelect(e));

        // Drag and drop
        uploadArea?.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea?.addEventListener('dragleave', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
        });

        uploadArea?.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            const file = e.dataTransfer.files[0];
            if (file && (file.name.endsWith('.xlsx') || file.name.endsWith('.xls'))) {
                fileInput.files = e.dataTransfer.files;
                this.handleFileSelect({ target: fileInput });
            } else {
                AdminUtils.showToast('Please upload an Excel file (.xlsx or .xls)', 'error');
            }
        });

        // Preview actions
        document.getElementById('confirm-upload')?.addEventListener('click', () => this.confirmUpload());
        document.getElementById('cancel-upload')?.addEventListener('click', () => this.cancelUpload());

        // Select all checkbox
        document.getElementById('select-all-results')?.addEventListener('change', (e) => this.toggleSelectAll(e.target.checked));
        document.getElementById('select-all-results-header')?.addEventListener('change', (e) => this.toggleSelectAll(e.target.checked));

        // Delete selected button
        document.getElementById('delete-selected-results')?.addEventListener('click', () => this.deleteSelectedResults());
    }

    async handleFileSelect(e) {
        const file = e.target.files[0];
        if (!file) return;

        if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
            AdminUtils.showToast('Please select an Excel file (.xlsx or .xls)', 'error');
            return;
        }

        // Check if SheetJS (XLSX) is loaded
        if (typeof XLSX === 'undefined') {
            AdminUtils.showToast('Excel parser not loaded. Please refresh the page and try again.', 'error');
            console.error('XLSX library not loaded');
            return;
        }

        try {
            const arrayBuffer = await AdminUtils.readFileAsArrayBuffer(file);
            const workbook = XLSX.read(arrayBuffer, { type: 'array' });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

            if (jsonData.length < 2) {
                AdminUtils.showToast('Excel file must have at least a header row and one data row', 'error');
                return;
            }

            // Parse data - expect columns: Index Number, Mathematics, Physics, Chemistry, Z-Score, Rank, Exam Year (optional)
            const headers = jsonData[0].map(h => h?.toString().toLowerCase().trim());
            const requiredHeaders = ['index number', 'mathematics', 'physics', 'chemistry', 'z-score', 'rank'];

            // Map column indices
            const colMap = {};
            requiredHeaders.forEach(req => {
                const idx = headers.findIndex(h => h.includes(req.replace('-', ' ')) || h.includes(req));
                if (idx >= 0) colMap[req] = idx;
            });

            // Check for exam year column
            const yearIdx = headers.findIndex(h => h.includes('exam year') || h.includes('year') || h.includes('exam'));

            if (Object.keys(colMap).length < 6) {
                AdminUtils.showToast('Excel must contain columns: Index Number, Mathematics, Physics, Chemistry, Z-Score, Rank', 'error');
                return;
            }

            this.previewData = [];

            for (let i = 1; i < jsonData.length; i++) {
                const row = jsonData[i];
                if (!row[colMap['index number']]) continue;

                this.previewData.push({
                    indexNumber: row[colMap['index number']].toString().trim(),
                    maths: parseInt(row[colMap['mathematics']]) || 0,
                    physics: parseInt(row[colMap['physics']]) || 0,
                    chemistry: parseInt(row[colMap['chemistry']]) || 0,
                    zscore: parseFloat(row[colMap['z-score']]) || 0,
                    rank: parseInt(row[colMap['rank']]) || 0,
                    examYear: yearIdx >= 0 && row[yearIdx] ? row[yearIdx].toString().trim() : new Date().getFullYear().toString()
                });
            }

            this.showPreview();

        } catch (err) {
            console.error('Excel parse error:', err);
            AdminUtils.showToast('Failed to parse Excel file. Please check the format.', 'error');
        }
    }

    showPreview() {
        const preview = document.getElementById('upload-preview');
        const count = document.getElementById('preview-count');
        const tbody = document.getElementById('preview-tbody');

        count.textContent = this.previewData.length;
        tbody.innerHTML = this.previewData.map(row => `
            <tr>
                <td>${AdminUtils.sanitizeHTML(row.indexNumber)}</td>
                <td>${row.maths}</td>
                <td>${row.physics}</td>
                <td>${row.chemistry}</td>
                <td>${row.zscore.toFixed(3)}</td>
                <td>${row.rank}</td>
                <td>${AdminUtils.sanitizeHTML(row.examYear)}</td>
            </tr>
        `).join('');

        document.getElementById('upload-area').hidden = true;
        preview.hidden = false;
    }

    cancelUpload() {
        this.previewData = null;
        document.getElementById('excel-file').value = '';
        document.getElementById('upload-area').hidden = false;
        document.getElementById('upload-preview').hidden = true;
    }

    confirmUpload() {
        if (!this.previewData || this.previewData.length === 0) return;

        const results = this.dataStore.get('pilotExam') || {};
        let added = 0, updated = 0;

        // Use the selected pilot exam year
        const examYear = this.currentPilotExamYear || new Date().getFullYear().toString();

        this.previewData.forEach(row => {
            const key = row.indexNumber;
            if (results[key]) updated++;
            else added++;
            results[key] = {
                maths: row.maths,
                physics: row.physics,
                chemistry: row.chemistry,
                zscore: row.zscore,
                rank: row.rank,
                examYear: examYear
            };
        });

        this.dataStore.set('pilotExam', results);

        // Save exam year to localStorage for main website
        localStorage.setItem('tdusa-pilot-exam-year', examYear);

        this.renderResultsTable();
        this.updateCount();
        this.cancelUpload();

        AdminUtils.showToast(`${added} new records added, ${updated} records updated`, 'success');
    }

    renderResultsTable() {
        const results = this.dataStore.get('pilotExam') || {};
        const tbody = document.getElementById('results-tbody');
        const entries = Object.entries(results).sort((a, b) => a[1].rank - b[1].rank);

        if (entries.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" style="text-align: center; padding: 3rem; color: var(--color-text-muted);">No exam results</td>
                </tr>
            `;
            this.updateSelectAllState();
            return;
        }

        tbody.innerHTML = entries.map(([indexNumber, data]) => `
            <tr data-index="${AdminUtils.sanitizeHTML(indexNumber)}">
                <td><input type="checkbox" class="result-checkbox" value="${AdminUtils.sanitizeHTML(indexNumber)}" aria-label="Select ${AdminUtils.sanitizeHTML(indexNumber)}"></td>
                <td>${AdminUtils.sanitizeHTML(indexNumber)}</td>
                <td>${data.maths}</td>
                <td>${data.physics}</td>
                <td>${data.chemistry}</td>
                <td>${data.zscore.toFixed(3)}</td>
                <td>${data.rank}</td>
                <td>${AdminUtils.sanitizeHTML(data.examYear || '2025')}</td>
                <td>
                    <div class="table-actions">
                        <button class="btn-icon delete" data-delete="${AdminUtils.sanitizeHTML(indexNumber)}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
                    </div>
                </td>
            </tr>
        `).join('');

        // Bind delete buttons
        tbody.querySelectorAll('[data-delete]').forEach(btn => {
            btn.addEventListener('click', () => this.deleteResult(btn.dataset.delete));
        });

        // Bind checkboxes
        tbody.querySelectorAll('.result-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', () => this.updateSelectAllState());
        });

        this.updateSelectAllState();
    }

    toggleSelectAll(checked) {
        const checkboxes = document.querySelectorAll('.result-checkbox');
        checkboxes.forEach(cb => cb.checked = checked);
        this.updateSelectAllState();
    }

    updateSelectAllState() {
        const checkboxes = document.querySelectorAll('.result-checkbox');
        const checkedCount = document.querySelectorAll('.result-checkbox:checked').length;
        const selectAllCheckbox = document.getElementById('select-all-results');
        const selectAllHeader = document.getElementById('select-all-results-header');
        const deleteSelectedBtn = document.getElementById('delete-selected-results');

        if (selectAllCheckbox) selectAllCheckbox.checked = checkedCount > 0 && checkedCount === checkboxes.length;
        if (selectAllHeader) selectAllHeader.checked = checkedCount > 0 && checkedCount === checkboxes.length;
        if (deleteSelectedBtn) deleteSelectedBtn.disabled = checkedCount === 0;
    }

    async deleteSelectedResults() {
        const checkedCheckboxes = document.querySelectorAll('.result-checkbox:checked');
        if (checkedCheckboxes.length === 0) return;

        const confirmed = await AdminUtils.confirmAction(`Delete ${checkedCheckboxes.length} selected result(s)?`);
        if (!confirmed) return;

        const results = this.dataStore.get('pilotExam') || {};
        let deleted = 0;

        checkedCheckboxes.forEach(cb => {
            const indexNumber = cb.value;
            if (results[indexNumber]) {
                delete results[indexNumber];
                deleted++;
            }
        });

        this.dataStore.set('pilotExam', results);
        this.renderResultsTable();
        this.updateCount();
        AdminUtils.showToast(`${deleted} result(s) deleted`, 'success');
    }

    updateCount() {
        const results = this.dataStore.get('pilotExam') || {};
        document.getElementById('results-count').textContent = Object.keys(results).length;
        document.getElementById('stat-results').textContent = Object.keys(results).length;
    }

    async deleteResult(indexNumber) {
        const confirmed = await AdminUtils.confirmAction(`Delete result for index number ${indexNumber}?`);
        if (!confirmed) return;

        const results = this.dataStore.get('pilotExam') || {};
        delete results[indexNumber];
        this.dataStore.set('pilotExam', results);
        this.renderResultsTable();
        this.updateCount();
        AdminUtils.showToast('Result deleted', 'success');
    }
}

// ============================================================================
// Settings Manager
// ============================================================================
class SettingsManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        // Credentials form
        document.getElementById('credentials-form')?.addEventListener('submit', (e) => this.updateCredentials(e));

        // Data actions
        document.getElementById('export-data')?.addEventListener('click', () => this.exportData());
        document.getElementById('import-data')?.addEventListener('click', () => this.importData());
        document.getElementById('clear-cache')?.addEventListener('click', () => this.clearCache());
    }

    updateCredentials(e) {
        e.preventDefault();

        const currentPass = document.getElementById('current-password').value;
        const newUser = document.getElementById('new-username').value.trim();
        const newPass = document.getElementById('new-password').value;
        const confirmPass = document.getElementById('confirm-password').value;

        if (currentPass !== ADMIN_CONFIG.credentials.password) {
            AdminUtils.showToast('Current password is incorrect', 'error');
            return;
        }

        if (newPass && newPass !== confirmPass) {
            AdminUtils.showToast('New passwords do not match', 'error');
            return;
        }

        // In a real app, you'd update the credentials securely
        // For this demo, we'll just show success
        AdminUtils.showToast('Credentials updated (demo mode - not persisted)', 'success');
        e.target.reset();
    }

    exportData() {
        const data = {
            content: this.dataStore.get('content'),
            committee: this.dataStore.get('committee'),
            events: this.dataStore.get('events'),
            gallery: this.dataStore.get('gallery'),
            pilotExam: this.dataStore.get('pilotExam'),
            exportedAt: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `tdusa-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);

        AdminUtils.showToast('Data exported successfully', 'success');
    }

    importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            try {
                const text = await file.text();
                const data = JSON.parse(text);

                const confirmed = await AdminUtils.confirmAction('This will replace all current data. Are you sure?');
                if (!confirmed) return;

                if (data.content) this.dataStore.set('content', data.content);
                if (data.committee) this.dataStore.set('committee', data.committee);
                if (data.events) this.dataStore.set('events', data.events);
                if (data.gallery) this.dataStore.set('gallery', data.gallery);
                if (data.pilotExam) this.dataStore.set('pilotExam', data.pilotExam);

                AdminUtils.showToast('Data imported successfully', 'success');
                location.reload();
            } catch (err) {
                AdminUtils.showToast('Failed to import data: invalid file', 'error');
            }
        };
        input.click();
    }

    clearCache() {
        // Clear pilot exam cache
        localStorage.removeItem(ADMIN_CONFIG.storage.pilotExamCache);
        AdminUtils.showToast('Cache cleared', 'success');
    }
}

// ============================================================================
// Visibility Controls Manager
// ============================================================================
class VisibilityControlsManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.init();
    }

    init() {
        try {
            this.updateCommitteeYearDisplay();
            this.renderAll();
            // Subscribe to data changes to re-render visibility controls
            this.dataStore.subscribe('committee', () => this.renderCommitteeVisibility());
            this.dataStore.subscribe('monitoringCommittee', () => this.renderMonitoringCommitteeVisibility());
            this.dataStore.subscribe('events', () => this.renderEventsVisibility());
            this.dataStore.subscribe('gallery', () => this.renderGalleryVisibility());
            this.dataStore.subscribe('pilotExam', () => this.renderPilotExamVisibility());

            // Listen for committee year changes
            window.addEventListener('storage', (e) => {
                if (e.key === 'tdusa-committee-year') {
                    this.updateCommitteeYearDisplay();
                    this.renderCommitteeVisibility();
                }
            });
        } catch (e) {
            console.error('VisibilityControlsManager.init error:', e);
        }
    }

    updateCommitteeYearDisplay() {
        const year = localStorage.getItem('tdusa-committee-year') || '2026';
        const yearDisplays = document.querySelectorAll('[data-committee-year-visibility]');
        yearDisplays.forEach(el => {
            el.textContent = year;
        });
    }

    renderAll() {
        try { this.renderSectionVisibility(); } catch (e) { console.error('renderSectionVisibility error:', e); }
        try { this.renderCommitteeVisibility(); } catch (e) { console.error('renderCommitteeVisibility error:', e); }
        try { this.renderMonitoringCommitteeVisibility(); } catch (e) { console.error('renderMonitoringCommitteeVisibility error:', e); }
        try { this.renderEventsVisibility(); } catch (e) { console.error('renderEventsVisibility error:', e); }
        try { this.renderGalleryVisibility(); } catch (e) { console.error('renderGalleryVisibility error:', e); }
        try { this.renderPilotExamVisibility(); } catch (e) { console.error('renderPilotExamVisibility error:', e); }
    }

    renderSectionVisibility() {
        const container = document.getElementById('section-visibility-list');
        if (!container) {
            console.warn('section-visibility-list container not found');
            return;
        }

        const sections = [
            { key: 'hero', label: 'Hero Section', defaultVisible: true },
            { key: 'about', label: 'About TDUSA', defaultVisible: true },
            { key: 'advantages', label: 'Why Join TDUSA', defaultVisible: true },
            { key: 'committee', label: 'Committee Members', defaultVisible: true },
            { key: 'monitoring-committee', label: 'Monitoring Committee', defaultVisible: true },
            { key: 'events', label: 'Events & Gallery', defaultVisible: true },
            { key: 'pilot-exam', label: 'Pilot Exam Results', defaultVisible: true },
            { key: 'contact', label: 'Contact Section', defaultVisible: true }
        ];

        const visibility = this.getVisibility('sections', {});

        container.innerHTML = sections.map(section => {
            const isVisible = visibility[section.key] !== false;
            return `
                <div class="visibility-item">
                    <div class="visibility-info">
                        <span class="visibility-label">${AdminUtils.sanitizeHTML(section.label)}</span>
                        <span class="visibility-badge ${isVisible ? 'visible' : 'hidden'}">${isVisible ? 'Visible' : 'Hidden'}</span>
                    </div>
                    <label class="toggle-switch" title="Toggle ${AdminUtils.sanitizeHTML(section.label)} visibility">
                        <input type="checkbox" class="section-visibility-toggle" data-section="${section.key}" ${isVisible ? 'checked' : ''} aria-label="Show ${AdminUtils.sanitizeHTML(section.label)} on website">
                        <span class="toggle-slider"></span>
                    </label>
                </div>
            `;
        }).join('');

        container.querySelectorAll('.section-visibility-toggle').forEach(toggle => {
            toggle.addEventListener('change', (e) => this.toggleSectionVisibility(e.target));
        });
    }

    renderCommitteeVisibility() {
        const container = document.getElementById('committee-visibility-list');
        if (!container) {
            console.warn('committee-visibility-list container not found');
            return;
        }

        const committee = this.dataStore.get('committee') || [];
        const currentYear = localStorage.getItem('tdusa-committee-year') || '2026';
        const filtered = committee.filter(m => m.year === currentYear);
        const visibility = this.getVisibility('committee', {});

        if (filtered.length === 0) {
            container.innerHTML = '<p class="empty-state">No committee members for current year</p>';
            return;
        }

        container.innerHTML = filtered.map(member => {
            const isVisible = visibility[member.id] !== false;
            return `
                <div class="visibility-item">
                    <div class="visibility-info">
                        <span class="visibility-label">${AdminUtils.sanitizeHTML(member.name)}</span>
                        <span class="visibility-position">${AdminUtils.sanitizeHTML(member.position)}</span>
                        <span class="visibility-badge ${isVisible ? 'visible' : 'hidden'}">${isVisible ? 'Visible' : 'Hidden'}</span>
                    </div>
                    <label class="toggle-switch" title="Toggle visibility">
                        <input type="checkbox" class="item-visibility-toggle" data-type="committee" data-id="${member.id}" ${isVisible ? 'checked' : ''} aria-label="Show ${AdminUtils.sanitizeHTML(member.name)} on website">
                        <span class="toggle-slider"></span>
                    </label>
                </div>
            `;
        }).join('');

        container.querySelectorAll('.item-visibility-toggle[data-type="committee"]').forEach(toggle => {
            toggle.addEventListener('change', (e) => this.toggleItemVisibility(e.target, 'committee'));
        });
    }

    renderMonitoringCommitteeVisibility() {
        const container = document.getElementById('monitoring-committee-visibility-list');
        if (!container) {
            console.warn('monitoring-committee-visibility-list container not found');
            return;
        }

        const monitoringCommittee = this.dataStore.get('monitoringCommittee') || [];
        const visibility = this.getVisibility('monitoringCommittee', {});

        if (monitoringCommittee.length === 0) {
            container.innerHTML = '<p class="empty-state">No monitoring committee members</p>';
            return;
        }

        container.innerHTML = monitoringCommittee.map(member => {
            const isVisible = visibility[member.id] !== false;
            return `
                <div class="visibility-item">
                    <div class="visibility-info">
                        <span class="visibility-label">${AdminUtils.sanitizeHTML(member.name)}</span>
                        <span class="visibility-position">${AdminUtils.sanitizeHTML(member.position)}</span>
                        <span class="visibility-badge ${isVisible ? 'visible' : 'hidden'}">${isVisible ? 'Visible' : 'Hidden'}</span>
                    </div>
                    <label class="toggle-switch" title="Toggle visibility">
                        <input type="checkbox" class="item-visibility-toggle" data-type="monitoringCommittee" data-id="${member.id}" ${isVisible ? 'checked' : ''} aria-label="Show ${AdminUtils.sanitizeHTML(member.name)} on website">
                        <span class="toggle-slider"></span>
                    </label>
                </div>
            `;
        }).join('');

        container.querySelectorAll('.item-visibility-toggle[data-type="monitoringCommittee"]').forEach(toggle => {
            toggle.addEventListener('change', (e) => this.toggleItemVisibility(e.target, 'monitoringCommittee'));
        });
    }

    renderEventsVisibility() {
        const container = document.getElementById('events-visibility-list');
        if (!container) {
            console.warn('events-visibility-list container not found');
            return;
        }

        const events = this.dataStore.get('events') || [];
        const visibility = this.getVisibility('events', {});

        if (events.length === 0) {
            container.innerHTML = '<p class="empty-state">No events</p>';
            return;
        }

        container.innerHTML = events.map(event => {
            const isVisible = visibility[event.id] !== false;
            return `
                <div class="visibility-item">
                    <div class="visibility-info">
                        <span class="visibility-label">${AdminUtils.sanitizeHTML(event.title)}</span>
                        <span class="visibility-position">${AdminUtils.sanitizeHTML(event.category)} • ${AdminUtils.sanitizeHTML(event.date)}</span>
                        <span class="visibility-badge ${isVisible ? 'visible' : 'hidden'}">${isVisible ? 'Visible' : 'Hidden'}</span>
                    </div>
                    <label class="toggle-switch" title="Toggle visibility">
                        <input type="checkbox" class="item-visibility-toggle" data-type="events" data-id="${event.id}" ${isVisible ? 'checked' : ''} aria-label="Show ${AdminUtils.sanitizeHTML(event.title)} on website">
                        <span class="toggle-slider"></span>
                    </label>
                </div>
            `;
        }).join('');

        container.querySelectorAll('.item-visibility-toggle[data-type="events"]').forEach(toggle => {
            toggle.addEventListener('change', (e) => this.toggleItemVisibility(e.target, 'events'));
        });
    }

    renderGalleryVisibility() {
        const container = document.getElementById('gallery-visibility-list');
        if (!container) {
            console.warn('gallery-visibility-list container not found');
            return;
        }

        const gallery = this.dataStore.get('gallery') || [];
        const visibility = this.getVisibility('gallery', {});

        if (gallery.length === 0) {
            container.innerHTML = '<p class="empty-state">No gallery images</p>';
            return;
        }

        container.innerHTML = gallery.map(item => {
            const isVisible = visibility[item.id] !== false;
            return `
                <div class="visibility-item">
                    <div class="visibility-info">
                        <span class="visibility-label">${AdminUtils.sanitizeHTML(item.title || 'Gallery Image')}</span>
                        <span class="visibility-position">${AdminUtils.sanitizeHTML(item.category || 'Uncategorized')}</span>
                        <span class="visibility-badge ${isVisible ? 'visible' : 'hidden'}">${isVisible ? 'Visible' : 'Hidden'}</span>
                    </div>
                    <label class="toggle-switch" title="Toggle visibility">
                        <input type="checkbox" class="item-visibility-toggle" data-type="gallery" data-id="${item.id}" ${isVisible ? 'checked' : ''} aria-label="Show gallery item on website">
                        <span class="toggle-slider"></span>
                    </label>
                </div>
            `;
        }).join('');

        container.querySelectorAll('.item-visibility-toggle[data-type="gallery"]').forEach(toggle => {
            toggle.addEventListener('change', (e) => this.toggleItemVisibility(e.target, 'gallery'));
        });
    }

    renderPilotExamVisibility() {
        const container = document.getElementById('pilot-exam-visibility-list');
        if (!container) {
            console.warn('pilot-exam-visibility-list container not found');
            return;
        }

        const visibility = this.getVisibility('pilotExam', {});
        const isVisible = visibility.section !== false;

        container.innerHTML = `
            <div class="visibility-item">
                <div class="visibility-info">
                    <span class="visibility-label">Pilot Exam Results Section</span>
                    <span class="visibility-position">Show/hide entire pilot exam results section</span>
                    <span class="visibility-badge ${isVisible ? 'visible' : 'hidden'}">${isVisible ? 'Visible' : 'Hidden'}</span>
                </div>
                <label class="toggle-switch" title="Toggle pilot exam results section visibility">
                    <input type="checkbox" class="section-visibility-toggle" data-section="pilotExamSection" ${isVisible ? 'checked' : ''} aria-label="Show pilot exam results section on website">
                    <span class="toggle-slider"></span>
                </label>
            </div>
        `;

        container.querySelectorAll('.section-visibility-toggle[data-section="pilotExamSection"]').forEach(toggle => {
            toggle.addEventListener('change', (e) => this.togglePilotExamSectionVisibility(e.target));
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

    setVisibility(key, value) {
        localStorage.setItem(`tdusa-visibility-${key}`, JSON.stringify(value));
    }

    toggleSectionVisibility(toggle) {
        const section = toggle.dataset.section;
        const visibility = this.getVisibility('sections', {});
        visibility[section] = toggle.checked;
        this.setVisibility('sections', visibility);

        const badge = toggle.closest('.visibility-item').querySelector('.visibility-badge');
        badge.textContent = toggle.checked ? 'Visible' : 'Hidden';
        badge.className = `visibility-badge ${toggle.checked ? 'visible' : 'hidden'}`;

        AdminUtils.showToast(`${section} section ${toggle.checked ? 'shown' : 'hidden'}`, 'success');
    }

    togglePilotExamSectionVisibility(toggle) {
        const visibility = this.getVisibility('pilotExam', {});
        visibility.section = toggle.checked;
        this.setVisibility('pilotExam', visibility);

        const badge = toggle.closest('.visibility-item').querySelector('.visibility-badge');
        badge.textContent = toggle.checked ? 'Visible' : 'Hidden';
        badge.className = `visibility-badge ${toggle.checked ? 'visible' : 'hidden'}`;

        AdminUtils.showToast(`Pilot Exam Results section ${toggle.checked ? 'shown' : 'hidden'}`, 'success');
    }

    toggleItemVisibility(toggle, type) {
        const id = toggle.dataset.id;
        const visibility = this.getVisibility(type, {});
        visibility[id] = toggle.checked;
        this.setVisibility(type, visibility);

        const badge = toggle.closest('.visibility-item').querySelector('.visibility-badge');
        badge.textContent = toggle.checked ? 'Visible' : 'Hidden';
        badge.className = `visibility-badge ${toggle.checked ? 'visible' : 'hidden'}`;

        AdminUtils.showToast(`Visibility updated`, 'success');
    }
}

// ============================================================================
// Dashboard Stats
// ============================================================================
class DashboardStats {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.init();
    }

    init() {
        this.dataStore.subscribe('committee', () => this.updateStats());
        this.dataStore.subscribe('monitoringCommittee', () => this.updateStats());
        this.dataStore.subscribe('events', () => this.updateStats());
        this.dataStore.subscribe('gallery', () => this.updateStats());
        this.dataStore.subscribe('pilotExam', () => this.updateStats());
        this.updateStats();
    }

    updateStats() {
        const committee = this.dataStore.get('committee') || [];
        const monitoringCommittee = this.dataStore.get('monitoringCommittee') || [];
        const events = this.dataStore.get('events') || [];
        const gallery = this.dataStore.get('gallery') || [];
        const pilotExam = this.dataStore.get('pilotExam') || {};

        document.getElementById('stat-committee').textContent = committee.length;
        document.getElementById('stat-monitoring-committee').textContent = monitoringCommittee.length;
        document.getElementById('stat-events').textContent = events.length;
        document.getElementById('stat-gallery').textContent = gallery.length;
        document.getElementById('stat-results').textContent = Object.keys(pilotExam).length;
    }
}

// ============================================================================
// Activity Feed
// ============================================================================
class ActivityFeed {
    constructor() {
        this.init();
    }

    init() {
        this.render();
        // Listen for storage changes
        window.addEventListener('storage', () => this.render());
    }

    render() {
        const container = document.getElementById('activity-list');
        const activities = JSON.parse(localStorage.getItem(ADMIN_CONFIG.storage.activity) || '[]');

        if (activities.length === 0) {
            container.innerHTML = `
                <div class="activity-item">
                    <div class="activity-content">
                        <p>No recent activity</p>
                    </div>
                </div>
            `;
            return;
        }

        container.innerHTML = activities.slice(0, 10).map(activity => {
            const time = new Date(activity.time);
            const now = new Date();
            const diff = Math.floor((now - time) / 1000 / 60);
            let timeStr = '';
            if (diff < 1) timeStr = 'Just now';
            else if (diff < 60) timeStr = `${diff} min ago`;
            else if (diff < 1440) timeStr = `${Math.floor(diff / 60)} hr ago`;
            else timeStr = `${Math.floor(diff / 1440)} days ago`;

            return `
                <div class="activity-item">
                    <div class="activity-icon primary"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg></div>
                    <div class="activity-content">
                        <p>${AdminUtils.sanitizeHTML(activity.action)}</p>
                        <span class="activity-time">${timeStr}</span>
                    </div>
                </div>
            `;
        }).join('');
    }
}

// ============================================================================
// Main Admin App
// ============================================================================
class AdminApp {
    constructor() {
        this.dataStore = new DataStore();
        this.modules = {};
        this.init();
    }

    async init() {
        await this.dataStore.init();

        // Initialize modules
        this.modules.auth = new AuthManager(this.dataStore);
        this.modules.theme = new ThemeManager();
        this.modules.sidebar = new SidebarManager();
        this.modules.content = new ContentManager(this.dataStore);
        this.modules.committee = new CommitteeManager(this.dataStore);
        this.modules.monitoringCommittee = new MonitoringCommitteeManager(this.dataStore);
        this.modules.events = new EventsManager(this.dataStore);
        this.modules.pilotExam = new PilotExamManager(this.dataStore);
        this.modules.settings = new SettingsManager(this.dataStore);
        this.modules.visibility = new VisibilityControlsManager(this.dataStore);
        this.modules.dashboard = new DashboardStats(this.dataStore);
        this.modules.activity = new ActivityFeed();

        // Initialize VisibilityControlsManager (calls renderAll)
        this.modules.visibility.init();

        console.log('✅ TDUSA Admin Panel initialized');
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new AdminApp());
} else {
    new AdminApp();
}

// Export for debugging
window.TDUSAAdmin = {
    dataStore: null,
    modules: {}
};