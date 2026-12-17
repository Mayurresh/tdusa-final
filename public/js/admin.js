/**
 * TDUSA - Admin Panel JavaScript
 * Complete admin functionality with Credentials Authentication
 */

// ============================================================================
// Configuration & Constants
// ============================================================================
const ADMIN_CONFIG = {
    storage: {
        auth: 'tdusa-admin-auth',
        theme: 'tdusa-theme',
        content: 'tdusa-content',
        committee: 'tdusa-committee',
        committeeYear: 'tdusa-committee-year',
        monitoringCommittee: 'tdusa-monitoringCommittee',
        patrons: 'tdusa-patrons',
        auditor: 'tdusa-auditor',
        vizhuthuhal: 'tdusa-vizhuthuhal',
        eventSlide: 'tdusa-event-slide',
        pastPapers: 'tdusa-past-papers',
        events: 'tdusa-events',
        gallery: 'tdusa-gallery',
        pilotExam: 'tdusa-pilot-exam',
        pilotExamYear: 'tdusa-pilot-exam-year',
        activity: 'tdusa-activity'
    },
    // Keys whose values are plain strings (years) rather than JSON documents
    yearKeys: ['committeeYear', 'pilotExamYear'],
    // Static JSON fallbacks (used when a key has not been saved to the server yet)
    staticUrls: {
        content: '/data/content.json',
        committee: '/data/committee.json',
        monitoringCommittee: '/data/monitoring-committee.json',
        events: '/data/events.json',
        gallery: '/data/gallery.json',
        pilotExam: '/data/pilot-exam-results.json',
        pastPapers: '/data/past-papers.json',
        patrons: '/data/patrons.json',
        auditor: '/data/auditor.json',
        vizhuthuhal: '/data/vizhuthuhal.json',
        eventSlide: '/data/event-slide.json'
    },
    defaultYear: '2025',
    // Selectors for credentials-based login
    selectors: {
        loginScreen: '#login-screen',
        adminApp: '#admin-app',
        loginForm: '#login-form',
        loginEmail: '#login-email',
        loginPassword: '#login-password',
        loginBtn: '#login-btn',
        loginError: '#login-error',
        togglePassword: '#toggle-password',
        rememberMe: '#remember-me',
        sidebar: '.admin-sidebar',
        sidebarToggle: '#sidebar-toggle',
        sidebarBackdrop: '#sidebar-backdrop',
        navItems: '.nav-item',
        sections: '.admin-section',
        logoutBtn: '#logout-btn',
        themeToggle: '#theme-toggle',
        toastContainer: '#toast-container',
        userName: '#user-name',
        userAvatar: '#user-avatar'
    },
    defaultData: {
        content: {
            hero: {
                badge: 'Non-Profit Organization · Est. 1995 · Trincomalee District',
                title: 'Trincomalee District<br>University Students\'<br>Association',
                subtitle: 'Empowering youth from Trincomalee through education, leadership development, community engagement, and pilot exam preparation. Building bridges between university students and opportunities.',
                btnPrimary: 'Check Pilot Exam Results',
                btnSecondary: 'Why Join TDUSA',
                stats: [
                    { label: 'Active Members', value: '800+' },
                    { label: 'Annual Events', value: '25+' },
                    { label: 'Universities', value: '15+' },
                    { label: 'Years of Service', value: '30+' }
                ]
            },
            about: {
                title: 'Empowering Trincomalee\'s University Students',
                description: 'TDUSA is a non-profit organization dedicated to uniting and empowering university students from Trincomalee District, Sri Lanka. Since our establishment, we have been bridging gaps and creating opportunities for students across the district.',
                mission: 'To create a vibrant community where every university student from Trincomalee District can access quality education resources, leadership opportunities, and a supportive network that extends beyond graduation.',
                activities: [
                    'Pilot Exam Support: Conduct pilot exams and publish results for A/L students',
                    'O/L Seminar Series: Weekend seminars for rural schools before the O/L examination',
                    'Vizhithiru: Teaching sessions for Grade 10 and 11 students in rural schools',
                    'Community Service: Blood donation camps, environmental drives, and social services',
                    'Cultural Events: Pongal Vizha, Kurunahai Ula, and annual get-togethers',
                    'Vizhuthugal: Financial support for students facing hardship'
                ],
                values: [
                    { icon: 'heart', title: 'Compassion', description: 'We care deeply about every student\'s journey and well-being' },
                    { icon: 'award', title: 'Excellence', description: 'Striving for the highest standards in everything we do' },
                    { icon: 'users', title: 'Community', description: 'Building lasting connections that span generations' },
                    { icon: 'zap', title: 'Innovation', description: 'Embracing new ideas to solve old challenges' }
                ]
            },
            contact: {
                address: 'Town Hall Premises\nDockyard Road\nTrincomalee\nSri Lanka',
                phones: ['+94 76 007 5370'],
                emails: ['tdusa.sl@gmail.com'],
                mapUrl: 'https://www.google.com/maps?q=Town+Hall+Premises,+Dockyard+Road,+Trincomalee,+Sri+Lanka&output=embed'
            },
            pilotExam: { year: '2025' }
        },
        committee: [
            { id: 'president-2025', positionId: 'president', name: 'S.Vishagan', position: 'President', title: 'President', photo: '/assets/images/committee/vishagan.png', year: '2025' },
            { id: 'secretary-2025', positionId: 'secretary', name: 'S.Braveena', position: 'Secretary', title: 'Secretary', photo: '/assets/images/committee/braveen.png', year: '2025' },
            { id: 'treasurer-2025', positionId: 'treasurer', name: 'N.Santhosh', position: 'Treasurer', title: 'Treasurer', photo: '/assets/images/committee/santhosh.png', year: '2025' },
            { id: 'vice-president-2025', positionId: 'vice-president', name: 'U.Sangeetha', position: 'Vice President', title: 'Vice President', photo: '/assets/images/committee/sangeetha.png', year: '2025' },
            { id: 'joint-secretary-2025', positionId: 'joint-secretary', name: 'Y.Divejikan', position: 'Joint Secretary', title: 'Joint Secretary', photo: '/assets/images/committee/divejikan.png', year: '2025' },
            { id: 'editor-2025', positionId: 'editor', name: 'K.Sriyathurshan', position: 'Editor', title: 'Editor', photo: '/assets/images/committee/sriyathurshan.png', year: '2025' },
            { id: 'editor-2-2025', positionId: 'editor-2', name: 'K.Sathursan', position: 'Editor', title: 'Editor', photo: '/assets/images/committee/sathurshan.png', year: '2025' },
            { id: 'member-2025', positionId: 'member', name: 'P.Dusheepan', position: 'Member', title: 'Member', photo: '/assets/images/committee/dusheepan.png', year: '2025' },
            { id: 'member-2-2025', positionId: 'member-2', name: 'S.Harini', position: 'Member', title: 'Member', photo: '/assets/images/committee/harini.png', year: '2025' },
            { id: 'member-3-2025', positionId: 'member-3', name: 'P.Lenin', position: 'Member', title: 'Member', photo: '/assets/images/committee/lenin.png', year: '2025' },
            { id: 'member-4-2025', positionId: 'member-4', name: 'G.Gohethan', position: 'Member', title: 'Member', photo: '/assets/images/committee/gohethan.png', year: '2025' },
            { id: 'mutur-east-2025', positionId: 'mutur-east', name: 'S.Umsuthan', position: 'Mutur East', title: 'Mutur East', photo: '/assets/images/committee/umasuthan.png', year: '2025' },
            { id: 'mutur-west-2025', positionId: 'mutur-west', name: 'S.Vaikunthan', position: 'Mutur West', title: 'Mutur West', photo: '/assets/images/committee/vaikunthan.png', year: '2025' }
        ],
        monitoringCommittee: [
            { id: 'mc-1-2025', positionId: 'mc-1', position: 'Monitoring Committee Member 1', title: 'Monitoring Committee Member 1', category: 'monitoring', type: 'monitoring', name: 'Dr.A.Saravanabavan', photo: '/assets/images/patron/mon1.jpg', year: '2025', visible: true },
            { id: 'mc-2-2025', positionId: 'mc-2', position: 'Monitoring Committee Member 2', title: 'Monitoring Committee Member 2', category: 'monitoring', type: 'monitoring', name: 'Mr.Sivarooban', photo: '/assets/images/patron/mon2.jpg', year: '2025', visible: true },
            { id: 'mc-3-2025', positionId: 'mc-3', position: 'Monitoring Committee Member 3', title: 'Monitoring Committee Member 3', category: 'monitoring', type: 'monitoring', name: 'Mr.C.Thuvaragan', photo: '/assets/images/committee/placeholder.svg', year: '2025', visible: true },
            { id: 'mc-4-2025', positionId: 'mc-4', position: 'Monitoring Committee Member 4', title: 'Monitoring Committee Member 4', category: 'monitoring', type: 'monitoring', name: 'Dr.Ganesh Vasantharaja', photo: '/assets/images/patron/mon4.jpg', year: '2025', visible: true },
            { id: 'mc-5-2025', positionId: 'mc-5', position: 'Monitoring Committee Member 5', title: 'Monitoring Committee Member 5', category: 'monitoring', type: 'monitoring', name: 'Mr.Nesatharshan', photo: '/assets/images/patron/mon5.jpg', year: '2025', visible: true },
            { id: 'mc-6-2025', positionId: 'mc-6', position: 'Monitoring Committee Member 6', title: 'Monitoring Committee Member 6', category: 'monitoring', type: 'monitoring', name: 'Mr.Araniyan Sivanesarajah', photo: '/assets/images/patron/mon6.jpg', year: '2025', visible: true },
            { id: 'mc-7-2025', positionId: 'mc-7', position: 'Monitoring Committee Member 7', title: 'Monitoring Committee Member 7', category: 'monitoring', type: 'monitoring', name: 'Mrs.Saranya Sutharsan', photo: '/assets/images/patron/mon7.jpg', year: '2025', visible: true },
            { id: 'mc-8-2025', positionId: 'mc-8', position: 'Monitoring Committee Member 8', title: 'Monitoring Committee Member 8', category: 'monitoring', type: 'monitoring', name: 'Mr.Bharathinathan', photo: '/assets/images/committee/placeholder.svg', year: '2025', visible: true },
            { id: 'mc-9-2025', positionId: 'mc-9', position: 'Monitoring Committee Member 9', title: 'Monitoring Committee Member 9', category: 'monitoring', type: 'monitoring', name: 'Mr.Sritharan', photo: '/assets/images/committee/placeholder.svg', year: '2025', visible: true }
        ],
        events: [],
        gallery: [],
        pilotExam: {},
        patrons: [
            { id: 'p1', name: 'Mr.M.Rajaretnam', position: 'Patron', photo: '/assets/images/patron/patron1.jpg' },
            { id: 'p2', name: 'Dr.R.Ratnaranjith', position: 'Patron', photo: '/assets/images/patron/patron2.jpg' }
        ],
        auditor: {
            id: 'aud-1',
            name: 'Mr.Pratheepan',
            position: 'Auditor',
            photo: '/assets/images/patron/auditor.jpg'
        },
        vizhuthuhal: {
            title: 'THIGAZHOZHI',
            subtitle: 'TDUSA\'s Annual Magazine - A collection of memories, achievements, and student voices',
            coverImage: '/assets/images/magazine-cover.svg',
            downloadUrl: 'https://drive.google.com/drive/folders/1M9Naha--CE4kdcpD_5UbjW8R2kJRGe3W?usp=sharing',
            downloadText: 'GET YOUR E-BOOK HERE'
        },
        eventSlide: {
            title: 'Upcoming Event',
            description: 'Stay tuned for our next major event. We\'re planning something exciting for the TDUSA community!',
            image: '/assets/images/events/pilot-exam-2025.jpg',
            ctaText: 'View All Events',
            ctaLink: '#events'
        },
        pastPapers: {
            'maths-bio': [
                { id: 'maths-bio-1', title: 'Maths & Bio Past Papers', year: 'All years', url: 'https://drive.google.com/drive/folders/1ne2TmxnNiB7fgSJ_o0kJO3ED_MBiVl1w?usp=drive_link', subject: 'Biology & Mathematics', driveFolder: true }
            ],
            commerce: [
                { id: 'commerce-1', title: 'Commerce Past Papers', year: 'All years', url: 'https://drive.google.com/drive/folders/1N5CwKS5Up-oHfCwzNxlBr_GBHkIN_2f-?usp=sharing', subject: 'Commerce', driveFolder: true }
            ],
            arts: [
                { id: 'arts-1', title: 'Arts Past Papers', year: 'All years', url: 'https://drive.google.com/drive/folders/1o2X5kIcM_1Xe8bo9s5lD75x7pn_iqH4B?usp=share_link', subject: 'Arts', driveFolder: true }
            ],
            technology: [
                { id: 'tech-1', title: 'Technology Past Papers', year: 'All years', url: 'https://drive.google.com/drive/folders/1XJvGB0H_vkoGpLz9yN8aZG0JXTunqVbY?usp=share_link', subject: 'Technology', driveFolder: true }
            ]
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
    },

    // Get initials from name for avatar
    getInitials(name) {
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }
};
// ============================================================================
// Data Store (Cloudflare KV via /api/content, with static JSON fallbacks)
// ============================================================================
class DataStore {
    constructor() {
        this.data = {};
        this.listeners = new Map();
        this.kvEnabled = false;
        this.serverReachable = false;
        this._unauthorizedNotified = false;
    }

    /**
     * Clean up committee data older than 2 years from current year
     * @param {Array} committeeData - Array of committee members
     * @returns {Array} - Filtered committee data
     */
    cleanupOldCommitteeData(committeeData) {
        if (!Array.isArray(committeeData)) return committeeData;

        const currentYear = parseInt(localStorage.getItem(ADMIN_CONFIG.storage.committeeYear) || ADMIN_CONFIG.defaultYear, 10);
        const cutoffYear = currentYear - 2; // Keep current year and 2 previous years

        return committeeData.filter(member => {
            const memberYear = parseInt(member.year, 10);
            return !isNaN(memberYear) && memberYear >= cutoffYear;
        });
    }

    _pickYear(key, serverData, storageKey) {
        if (Object.prototype.hasOwnProperty.call(serverData, key)) {
            const val = String(serverData[key]).trim();
            if (/^\d{4}$/.test(val)) return val;
        }
        try {
            const cached = (localStorage.getItem(storageKey) || '').trim();
            if (/^\d{4}$/.test(cached)) return cached;
        } catch (e) { /* ignore */ }
        return ADMIN_CONFIG.defaultYear;
    }

    async _fetchStatic(key) {
        const url = ADMIN_CONFIG.staticUrls[key];
        if (!url) return null;
        try {
            const res = await fetch(url, { cache: 'no-store' });
            if (!res.ok) return null;
            return await res.json();
        } catch (e) {
            return null;
        }
    }

    async init() {
        let serverData = {};
        try {
            const res = await fetch('/api/content', { cache: 'no-store', credentials: 'same-origin' });
            if (res.ok) {
                const payload = await res.json();
                if (payload && payload.data && typeof payload.data === 'object') serverData = payload.data;
                this.kvEnabled = !!(payload && payload.kv);
                this.serverReachable = true;
            }
        } catch (e) {
            console.warn('⚠️ DataStore: Server content API unavailable, using static files:', e);
        }

        for (const [key, storageKey] of Object.entries(ADMIN_CONFIG.storage)) {
            // Skip keys handled separately
            if (key === 'auth' || key === 'theme' || key === 'activity') continue;

            if (ADMIN_CONFIG.yearKeys.includes(key)) {
                const value = this._pickYear(key, serverData, storageKey);
                this.data[key] = value;
                try { localStorage.setItem(storageKey, value); } catch (e) { /* ignore */ }
                continue;
            }

            let data;
            let source = 'default';
            try {
                if (Object.prototype.hasOwnProperty.call(serverData, key)) {
                    data = serverData[key];
                    source = 'server';
                } else {
                    const staticData = await this._fetchStatic(key);
                    if (staticData !== null && staticData !== undefined) {
                        data = staticData;
                        source = 'static';
                    }
                }
            } catch (e) {
                console.warn(`⚠️ DataStore: Failed to load ${key}:`, e);
            }

            if (data === undefined || data === null) {
                try {
                    const cached = localStorage.getItem(storageKey);
                    if (cached) {
                        data = JSON.parse(cached);
                        source = 'cache';
                    }
                } catch (e) { /* ignore */ }
            }

            if (data === undefined || data === null) {
                const fallback = ADMIN_CONFIG.defaultData[key];
                data = fallback !== undefined ? JSON.parse(JSON.stringify(fallback)) : {};
                source = 'default';
            }

            this.data[key] = data;
            try {
                localStorage.setItem(storageKey, JSON.stringify(data));
            } catch (e) {
                console.warn(`localStorage cache failed for ${key}:`, e);
            }
            console.log(`✅ DataStore: Loaded ${key} (${source})`);
        }
        console.log(`✅ DataStore initialization complete (KV ${this.kvEnabled ? 'enabled' : 'not configured'})`);
    }

    get(key) {
        return this.data[key];
    }

    set(key, value) {
        return this.save(key, value);
    }

    /**
     * Save a value locally (cache + cross-tab broadcast) and to the server (Cloudflare KV).
     * Accepts an optional second argument so callers can do save(key, value) or mutate then save(key).
     */
    async save(key, value) {
        if (value !== undefined) {
            this.data[key] = value;
        }
        const data = this.data[key];
        const storageKey = ADMIN_CONFIG.storage[key];
        const isYear = ADMIN_CONFIG.yearKeys.includes(key);

        if (storageKey) {
            try {
                localStorage.setItem(storageKey, isYear ? String(data) : JSON.stringify(data));
            } catch (e) {
                console.warn(`localStorage cache failed for ${key}:`, e);
            }
        }

        this.broadcastChange(key, data);
        this.notify(key, data);

        // Persist to Cloudflare KV through the Pages Function API
        try {
            const res = await fetch('/api/content', {
                method: 'PUT',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ key, value: data })
            });

            if (res.status === 401) {
                if (!this._unauthorizedNotified) {
                    this._unauthorizedNotified = true;
                    window.dispatchEvent(new CustomEvent('tdusa:unauthorized'));
                    setTimeout(() => { this._unauthorizedNotified = false; }, 3000);
                }
                return { ok: false, error: 'Not authenticated' };
            }

            if (!res.ok) {
                let msg = `Save failed (${res.status})`;
                try {
                    const err = await res.json();
                    if (err && err.error) msg = err.error;
                } catch (e) { /* ignore */ }
                AdminUtils.showToast(`Could not save to server: ${msg}`, 'error', 6000);
                return { ok: false, error: msg };
            }

            this.serverReachable = true;
            this.kvEnabled = true;
            return { ok: true };
        } catch (e) {
            console.warn('Save to server failed:', e);
            AdminUtils.showToast('Could not reach the server. This change is only saved in this browser for now.', 'warning', 6000);
            return { ok: false, error: 'Network error' };
        }
    }

    broadcastChange(key, value) {
        try {
            if (!this.broadcastChannel) {
                this.broadcastChannel = new BroadcastChannel('tdusa-data-sync');
            }
            this.broadcastChannel.postMessage({ key, value, timestamp: Date.now() });
        } catch (e) {
            // BroadcastChannel not supported, fallback to storage event
            console.warn('BroadcastChannel not available:', e);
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
// Auth Manager - Server-side sessions (Cloudflare Pages Functions)
// ============================================================================
class AuthManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.isAuthenticated = false;
        this.currentUserEmail = null;
        this.currentUserName = null;
        this.init();
    }

    async init() {
        // Bind login form events
        this.bindLoginEvents();

        // Bind logout
        document.querySelector(ADMIN_CONFIG.selectors.logoutBtn)?.addEventListener('click', () => this.logout());

        // Bind password toggle
        document.querySelector(ADMIN_CONFIG.selectors.togglePassword)?.addEventListener('click', (e) => this.togglePasswordVisibility(e));

        // React to expired sessions reported by the data store
        window.addEventListener('tdusa:unauthorized', () => {
            if (!this.isAuthenticated) return;
            this.isAuthenticated = false;
            this.currentUserEmail = null;
            this.currentUserName = null;
            this.showLoginScreen();
            AdminUtils.showToast('Your session has expired. Please sign in again.', 'warning', 6000);
        });

        await this.checkSession();
        console.log('✅ AuthManager initialized (server sessions)');
    }

    async checkSession() {
        try {
            const res = await fetch('/api/session', {
                cache: 'no-store',
                credentials: 'same-origin'
            });
            if (res.ok) {
                const data = await res.json();
                if (data && data.authenticated && data.user) {
                    this.isAuthenticated = true;
                    this.currentUserEmail = data.user.email || null;
                    this.currentUserName = data.user.name || null;
                    this.showAdminApp();
                    this.updateUserDisplay();
                    return;
                }
            }
        } catch (e) {
            console.warn('Session check failed:', e);
        }
        // No valid session - show login screen
        this.showLoginScreen();
    }

    bindLoginEvents() {
        // Login form submission
        const loginForm = document.querySelector(ADMIN_CONFIG.selectors.loginForm);
        loginForm?.addEventListener('submit', (e) => this.handleLogin(e));
    }

    // Toggle password visibility
    togglePasswordVisibility(e) {
        const btn = e.currentTarget;
        const input = document.querySelector(ADMIN_CONFIG.selectors.loginPassword);
        const isVisible = btn.getAttribute('aria-pressed') === 'true';

        if (isVisible) {
            input.type = 'password';
            btn.setAttribute('aria-pressed', 'false');
            btn.querySelector('.icon-eye').style.display = 'block';
            btn.querySelector('.icon-eye-off').style.display = 'none';
        } else {
            input.type = 'text';
            btn.setAttribute('aria-pressed', 'true');
            btn.querySelector('.icon-eye').style.display = 'none';
            btn.querySelector('.icon-eye-off').style.display = 'block';
        }
    }

    async handleLogin(e) {
        e.preventDefault();

        const emailInput = document.querySelector(ADMIN_CONFIG.selectors.loginEmail);
        const passwordInput = document.querySelector(ADMIN_CONFIG.selectors.loginPassword);
        const loginBtn = document.querySelector(ADMIN_CONFIG.selectors.loginBtn);
        const errorEl = document.querySelector(ADMIN_CONFIG.selectors.loginError);

        const email = emailInput.value.trim().toLowerCase();
        const password = passwordInput.value;
        const remember = !!document.querySelector(ADMIN_CONFIG.selectors.rememberMe)?.checked;

        // Clear previous errors
        this.hideError(errorEl);

        // Validate inputs
        if (!email || !password) {
            this.showError(errorEl, 'Please enter both email and password');
            return;
        }

        if (!this.isValidEmail(email)) {
            this.showError(errorEl, 'Please enter a valid email address');
            return;
        }

        // Show loading state
        this.setButtonLoading(loginBtn, true);

        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, remember })
            });

            let data = {};
            try { data = await res.json(); } catch (e) { /* ignore */ }

            if (!res.ok) {
                throw new Error(data.error || (res.status === 503
                    ? 'Admin login is not configured on the server yet.'
                    : 'Invalid email or password.'));
            }

            this.setButtonLoading(loginBtn, false);

            this.isAuthenticated = true;
            this.currentUserEmail = (data.user && data.user.email) || email;
            this.currentUserName = (data.user && data.user.name) || 'TDUSA Admin';

            // Show admin app
            this.showAdminApp();
            this.updateUserDisplay();
            passwordInput.value = '';

            AdminUtils.showToast('Welcome to TDUSA Admin Panel!', 'success');

        } catch (error) {
            console.error('Login error:', error);
            this.setButtonLoading(loginBtn, false);
            const message = (error && error.message === 'Failed to fetch')
                ? 'Could not reach the server. Please try again.'
                : (error.message || 'Login failed. Please try again.');
            this.showError(errorEl, message);

            // Clear password field on error
            passwordInput.value = '';
            passwordInput.focus();
        }
    }

    // Email validation helper
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    destroySession() {
        this.isAuthenticated = false;
        this.currentUserEmail = null;
        this.currentUserName = null;
    }

    async logout() {
        try {
            await fetch('/api/logout', { method: 'POST', credentials: 'same-origin' });
        } catch (e) {
            console.warn('Logout request failed:', e);
        }
        this.destroySession();
        AdminUtils.showToast('Logged out successfully', 'info');
        this.showLoginScreen();
        this.resetLoginForm();
    }

    showLoginScreen() {
        const loginScreen = document.querySelector(ADMIN_CONFIG.selectors.loginScreen);
        const adminApp = document.querySelector(ADMIN_CONFIG.selectors.adminApp);

        if (loginScreen) {
            loginScreen.hidden = false;
            loginScreen.style.display = 'flex';
        }
        if (adminApp) {
            adminApp.hidden = true;
            adminApp.style.display = 'none';
            adminApp.classList.remove('authenticated');
        }
    }

    showAdminApp() {
        const loginScreen = document.querySelector(ADMIN_CONFIG.selectors.loginScreen);
        const adminApp = document.querySelector(ADMIN_CONFIG.selectors.adminApp);

        if (loginScreen) {
            loginScreen.hidden = true;
            loginScreen.style.display = 'none';
        }
        if (adminApp) {
            adminApp.hidden = false;
            adminApp.style.display = 'grid';
            adminApp.classList.add('authenticated');
        }
    }

    resetLoginForm() {
        const loginForm = document.querySelector(ADMIN_CONFIG.selectors.loginForm);
        loginForm?.reset();
        this.hideError(document.querySelector(ADMIN_CONFIG.selectors.loginError));

        // Reset password toggle
        const toggleBtn = document.querySelector(ADMIN_CONFIG.selectors.togglePassword);
        const passwordInput = document.querySelector(ADMIN_CONFIG.selectors.loginPassword);
        if (toggleBtn && passwordInput) {
            passwordInput.type = 'password';
            toggleBtn.setAttribute('aria-pressed', 'false');
            toggleBtn.querySelector('.icon-eye').style.display = 'block';
            toggleBtn.querySelector('.icon-eye-off').style.display = 'none';
        }

        document.querySelector(ADMIN_CONFIG.selectors.loginEmail)?.focus();
    }

    updateUserDisplay() {
        const nameEl = document.querySelector(ADMIN_CONFIG.selectors.userName);
        const avatarEl = document.querySelector(ADMIN_CONFIG.selectors.userAvatar);
        const displayName = this.currentUserName || this.currentUserEmail;

        if (nameEl && displayName) {
            nameEl.textContent = displayName;
        }

        if (avatarEl && displayName) {
            avatarEl.textContent = AdminUtils.getInitials(displayName);
        }
    }

    setButtonLoading(btn, loading) {
        if (!btn) return;
        const text = btn.querySelector('.btn-text');
        const loadingEl = btn.querySelector('.btn-loading');
        if (loading) {
            btn.disabled = true;
            if (text) text.style.display = 'none';
            if (loadingEl) loadingEl.style.display = 'inline-flex';
        } else {
            btn.disabled = false;
            if (text) text.style.display = 'inline';
            if (loadingEl) loadingEl.style.display = 'none';
        }
    }

    showError(el, message) {
        if (el) {
            el.textContent = message;
            el.classList.add('visible');
        }
    }

    hideError(el) {
        if (el) {
            el.classList.remove('visible');
        }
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
        this.toggle?.addEventListener('click', () => this.toggleSidebar());
        this.backdrop?.addEventListener('click', () => this.closeSidebar());

        this.navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = item.dataset.section;
                this.showSection(section);
                this.closeSidebar();
            });
        });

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
        this.navItems.forEach(item => {
            const isActive = item.dataset.section === sectionId;
            item.classList.toggle('active', isActive);
            item.setAttribute('aria-selected', isActive);
        });

        this.sections.forEach(section => {
            const isActive = section.id === sectionId;
            section.hidden = !isActive;
            section.setAttribute('aria-hidden', !isActive);
        });

        const titles = {
            dashboard: 'Dashboard',
            content: 'Page Content',
            committee: 'Committee Members',
            'monitoring-committee': 'Monitoring Committee & Auditor',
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
    }

    bindTabs() {
        document.querySelectorAll('.content-tab').forEach(tab => {
            tab.addEventListener('click', () => this.switchTab(tab.dataset.tab));
        });
    }

    switchTab(tab) {
        document.querySelectorAll('.content-tab').forEach(t => {
            const isActive = t.dataset.tab === tab;
            t.classList.toggle('active', isActive);
            t.setAttribute('aria-selected', isActive);
        });

        document.querySelectorAll('.tab-panel').forEach(p => {
            const isActive = p.id === `panel-${tab}`;
            p.hidden = !isActive;
            p.setAttribute('aria-hidden', !isActive);
        });

        this.currentPanel = tab;
    }

    bindForms() {
        // Hero form
        document.getElementById('hero-form')?.addEventListener('submit', (e) => this.saveHero(e));
        document.getElementById('reset-hero-btn')?.addEventListener('click', () => this.resetHero());

        // About form
        document.getElementById('about-form')?.addEventListener('submit', (e) => this.saveAbout(e));
        document.getElementById('reset-about-btn')?.addEventListener('click', () => this.resetAbout());
        document.getElementById('add-activity-btn')?.addEventListener('click', () => this.addActivityItem());
        document.getElementById('add-value-btn')?.addEventListener('click', () => this.addValue());

        // Contact form
        document.getElementById('contact-form')?.addEventListener('submit', (e) => this.saveContact(e));
        document.getElementById('reset-contact-btn')?.addEventListener('click', () => this.resetContact());

        // Initialize editors
        this.renderActivitiesEditor();
        this.renderValuesEditor();
    }

    loadData() {
        const content = this.dataStore.get('content');
        if (content) {
            this.populateHero(content.hero);
            this.populateAbout(content.about);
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
        this.renderStatsEditor(hero.stats);
    }

    renderStatsEditor(stats = null) {
        const container = document.getElementById('hero-stats-editor');
        const defaultStats = [
            { label: 'Active Members', value: '800+' },
            { label: 'Annual Events', value: '25+' },
            { label: 'Universities', value: '15+' },
            { label: 'Years of Service', value: '30+' }
        ];
        const data = stats || defaultStats;

        container.innerHTML = data.map((stat, index) => `
            <div class="stat-editor-item" data-index="${index}">
                <input type="text" class="stat-label" placeholder="Label" value="${AdminUtils.sanitizeHTML(stat.label)}">
                <input type="text" class="stat-value" placeholder="Value" value="${AdminUtils.sanitizeHTML(stat.value)}">
                <button type="button" class="btn-icon" data-delete="${index}" aria-label="Delete stat"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
            </div>
        `).join('');

        container.querySelectorAll('[data-delete]').forEach(btn => {
            btn.addEventListener('click', () => this.deleteStat(parseInt(btn.dataset.delete)));
        });
    }

    getStatsFromEditor() {
        const items = document.querySelectorAll('#hero-stats-editor .stat-editor-item');
        return Array.from(items).map(item => ({
            label: item.querySelector('.stat-label').value || 'Label',
            value: item.querySelector('.stat-value').value || 'Value'
        }));
    }

    addStat() {
        const container = document.getElementById('hero-stats-editor');
        const index = container.children.length;
        const div = document.createElement('div');
        div.className = 'stat-editor-item';
        div.dataset.index = index;
        div.innerHTML = `
            <input type="text" class="stat-label" placeholder="Label" value="New Stat">
            <input type="text" class="stat-value" placeholder="Value" value="0">
            <button type="button" class="btn-icon" data-delete="${index}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
        `;
        container.appendChild(div);
        div.querySelector('[data-delete]').addEventListener('click', () => this.deleteStat(index));
    }

    deleteStat(index) {
        const container = document.getElementById('hero-stats-editor');
        const item = container.querySelector(`[data-index="${index}"]`);
        if (item) {
            item.remove();
            container.querySelectorAll('.stat-editor-item').forEach((el, i) => {
                el.dataset.index = i;
                el.querySelector('[data-delete]')?.setAttribute('data-delete', i);
            });
        }
    }

    saveHero(e) {
        e.preventDefault();
        const content = this.dataStore.get('content');
        content.hero = {
            badge: document.getElementById('hero-badge').value,
            title: document.getElementById('hero-title').value,
            subtitle: document.getElementById('hero-subtitle').value,
            btnPrimary: document.getElementById('hero-btn-primary').value,
            btnSecondary: document.getElementById('hero-btn-secondary').value,
            stats: this.getStatsFromEditor()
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
        // Activities are rendered via list editor (about-activities-editor), not a textarea
        this.renderActivitiesEditor(about.activities);
        this.renderValuesEditor(about.values);
    }

    renderActivitiesEditor(activities = null) {
        const container = document.getElementById('about-activities-editor');
        const data = activities || ADMIN_CONFIG.defaultData.content.about.activities;

        container.innerHTML = data.map((activity, index) => `
            <div class="list-editor-item" data-index="${index}">
                <textarea class="list-item-text" rows="2" placeholder="Activity">${AdminUtils.sanitizeHTML(activity)}</textarea>
                <button type="button" class="btn-icon" data-delete="${index}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
            </div>
        `).join('');

        container.querySelectorAll('[data-delete]').forEach(btn => {
            btn.addEventListener('click', () => this.deleteActivityItem(parseInt(btn.dataset.delete)));
        });
    }

    getActivitiesFromEditor() {
        const items = document.querySelectorAll('#about-activities-editor .list-editor-item');
        return Array.from(items).map(item => item.querySelector('.list-item-text').value.trim()).filter(v => v);
    }

    addActivityItem() {
        const container = document.getElementById('about-activities-editor');
        const index = container.children.length;
        const div = document.createElement('div');
        div.className = 'list-editor-item';
        div.dataset.index = index;
        div.innerHTML = `
            <textarea class="list-item-text" rows="2" placeholder="New Activity"></textarea>
            <button type="button" class="btn-icon" data-delete="${index}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
        `;
        container.appendChild(div);
        div.querySelector('[data-delete]').addEventListener('click', () => this.deleteActivityItem(index));
    }

    deleteActivityItem(index) {
        const container = document.getElementById('about-activities-editor');
        const item = container.querySelector(`[data-index="${index}"]`);
        if (item) {
            item.remove();
            container.querySelectorAll('.list-editor-item').forEach((el, i) => {
                el.dataset.index = i;
                el.querySelector('[data-delete]')?.setAttribute('data-delete', i);
            });
        }
    }

    renderValuesEditor(values = null) {
        const container = document.getElementById('about-values-editor');
        const data = values || ADMIN_CONFIG.defaultData.content.about.values;

        container.innerHTML = data.map((value, index) => `
            <div class="value-item" data-index="${index}">
                <input type="text" class="value-icon" placeholder="Icon (heart, award, users, zap)" value="${AdminUtils.sanitizeHTML(value.icon)}">
                <input type="text" class="value-title" placeholder="Title" value="${AdminUtils.sanitizeHTML(value.title)}">
                <textarea class="value-desc" placeholder="Description" rows="2">${AdminUtils.sanitizeHTML(value.description)}</textarea>
                <button type="button" class="btn-icon" data-delete="${index}" aria-label="Delete value"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
            </div>
        `).join('');

        container.querySelectorAll('[data-delete]').forEach(btn => {
            btn.addEventListener('click', () => this.deleteValue(parseInt(btn.dataset.delete)));
        });
    }

    getValuesFromEditor() {
        const items = document.querySelectorAll('#about-values-editor .value-item');
        return Array.from(items).map(item => ({
            icon: item.querySelector('.value-icon').value || 'heart',
            title: item.querySelector('.value-title').value || 'Value',
            description: item.querySelector('.value-desc').value || ''
        }));
    }

    addValue() {
        const container = document.getElementById('about-values-editor');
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
        const container = document.getElementById('about-values-editor');
        const item = container.querySelector(`[data-index="${index}"]`);
        if (item) {
            item.remove();
            container.querySelectorAll('.value-item').forEach((el, i) => {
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
        document.getElementById('contact-map-url').value = contact.mapUrl;
    }

    saveContact(e) {
        e.preventDefault();
        const content = this.dataStore.get('content');
        content.contact = {
            address: document.getElementById('contact-address').value,
            phones: document.getElementById('contact-phones').value.split('\n').filter(p => p.trim()),
            emails: document.getElementById('contact-emails').value.split('\n').filter(e => e.trim()),
            mapUrl: document.getElementById('contact-map-url').value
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
// Committee Manager (Fixed 13 Positions - matching the real committee structure)
// ============================================================================
class CommitteeManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
        // Fixed positions for the Executive Committee (13 positions)
        this.fixedPositions = [
            { id: 'president', title: 'President', category: 'executive' },
            { id: 'secretary', title: 'Secretary', category: 'executive' },
            { id: 'treasurer', title: 'Treasurer', category: 'executive' },
            { id: 'vice-president', title: 'Vice President', category: 'executive' },
            { id: 'joint-secretary', title: 'Joint Secretary', category: 'executive' },
            { id: 'editor', title: 'Editor', category: 'executive' },
            { id: 'editor-2', title: 'Editor', category: 'executive' },
            { id: 'member', title: 'Member', category: 'executive' },
            { id: 'member-2', title: 'Member', category: 'executive' },
            { id: 'member-3', title: 'Member', category: 'executive' },
            { id: 'member-4', title: 'Member', category: 'executive' },
            { id: 'mutur-east', title: 'Mutur East', category: 'executive' },
            { id: 'mutur-west', title: 'Mutur West', category: 'executive' }
        ];
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadCurrentYear();
        this.renderTable();
        this.dataStore.subscribe('committee', () => this.renderTable());
    }

    bindEvents() {
        const yearSelector = document.getElementById('current-committee-year');
        yearSelector?.addEventListener('change', (e) => this.onYearChange(e.target.value));
    }

    loadCurrentYear() {
        const savedYear = String(
            this.dataStore.get('committeeYear') ||
            localStorage.getItem(ADMIN_CONFIG.storage.committeeYear) ||
            ADMIN_CONFIG.defaultYear
        );
        this.currentYear = savedYear;
        const yearSelector = document.getElementById('current-committee-year');
        if (yearSelector) {
            if (![...yearSelector.options].some(o => o.value === this.currentYear)) {
                yearSelector.add(new Option(this.currentYear, this.currentYear));
            }
            yearSelector.value = this.currentYear;
        }
    }

    onYearChange(year) {
        this.currentYear = String(year);
        this.dataStore.set('committeeYear', this.currentYear);
        AdminUtils.showToast(`Committee year changed to ${this.currentYear}`, 'success');
        this.renderTable();
    }

    /**
     * Merge the fixed positions with saved members for the selected year.
     * Missing positions are shown as empty rows (not saved until a name is entered).
     */
    getMergedMembers() {
        const committee = this.dataStore.get('committee') || [];
        const forYear = committee.filter(m => String(m.year) === this.currentYear);
        const rows = [];
        const usedIds = new Set();

        this.fixedPositions.forEach(pos => {
            const existing = forYear.find(m => m.positionId === pos.id || m.id === `${pos.id}-${this.currentYear}`);
            if (existing) {
                usedIds.add(existing.id);
                rows.push({
                    ...existing,
                    positionId: pos.id,
                    position: existing.position || existing.title || pos.title,
                    title: existing.title || existing.position || pos.title
                });
            } else {
                rows.push({
                    id: `${pos.id}-${this.currentYear}`,
                    positionId: pos.id,
                    position: pos.title,
                    title: pos.title,
                    category: pos.category,
                    name: '',
                    photo: '/assets/images/committee/placeholder.svg',
                    year: this.currentYear,
                    visible: true
                });
            }
        });

        // Keep any additional saved members for this year
        forYear.forEach(m => {
            if (!usedIds.has(m.id) && !rows.some(r => r.id === m.id)) {
                rows.push(m);
            }
        });

        return rows;
    }

    renderTable() {
        const tbody = document.getElementById('committee-tbody');
        if (!tbody) return;

        const rows = this.getMergedMembers();

        if (rows.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="3" style="text-align: center; padding: 3rem; color: var(--color-text-muted);">
                        No committee members for ${AdminUtils.sanitizeHTML(this.currentYear)}
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = rows.map(member => `
            <tr data-id="${AdminUtils.sanitizeHTML(member.id)}" data-position-id="${AdminUtils.sanitizeHTML(member.positionId || '')}">
                <td>${AdminUtils.sanitizeHTML(member.position || member.title || '')}</td>
                <td>
                    <img src="${AdminUtils.sanitizeHTML(member.photo || '/assets/images/committee/placeholder.svg')}" alt="${AdminUtils.sanitizeHTML(member.name || '')}" class="member-photo" onerror="this.src='/assets/images/committee/placeholder.svg'">
                </td>
                <td>
                    <input type="text" class="inline-edit-name" value="${AdminUtils.sanitizeHTML(member.name || '')}" placeholder="Enter name" data-id="${AdminUtils.sanitizeHTML(member.id)}" data-position-id="${AdminUtils.sanitizeHTML(member.positionId || '')}" aria-label="Edit name for ${AdminUtils.sanitizeHTML(member.position || member.title || '')}">
                </td>
            </tr>
        `).join('');

        this.bindInlineEdits();
    }

    bindInlineEdits() {
        document.querySelectorAll('#committee-tbody .inline-edit-name').forEach(input => {
            input.addEventListener('blur', (e) => this.saveInlineEdit(e.target));
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.target.blur();
                }
            });
        });
    }

    saveInlineEdit(input) {
        const id = input.dataset.id;
        const positionId = input.dataset.positionId;
        const name = input.value.trim();

        const committee = this.dataStore.get('committee') || [];
        let member = committee.find(m => m.id === id) || committee.find(m => m.positionId === positionId && String(m.year) === this.currentYear);

        if (!member) {
            if (!name) return;
            const pos = this.fixedPositions.find(p => p.id === positionId);
            if (!pos) return;
            member = {
                id: `${pos.id}-${this.currentYear}`,
                positionId: pos.id,
                position: pos.title,
                title: pos.title,
                category: pos.category,
                name,
                photo: '/assets/images/committee/placeholder.svg',
                visible: true,
                year: this.currentYear
            };
            committee.push(member);
        } else {
            if ((member.name || '') === name) return;
            member.name = name;
            if (!member.position) member.position = member.title;
            if (!member.title) member.title = member.position;
        }

        this.dataStore.set('committee', committee);
        AdminUtils.showToast(`Updated ${member.position || member.title}`, 'success');
    }
}

// ============================================================================
// Monitoring Committee Manager (9 Monitoring positions + Auditor)
// ============================================================================
class MonitoringCommitteeManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
        // Fixed positions for Monitoring Committee (9 positions) + Auditor (1 position)
        this.fixedPositions = [
            { id: 'mc-1', title: 'Monitoring Committee Member 1', category: 'monitoring', type: 'monitoring' },
            { id: 'mc-2', title: 'Monitoring Committee Member 2', category: 'monitoring', type: 'monitoring' },
            { id: 'mc-3', title: 'Monitoring Committee Member 3', category: 'monitoring', type: 'monitoring' },
            { id: 'mc-4', title: 'Monitoring Committee Member 4', category: 'monitoring', type: 'monitoring' },
            { id: 'mc-5', title: 'Monitoring Committee Member 5', category: 'monitoring', type: 'monitoring' },
            { id: 'mc-6', title: 'Monitoring Committee Member 6', category: 'monitoring', type: 'monitoring' },
            { id: 'mc-7', title: 'Monitoring Committee Member 7', category: 'monitoring', type: 'monitoring' },
            { id: 'mc-8', title: 'Monitoring Committee Member 8', category: 'monitoring', type: 'monitoring' },
            { id: 'mc-9', title: 'Monitoring Committee Member 9', category: 'monitoring', type: 'monitoring' },
            { id: 'auditor', title: 'Auditor', category: 'auditor', type: 'auditor' }
        ];
        this.init();
    }

    init() {
        this.bindEvents();
        this.renderTable();
        this.dataStore.subscribe('monitoringCommittee', () => this.renderTable());
        this.dataStore.subscribe('auditor', () => this.renderTable());
    }

    bindEvents() {
        // No add member button - positions are fixed
    }

    getMergedMembers() {
        const monitoring = this.dataStore.get('monitoringCommittee') || [];
        const auditor = this.dataStore.get('auditor') || null;

        return this.fixedPositions.map(pos => {
            if (pos.type === 'auditor') {
                return {
                    id: (auditor && auditor.id) || 'aud-1',
                    positionId: 'auditor',
                    position: (auditor && auditor.position) || 'Auditor',
                    title: (auditor && auditor.position) || 'Auditor',
                    type: 'auditor',
                    category: 'auditor',
                    name: (auditor && auditor.name) || '',
                    photo: (auditor && auditor.photo) || '/assets/images/committee/placeholder.svg'
                };
            }

            const existing = monitoring.find(m => m.positionId === pos.id);
            if (existing) {
                return {
                    ...existing,
                    positionId: pos.id,
                    position: existing.position || existing.title || pos.title,
                    title: existing.title || existing.position || pos.title,
                    type: 'monitoring'
                };
            }

            return {
                id: `${pos.id}-${ADMIN_CONFIG.defaultYear}`,
                positionId: pos.id,
                position: pos.title,
                title: pos.title,
                category: 'monitoring',
                type: 'monitoring',
                name: '',
                photo: '/assets/images/committee/placeholder.svg',
                year: ADMIN_CONFIG.defaultYear,
                visible: true
            };
        });
    }

    renderTable() {
        const tbody = document.getElementById('monitoring-committee-tbody');
        if (!tbody) return;

        const rows = this.getMergedMembers();

        if (rows.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align: center; padding: 3rem; color: var(--color-text-muted);">
                        No monitoring committee members
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = rows.map(member => {
            const isAuditor = member.type === 'auditor';
            const typeLabel = isAuditor ? 'Auditor' : 'Monitoring Committee';
            const typeClass = isAuditor ? 'type-auditor' : 'type-monitoring';
            const displayTitle = member.position || member.title;

            return `
            <tr data-id="${AdminUtils.sanitizeHTML(member.id)}" data-position-id="${AdminUtils.sanitizeHTML(member.positionId)}">
                <td><span class="type-badge ${typeClass}">${typeLabel}</span></td>
                <td>${AdminUtils.sanitizeHTML(displayTitle)}</td>
                <td>
                    <img src="${AdminUtils.sanitizeHTML(member.photo || '/assets/images/committee/placeholder.svg')}" alt="${AdminUtils.sanitizeHTML(member.name || '')}" class="member-photo" onerror="this.src='/assets/images/committee/placeholder.svg'">
                </td>
                <td>
                    <input type="text" class="inline-edit-name" value="${AdminUtils.sanitizeHTML(member.name || '')}" placeholder="Enter name" data-id="${AdminUtils.sanitizeHTML(member.id)}" data-position-id="${AdminUtils.sanitizeHTML(member.positionId)}" aria-label="Edit name for ${AdminUtils.sanitizeHTML(displayTitle)}">
                </td>
            </tr>
        `}).join('');

        this.bindInlineEdits();
    }

    bindInlineEdits() {
        document.querySelectorAll('#monitoring-committee-tbody .inline-edit-name').forEach(input => {
            input.addEventListener('blur', (e) => this.saveInlineEdit(e.target));
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.target.blur();
                }
            });
        });
    }

    saveInlineEdit(input) {
        const id = input.dataset.id;
        const positionId = input.dataset.positionId;
        const name = input.value.trim();

        if (positionId === 'auditor') {
            const auditor = this.dataStore.get('auditor') || {
                id: 'aud-1',
                position: 'Auditor',
                photo: '/assets/images/patron/auditor.jpg'
            };
            if ((auditor.name || '') === name) return;
            auditor.name = name;
            this.dataStore.set('auditor', auditor);
            AdminUtils.showToast('Updated Auditor', 'success');
            return;
        }

        const monitoring = this.dataStore.get('monitoringCommittee') || [];
        let member = monitoring.find(m => m.id === id) || monitoring.find(m => m.positionId === positionId);

        if (!member) {
            if (!name) return;
            const pos = this.fixedPositions.find(p => p.id === positionId);
            if (!pos) return;
            member = {
                id: `${pos.id}-${ADMIN_CONFIG.defaultYear}`,
                positionId: pos.id,
                position: pos.title,
                title: pos.title,
                category: 'monitoring',
                type: 'monitoring',
                name,
                photo: '/assets/images/committee/placeholder.svg',
                year: ADMIN_CONFIG.defaultYear,
                visible: true
            };
            monitoring.push(member);
        } else {
            if ((member.name || '') === name) return;
            member.name = name;
            if (!member.position) member.position = member.title;
            if (!member.title) member.title = member.position;
        }

        this.dataStore.set('monitoringCommittee', monitoring);
        AdminUtils.showToast(`Updated ${member.position || member.title}`, 'success');
    }
}

// ============================================================================
// Events Manager
// ============================================================================
class EventsManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.currentPanel = 'events';
        this.init();
    }

    init() {
        this.bindTabs();
        this.bindEvents();
        this.renderEventsTable();
        this.renderGalleryTable();
    }

    bindTabs() {
        document.querySelectorAll('.events-tab').forEach(tab => {
            tab.addEventListener('click', () => this.switchTab(tab.dataset.tab));
        });
    }

    switchTab(tab) {
        this.currentPanel = tab;

        document.querySelectorAll('.events-tab').forEach(t => {
            const isActive = t.dataset.tab === tab;
            t.classList.toggle('active', isActive);
            t.setAttribute('aria-selected', isActive);
        });

        document.querySelectorAll('#events .tab-panel').forEach(p => {
            const isActive = p.id === `panel-${tab}`;
            p.hidden = !isActive;
            p.setAttribute('aria-hidden', !isActive);
        });
    }

    bindEvents() {
        document.getElementById('add-event-btn')?.addEventListener('click', () => this.openEventModal());
        document.getElementById('add-gallery-btn')?.addEventListener('click', () => this.openGalleryModal());

        document.getElementById('event-form')?.addEventListener('submit', (e) => this.saveEvent(e));
        document.getElementById('gallery-form')?.addEventListener('submit', (e) => this.saveGallery(e));

        this.bindPhotoUpload('event-image-btn', 'event-image', 'event-image-preview', false);
        this.bindPhotoUpload('event-gallery-btn', 'event-gallery', 'event-gallery-preview', true);
        this.bindPhotoUpload('gallery-image-btn', 'gallery-image', 'gallery-image-preview', false);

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

    renderGalleryTable() {
        const gallery = this.dataStore.get('gallery') || [];
        const tbody = document.getElementById('gallery-tbody');

        if (gallery.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align: center; padding: 3rem; color: var(--color-text-muted);">No gallery images</td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = gallery.map(item => `
            <tr data-id="${item.id}">
                <td><img src="${AdminUtils.sanitizeHTML(item.image)}" alt="${AdminUtils.sanitizeHTML(item.caption)}" class="gallery-thumb" onerror="this.src='/assets/images/moments/placeholder.svg'"></td>
                <td>${AdminUtils.sanitizeHTML(item.caption)}</td>
                <td>
                    <div class="table-actions">
                        <button class="btn-icon" data-edit="${item.id}" aria-label="Edit"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/></svg></button>
                        <button class="btn-icon delete" data-delete="${item.id}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
                    </div>
                </td>
            </tr>
        `).join('');

        tbody.querySelectorAll('[data-edit]').forEach(btn => {
            btn.addEventListener('click', () => this.openGalleryModal(btn.dataset.edit));
        });
        tbody.querySelectorAll('[data-delete]').forEach(btn => {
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
        this.renderGalleryTable();
        AdminUtils.hideModal('gallery-modal');
        AdminUtils.showToast(id ? 'Gallery image updated' : 'Gallery image added', 'success');
    }

    async deleteGallery(id) {
        const confirmed = await AdminUtils.confirmAction('Are you sure you want to delete this gallery image?');
        if (!confirmed) return;

        const gallery = (this.dataStore.get('gallery') || []).filter(g => g.id !== id);
        this.dataStore.set('gallery', gallery);
        this.renderGalleryTable();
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
        this.currentPilotExamYear = ADMIN_CONFIG.defaultYear;
        this.init();
    }

    init() {
        this.initPilotExamYearSelector();
        this.bindEvents();
        this.renderResultsTable();
        this.updateCount();
        this.dataStore.subscribe('pilotExam', () => {
            this.renderResultsTable();
            this.updateCount();
        });
    }

    initPilotExamYearSelector() {
        const selector = document.getElementById('pilot-exam-year-select');
        if (!selector) return;

        const savedYear = String(
            this.dataStore.get('pilotExamYear') ||
            localStorage.getItem(ADMIN_CONFIG.storage.pilotExamYear) ||
            ADMIN_CONFIG.defaultYear
        );

        const years = new Set(['2025', '2024', '2026', '2027', '2028', savedYear]);
        const sortedYears = [...years].sort((a, b) => Number(b) - Number(a));

        selector.innerHTML = '';
        sortedYears.forEach(year => {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            selector.appendChild(option);
        });

        selector.value = savedYear;
        this.currentPilotExamYear = savedYear;

        selector.addEventListener('change', (e) => this.onPilotExamYearChange(e.target.value));
    }

    onPilotExamYearChange(year) {
        this.currentPilotExamYear = String(year);
        this.dataStore.set('pilotExamYear', this.currentPilotExamYear);
        this.renderResultsTable();
        this.updateCount();
        AdminUtils.showToast(`Pilot exam year changed to ${this.currentPilotExamYear}`, 'success');
    }

    bindEvents() {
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

        document.getElementById('confirm-upload')?.addEventListener('click', () => this.confirmUpload());
        document.getElementById('cancel-upload')?.addEventListener('click', () => this.cancelUpload());

        document.getElementById('select-all-results')?.addEventListener('change', (e) => this.toggleSelectAll(e.target.checked));
        document.getElementById('select-all-results-header')?.addEventListener('change', (e) => this.toggleSelectAll(e.target.checked));

        document.getElementById('delete-selected-results')?.addEventListener('click', () => this.deleteSelectedResults());
    }

    _normalizeGrade(value) {
        if (value === undefined || value === null) return '';
        const str = value.toString().trim();
        if (!str || str === '_' || str === '-') return '';
        if (/^absent$/i.test(str)) return 'Absent';
        if (/^[abcswe]$/i.test(str)) return str.toUpperCase();
        // Numeric mark from older sheets
        const num = Number(str);
        if (!isNaN(num)) {
            if (num >= 75) return 'A';
            if (num >= 65) return 'B';
            if (num >= 55) return 'C';
            if (num >= 35) return 'S';
            return 'W';
        }
        return str;
    }

    async handleFileSelect(e) {
        const file = e.target.files[0];
        if (!file) return;

        if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
            AdminUtils.showToast('Please select an Excel file (.xlsx or .xls)', 'error');
            return;
        }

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
            const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' });

            if (jsonData.length < 2) {
                AdminUtils.showToast('Excel file must have at least a header row and one data row', 'error');
                return;
            }

            const rawHeaders = jsonData[0].map(h => (h === undefined || h === null ? '' : h.toString().trim()));
            const headers = rawHeaders.map(h => h.toLowerCase());

            const findCol = (test) => headers.findIndex(h => h && test(h));

            const indexCol = findCol(h => h.replace(/[\s_-]/g, '') === 'indexno' || h.includes('index'));
            const nameCol = findCol(h => h === 'name' || h.includes('full name') || h.includes('student name'));
            const streamCol = findCol(h => h === 'stream');
            const zscoreCol = findCol(h => h.replace(/[\s_-]/g, '').includes('zscore'));
            const rankCol = findCol(h => h.replace(/[\s_-]/g, '') === 'rank');
            const yearCol = findCol(h => h.includes('exam year') || h === 'year');
            const optionResCol = findCol(h => h.replace(/[\s_-]/g, '') === 'optionres');

            if (indexCol === -1) {
                AdminUtils.showToast('Excel must contain an IndexNo / Index Number column', 'error');
                return;
            }

            // Metadata columns are not subject grades
            const metaCols = new Set([indexCol, nameCol, streamCol, zscoreCol, rankCol, yearCol, optionResCol].filter(i => i >= 0));

            const subjectCols = [];
            rawHeaders.forEach((label, idx) => {
                if (metaCols.has(idx) || !label) return;
                const lower = label.toLowerCase().replace(/[\s_-]/g, '');
                if (lower === 'option' && optionResCol >= 0) {
                    subjectCols.push({ label: 'Option', valueCol: optionResCol });
                    return;
                }
                subjectCols.push({ label, valueCol: idx });
            });

            if (subjectCols.length === 0) {
                AdminUtils.showToast('Excel must contain at least one subject/result column', 'error');
                return;
            }

            this.previewData = [];
            const defaultYear = this.currentPilotExamYear || ADMIN_CONFIG.defaultYear;

            for (let i = 1; i < jsonData.length; i++) {
                const row = jsonData[i];
                const indexNumber = row[indexCol] !== undefined && row[indexCol] !== null ? row[indexCol].toString().trim() : '';
                if (!indexNumber) continue;

                const results = {};
                subjectCols.forEach(({ label, valueCol }) => {
                    const grade = this._normalizeGrade(row[valueCol]);
                    if (grade) results[label] = grade;
                });

                const zRaw = zscoreCol >= 0 ? parseFloat(row[zscoreCol]) : NaN;
                const rankRaw = rankCol >= 0 ? parseInt(row[rankCol], 10) : NaN;

                this.previewData.push({
                    indexNumber,
                    name: nameCol >= 0 ? (row[nameCol] || '').toString().trim() : '',
                    stream: streamCol >= 0 ? (row[streamCol] || '').toString().trim() : '',
                    results,
                    zscore: isNaN(zRaw) ? null : zRaw,
                    rank: isNaN(rankRaw) ? null : rankRaw,
                    examYear: (yearCol >= 0 && row[yearCol]) ? row[yearCol].toString().trim() : defaultYear
                });
            }

            if (this.previewData.length === 0) {
                AdminUtils.showToast('No valid rows found in the Excel file', 'error');
                return;
            }

            this.showPreview();

        } catch (err) {
            console.error('Excel parse error:', err);
            AdminUtils.showToast('Failed to parse Excel file. Please check the format.', 'error');
        }
    }

    _formatGrades(results) {
        if (!results || typeof results !== 'object') return '—';
        const parts = Object.entries(results).map(([subject, grade]) => `${subject}: ${grade}`);
        return parts.length ? parts.join(', ') : '—';
    }

    showPreview() {
        const preview = document.getElementById('upload-preview');
        const count = document.getElementById('preview-count');
        const tbody = document.getElementById('preview-tbody');

        count.textContent = this.previewData.length;
        tbody.innerHTML = this.previewData.map(row => `
            <tr>
                <td>${AdminUtils.sanitizeHTML(row.indexNumber)}</td>
                <td>${AdminUtils.sanitizeHTML(row.name || '—')}</td>
                <td>${AdminUtils.sanitizeHTML(row.stream || '—')}</td>
                <td>${AdminUtils.sanitizeHTML(this._formatGrades(row.results))}</td>
                <td>${row.zscore !== null ? row.zscore.toFixed(3) : '—'}</td>
                <td>${row.rank !== null ? row.rank : '—'}</td>
                <td>${AdminUtils.sanitizeHTML(row.examYear)}</td>
            </tr>
        `).join('');

        document.getElementById('upload-area').hidden = true;
        preview.hidden = false;
    }

    cancelUpload() {
        this.previewData = null;
        const fileInput = document.getElementById('excel-file');
        if (fileInput) fileInput.value = '';
        document.getElementById('upload-area').hidden = false;
        document.getElementById('upload-preview').hidden = true;
    }

    confirmUpload() {
        if (!this.previewData || this.previewData.length === 0) return;

        const results = { ...(this.dataStore.get('pilotExam') || {}) };
        let added = 0, updated = 0;

        const examYear = this.currentPilotExamYear || ADMIN_CONFIG.defaultYear;

        this.previewData.forEach(row => {
            const key = row.indexNumber;
            if (results[key]) updated++;
            else added++;
            results[key] = {
                name: row.name,
                stream: row.stream,
                results: row.results,
                zscore: row.zscore,
                rank: row.rank,
                examYear: row.examYear || examYear
            };
        });

        this.dataStore.set('pilotExam', results);

        this.renderResultsTable();
        this.updateCount();
        this.cancelUpload();

        AdminUtils.showToast(`${added} new records added, ${updated} records updated`, 'success');
    }

    renderResultsTable() {
        const results = this.dataStore.get('pilotExam') || {};
        const tbody = document.getElementById('results-tbody');
        if (!tbody) return;

        const entries = Object.entries(results)
            .filter(([, data]) => {
                if (!data || typeof data !== 'object') return false;
                const y = String(data.examYear || ADMIN_CONFIG.defaultYear);
                return y === String(this.currentPilotExamYear);
            })
            .sort((a, b) => {
                const ra = a[1].rank === null || a[1].rank === undefined ? Infinity : Number(a[1].rank);
                const rb = b[1].rank === null || b[1].rank === undefined ? Infinity : Number(b[1].rank);
                if (ra !== rb) return ra - rb;
                return String(a[0]).localeCompare(String(b[0]));
            });

        if (entries.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="9" style="text-align: center; padding: 3rem; color: var(--color-text-muted);">No exam results for ${AdminUtils.sanitizeHTML(this.currentPilotExamYear)}</td>
                </tr>
            `;
            this.updateSelectAllState();
            return;
        }

        tbody.innerHTML = entries.map(([indexNumber, data]) => {
            const hasZ = data.zscore !== null && data.zscore !== undefined && !isNaN(Number(data.zscore));
            const hasRank = data.rank !== null && data.rank !== undefined && data.rank !== '' && !isNaN(Number(data.rank));
            return `
            <tr data-index="${AdminUtils.sanitizeHTML(indexNumber)}">
                <td><input type="checkbox" class="result-checkbox" value="${AdminUtils.sanitizeHTML(indexNumber)}" aria-label="Select ${AdminUtils.sanitizeHTML(indexNumber)}"></td>
                <td>${AdminUtils.sanitizeHTML(indexNumber)}</td>
                <td>${AdminUtils.sanitizeHTML(data.name || '—')}</td>
                <td>${AdminUtils.sanitizeHTML(data.stream || '—')}</td>
                <td class="results-grades-cell">${AdminUtils.sanitizeHTML(this._formatGrades(data.results))}</td>
                <td>${hasZ ? Number(data.zscore).toFixed(3) : '—'}</td>
                <td>${hasRank ? data.rank : '—'}</td>
                <td>${AdminUtils.sanitizeHTML(data.examYear || ADMIN_CONFIG.defaultYear)}</td>
                <td>
                    <div class="table-actions">
                        <button class="btn-icon delete" data-delete="${AdminUtils.sanitizeHTML(indexNumber)}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
                    </div>
                </td>
            </tr>
        `}).join('');

        tbody.querySelectorAll('[data-delete]').forEach(btn => {
            btn.addEventListener('click', () => this.deleteResult(btn.dataset.delete));
        });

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

        const results = { ...(this.dataStore.get('pilotExam') || {}) };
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
        const total = Object.keys(results).length;
        const shown = Object.values(results).filter(data =>
            data && String(data.examYear || ADMIN_CONFIG.defaultYear) === String(this.currentPilotExamYear)
        ).length;
        const resultsCount = document.getElementById('results-count');
        if (resultsCount) resultsCount.textContent = shown;
        const statResults = document.getElementById('stat-results');
        if (statResults) statResults.textContent = total;
    }

    async deleteResult(indexNumber) {
        const confirmed = await AdminUtils.confirmAction(`Delete result for index number ${indexNumber}?`);
        if (!confirmed) return;

        const results = { ...(this.dataStore.get('pilotExam') || {}) };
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
    constructor(dataStore, authManager) {
        this.dataStore = dataStore;
        this.authManager = authManager;
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        document.getElementById('export-data')?.addEventListener('click', () => this.exportData());
        document.getElementById('import-data')?.addEventListener('click', () => this.importData());
        document.getElementById('clear-cache')?.addEventListener('click', () => this.clearCache());
    }

    getExportKeys() {
        return [
            'content', 'committee', 'committeeYear', 'monitoringCommittee',
            'events', 'gallery', 'pilotExam', 'pilotExamYear', 'pastPapers',
            'patrons', 'auditor', 'vizhuthuhal', 'eventSlide'
        ];
    }

    exportData() {
        const data = { exportedAt: new Date().toISOString() };
        this.getExportKeys().forEach(key => {
            data[key] = this.dataStore.get(key);
        });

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

                const confirmed = await AdminUtils.confirmAction('This will replace all current data on the server. Are you sure?');
                if (!confirmed) return;

                for (const key of this.getExportKeys()) {
                    if (data[key] !== undefined && data[key] !== null) {
                        await this.dataStore.save(key, data[key]);
                    }
                }

                AdminUtils.showToast('Data imported successfully', 'success');
                setTimeout(() => location.reload(), 700);
            } catch (err) {
                console.error('Import error:', err);
                AdminUtils.showToast('Failed to import data: invalid file', 'error');
            }
        };
        input.click();
    }

    clearCache() {
        // Remove local cached copies only; server data (KV) is untouched.
        Object.entries(ADMIN_CONFIG.storage).forEach(([key, storageKey]) => {
            if (key === 'theme' || key === 'activity') return;
            try { localStorage.removeItem(storageKey); } catch (e) { /* ignore */ }
        });
        AdminUtils.showToast('Local cache cleared. Reloading latest data…', 'success');
        setTimeout(() => location.reload(), 700);
    }
}

// ============================================================================
// Dashboard Stats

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
        this.dataStore.subscribe('patrons', () => this.updateStats());
        this.dataStore.subscribe('events', () => this.updateStats());
        this.dataStore.subscribe('gallery', () => this.updateStats());
        this.dataStore.subscribe('pilotExam', () => this.updateStats());
        this.dataStore.subscribe('pastPapers', () => this.updateStats());
        this.updateStats();
    }

    updateStats() {
        const committee = this.dataStore.get('committee') || [];
        const patrons = this.dataStore.get('patrons') || [];
        const events = this.dataStore.get('events') || [];
        const gallery = this.dataStore.get('gallery') || [];
        const pilotExam = this.dataStore.get('pilotExam') || {};
        const pastPapers = this.dataStore.get('pastPapers') || {};

        // Count total past papers across all categories
        let totalPapers = 0;
        for (const category of Object.values(pastPapers)) {
            if (Array.isArray(category)) {
                totalPapers += category.length;
            }
        }

        document.getElementById('stat-committee').textContent = committee.length;
        document.getElementById('stat-events').textContent = events.length;
        document.getElementById('stat-gallery').textContent = gallery.length;
        document.getElementById('stat-results').textContent = Object.keys(pilotExam).length;
        // Add patron and past papers stats if elements exist
        const statPatrons = document.getElementById('stat-patrons');
        const statPapers = document.getElementById('stat-papers');
        if (statPatrons) statPatrons.textContent = patrons.length;
        if (statPapers) statPapers.textContent = totalPapers;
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
// Patrons Manager (Admin)
// ============================================================================
class PatronsManagerAdmin {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadData();
        this.dataStore.subscribe('patrons', () => this.loadData());
    }

    bindEvents() {
        document.getElementById('add-patron-btn')?.addEventListener('click', () => this.openModal());
        document.getElementById('patron-form')?.addEventListener('submit', (e) => this.savePatron(e));
    }

    loadData() {
        const patrons = this.dataStore.get('patrons') || [];
        this.renderPatrons(patrons);
    }

    renderPatrons(patrons) {
        const container = document.getElementById('patrons-list');
        if (!container) return;

        if (patrons.length === 0) {
            container.innerHTML = '<p class="empty-state">No patrons added yet. Click "Add Patron" to add one.</p>';
            return;
        }

        container.innerHTML = patrons.map(patron => `
            <div class="admin-list-item" data-id="${patron.id}">
                <div class="item-preview">
                    <div class="avatar avatar-sm" style="background-image: url('${AdminUtils.sanitizeHTML(patron.photo)}');">${patron.photo.includes('placeholder') ? patron.name.charAt(0) : ''}</div>
                </div>
                <div class="item-info">
                    <span class="item-name">${AdminUtils.sanitizeHTML(patron.name)}</span>
                    <span class="item-position">${AdminUtils.sanitizeHTML(patron.position)}</span>
                </div>
                <div class="item-actions">
                    <button class="btn-icon edit-btn" data-id="${patron.id}" aria-label="Edit ${AdminUtils.sanitizeHTML(patron.name)}"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
                    <button class="btn-icon delete-btn" data-id="${patron.id}" aria-label="Delete ${AdminUtils.sanitizeHTML(patron.name)}"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
                </div>
            </div>
        `).join('');

        // Bind edit/delete events
        container.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => this.openModal(btn.dataset.id));
        });
        container.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => this.deletePatron(btn.dataset.id));
        });
    }

    openModal(editId = null) {
        const modal = document.getElementById('patron-modal');
        const form = document.getElementById('patron-form');
        form.reset();
        document.getElementById('patron-id').value = '';
        document.getElementById('patron-preview').style.backgroundImage = '';

        if (editId) {
            const patrons = this.dataStore.get('patrons') || [];
            const patron = patrons.find(p => p.id === editId);
            if (patron) {
                document.getElementById('patron-id').value = patron.id;
                document.getElementById('patron-name').value = patron.name;
                document.getElementById('patron-position').value = patron.position;
                document.getElementById('patron-photo').value = patron.photo;
                document.getElementById('patron-preview').style.backgroundImage = `url('${patron.photo}')`;
                document.getElementById('patron-modal-title').textContent = 'Edit Patron';
            }
        } else {
            document.getElementById('patron-modal-title').textContent = 'Add Patron';
        }

        AdminUtils.showModal('patron-modal');
    }

    async savePatron(e) {
        e.preventDefault();
        const id = document.getElementById('patron-id').value;
        const name = document.getElementById('patron-name').value.trim();
        const position = document.getElementById('patron-position').value.trim();
        const photo = document.getElementById('patron-photo').value.trim() || '/assets/images/patron/placeholder.svg';

        if (!name || !position) {
            AdminUtils.showToast('Please fill in all required fields', 'error');
            return;
        }

        const patrons = this.dataStore.get('patrons') || [];

        if (id) {
            // Edit existing
            const index = patrons.findIndex(p => p.id === id);
            if (index !== -1) {
                patrons[index] = { ...patrons[index], name, position, photo };
            }
        } else {
            // Add new
            const newPatron = {
                id: AdminUtils.generateId(),
                name,
                position,
                photo
            };
            patrons.push(newPatron);
        }

        await this.dataStore.save('patrons', patrons);
        AdminUtils.hideModal('patron-modal');
        AdminUtils.showToast(id ? 'Patron updated' : 'Patron added', 'success');
    }

    async deletePatron(id) {
        const confirmed = await AdminUtils.confirmAction('Are you sure you want to delete this patron?');
        if (!confirmed) return;

        const patrons = (this.dataStore.get('patrons') || []).filter(p => p.id !== id);
        await this.dataStore.save('patrons', patrons);
        AdminUtils.showToast('Patron deleted', 'success');
    }
}

// ============================================================================
// Auditor Manager (Admin)
// ============================================================================
class AuditorManagerAdmin {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadData();
        this.dataStore.subscribe('auditor', () => this.loadData());
    }

    bindEvents() {
        document.getElementById('auditor-form')?.addEventListener('submit', (e) => this.saveAuditor(e));
    }

    loadData() {
        const auditor = this.dataStore.get('auditor');
        if (auditor) {
            document.getElementById('auditor-name').value = auditor.name || '';
            document.getElementById('auditor-position').value = auditor.position || '';
            document.getElementById('auditor-photo').value = auditor.photo || '';
            document.getElementById('auditor-preview').style.backgroundImage = `url('${auditor.photo}')`;
        }
    }

    async saveAuditor(e) {
        e.preventDefault();
        const name = document.getElementById('auditor-name').value.trim();
        const position = document.getElementById('auditor-position').value.trim();
        const photo = document.getElementById('auditor-photo').value.trim() || '/assets/images/committee/placeholder.svg';

        if (!name || !position) {
            AdminUtils.showToast('Please fill in all required fields', 'error');
            return;
        }

        const auditor = {
            id: 'aud-1',
            name,
            position,
            photo
        };

        await this.dataStore.save('auditor', auditor);
        AdminUtils.showToast('Auditor updated', 'success');
    }
}

// ============================================================================
// Vizhuthuhal Manager (Admin)
// ============================================================================
class VizhuthuhalManagerAdmin {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadData();
        this.dataStore.subscribe('vizhuthuhal', () => this.loadData());
    }

    bindEvents() {
        document.getElementById('vizhuthuhal-form')?.addEventListener('submit', (e) => this.saveVizhuthuhal(e));
    }

    loadData() {
        const data = this.dataStore.get('vizhuthuhal');
        if (data) {
            document.getElementById('vizhuthuhal-title').value = data.title || '';
            document.getElementById('vizhuthuhal-subtitle').value = data.subtitle || '';
            document.getElementById('vizhuthuhal-cover').value = data.coverImage || '';
            document.getElementById('vizhuthuhal-download-url').value = data.downloadUrl || '';
            document.getElementById('vizhuthuhal-download-text').value = data.downloadText || '';
        }
    }

    async saveVizhuthuhal(e) {
        e.preventDefault();
        const title = document.getElementById('vizhuthuhal-title').value.trim();
        const subtitle = document.getElementById('vizhuthuhal-subtitle').value.trim();
        const coverImage = document.getElementById('vizhuthuhal-cover').value.trim();
        const downloadUrl = document.getElementById('vizhuthuhal-download-url').value.trim();
        const downloadText = document.getElementById('vizhuthuhal-download-text').value.trim();

        if (!title) {
            AdminUtils.showToast('Please enter a title', 'error');
            return;
        }

        const data = {
            title,
            subtitle,
            coverImage: coverImage || '/assets/images/magazine-cover.svg',
            downloadUrl: downloadUrl || 'https://drive.google.com/drive/folders/1M9Naha--CE4kdcpD_5UbjW8R2kJRGe3W?usp=sharing',
            downloadText: downloadText || 'GET YOUR E-BOOK HERE'
        };

        await this.dataStore.save('vizhuthuhal', data);
        AdminUtils.showToast('Magazine settings updated', 'success');
    }
}

// ============================================================================
// Event Slide Manager (Admin)
// ============================================================================
class EventSlideManagerAdmin {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadData();
        this.dataStore.subscribe('eventSlide', () => this.loadData());
    }

    bindEvents() {
        document.getElementById('event-slide-form')?.addEventListener('submit', (e) => this.saveEventSlide(e));
    }

    loadData() {
        const data = this.dataStore.get('eventSlide');
        if (data) {
            document.getElementById('event-slide-title').value = data.title || '';
            document.getElementById('event-slide-description').value = data.description || '';
            document.getElementById('event-slide-image').value = data.image || '';
            document.getElementById('event-slide-cta-text').value = data.ctaText || '';
            document.getElementById('event-slide-cta-link').value = data.ctaLink || '';
            document.getElementById('event-slide-preview').style.backgroundImage = `url('${data.image}')`;
        }
    }

    async saveEventSlide(e) {
        e.preventDefault();
        const title = document.getElementById('event-slide-title').value.trim();
        const description = document.getElementById('event-slide-description').value.trim();
        const image = document.getElementById('event-slide-image').value.trim();
        const ctaText = document.getElementById('event-slide-cta-text').value.trim();
        const ctaLink = document.getElementById('event-slide-cta-link').value.trim();

        if (!title) {
            AdminUtils.showToast('Please enter a title', 'error');
            return;
        }

        const data = {
            title,
            description,
            image: image || '/assets/images/events/placeholder.svg',
            ctaText: ctaText || 'View All Events',
            ctaLink: ctaLink || '#events'
        };

        await this.dataStore.save('eventSlide', data);
        AdminUtils.showToast('Event slide updated', 'success');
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

        // Initialize AuthManager first (session is validated against the server)
        this.modules.auth = new AuthManager(this.dataStore);

        // Initialize other modules
        this.modules.theme = new ThemeManager();
        this.modules.sidebar = new SidebarManager();
        this.modules.content = new ContentManager(this.dataStore);
        this.modules.committee = new CommitteeManager(this.dataStore);
        this.modules.monitoringCommittee = new MonitoringCommitteeManager(this.dataStore);
        this.modules.patrons = new PatronsManagerAdmin(this.dataStore);
        this.modules.auditor = new AuditorManagerAdmin(this.dataStore);
        this.modules.vizhuthuhal = new VizhuthuhalManagerAdmin(this.dataStore);
        this.modules.eventSlide = new EventSlideManagerAdmin(this.dataStore);
        this.modules.events = new EventsManager(this.dataStore);
        this.modules.pilotExam = new PilotExamManager(this.dataStore);
        this.modules.settings = new SettingsManager(this.dataStore, this.modules.auth);
        this.modules.dashboard = new DashboardStats(this.dataStore);
        this.modules.activity = new ActivityFeed();

        // Update dashboard stats with new data sources
        this.modules.dashboard.dataStore.subscribe('patrons', () => this.modules.dashboard.updateStats());

        console.log('✅ TDUSA Admin Panel initialized with Credentials Auth');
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