/**
 * TDUSA - Main JavaScript Module
 * Premium website functionality with modern ES6+ patterns
 */

// ============================================================================
// Configuration & Constants
// ============================================================================
const CONFIG = {
    api: {
        contentApi: '/api/content',
        pilotExamEndpoint: '/data/pilot-exam-results.json',
        committeeEndpoint: '/data/committee.json',
        monitoringCommitteeEndpoint: '/data/monitoring-committee.json',
        eventsEndpoint: '/data/events.json',
        galleryEndpoint: '/data/gallery.json',
        contentEndpoint: '/data/content.json',
        pastPapersEndpoint: '/data/past-papers.json',
        patronsEndpoint: '/data/patrons.json',
        auditorEndpoint: '/data/auditor.json',
        vizhuthuhalEndpoint: '/data/vizhuthuhal.json',
        eventSlideEndpoint: '/data/event-slide.json'
    },
    storage: {
        theme: 'tdusa-theme',
        cookieConsent: 'tdusa-cookie-consent',
        pilotExamCache: 'tdusa-pilot-exam-cache',
        content: 'tdusa-content',
        committee: 'tdusa-committee',
        committeeYear: 'tdusa-committee-year',
        monitoringCommittee: 'tdusa-monitoringCommittee',
        events: 'tdusa-events',
        gallery: 'tdusa-gallery',
        pilotExam: 'tdusa-pilot-exam',
        pilotExamYear: 'tdusa-pilot-exam-year',
        pastPapers: 'tdusa-past-papers',
        patrons: 'tdusa-patrons',
        auditor: 'tdusa-auditor',
        vizhuthuhal: 'tdusa-vizhuthuhal',
        eventSlide: 'tdusa-event-slide'
    },
    defaultYear: String(new Date().getFullYear()),
    foundingYear: 1994,
    defaultData: {
    "content": {
        "hero": {
            "badge": "Non-Profit Organization · Est. 1994 · Trincomalee District",
            "title": "Trincomalee District<br>University Students'<br>Association",
            "subtitle": "Empowering youth from Trincomalee through education, leadership development, community engagement, and pilot exam preparation. Building bridges between university students and opportunities.",
            "btnPrimary": "Check Pilot Exam Results",
            "btnSecondary": "Why Join TDUSA",
            "stats": [
                {
                    "label": "Active Members",
                    "value": "800+"
                },
                {
                    "label": "Annual Events",
                    "value": "25+"
                },
                {
                    "label": "Universities",
                    "value": "15+"
                },
                {
                    "label": "Years of Service",
                    "value": "33+"
                }
            ]
        },
        "about": {
            "title": "Empowering Trincomalee's University Students",
            "description": "TDUSA is a non-profit organization dedicated to uniting and empowering university students from Trincomalee District, Sri Lanka. Since our establishment, we have been bridging gaps and creating opportunities for students across the district.",
            "mission": "To create a vibrant community where every university student from Trincomalee District can access quality education resources, leadership opportunities, and a supportive network that extends beyond graduation.",
            "activities": [
                "Pilot Exam Support: Conduct pilot exams and publish results for A/L students",
                "O/L Seminar Series: Weekend seminars for rural schools before the O/L examination",
                "Vizhithiru: Teaching sessions for Grade 10 and 11 students in rural schools",
                "Community Service: Blood donation camps, environmental drives, and social services",
                "Cultural Events: Pongal Vizha, Kurunahai Ula, and annual get-togethers",
                "Vizhuthugal: Financial support for students facing hardship"
            ],
            "values": [
                {
                    "icon": "heart",
                    "title": "Compassion",
                    "description": "We care deeply about every student's journey and well-being"
                },
                {
                    "icon": "award",
                    "title": "Excellence",
                    "description": "Striving for the highest standards in everything we do"
                },
                {
                    "icon": "users",
                    "title": "Community",
                    "description": "Building lasting connections that span generations"
                },
                {
                    "icon": "zap",
                    "title": "Innovation",
                    "description": "Embracing new ideas to solve old challenges"
                }
            ]
        },
        "contact": {
            "address": "Town Hall Premises\nDockyard Road\nTrincomalee\nSri Lanka",
            "phones": [
                "+94 76 007 5370"
            ],
            "emails": [
                "tdusa.sl@gmail.com"
            ],
            "mapUrl": "https://www.google.com/maps?q=8.5712288,81.2377209&z=17&output=embed",
            "mapLink": "https://maps.app.goo.gl/nvcgFwdAEyVY4iTo8"
        },
        "pilotExam": {
            "year": "2025"
        }
    },
    "committee": [
        {
            "id": "president-2025",
            "positionId": "president",
            "name": "S.Vishagan",
            "position": "President",
            "title": "President",
            "photo": "/assets/images/committee/vishagan.png",
            "year": "2025"
        },
        {
            "id": "secretary-2025",
            "positionId": "secretary",
            "name": "S.Braveena",
            "position": "Secretary",
            "title": "Secretary",
            "photo": "/assets/images/committee/braveen.png",
            "year": "2025"
        },
        {
            "id": "treasurer-2025",
            "positionId": "treasurer",
            "name": "N.Santhosh",
            "position": "Treasurer",
            "title": "Treasurer",
            "photo": "/assets/images/committee/santhosh.png",
            "year": "2025"
        },
        {
            "id": "vice-president-2025",
            "positionId": "vice-president",
            "name": "U.Sangeetha",
            "position": "Vice President",
            "title": "Vice President",
            "photo": "/assets/images/committee/sangeetha.png",
            "year": "2025"
        },
        {
            "id": "joint-secretary-2025",
            "positionId": "joint-secretary",
            "name": "Y.Divejikan",
            "position": "Joint Secretary",
            "title": "Joint Secretary",
            "photo": "/assets/images/committee/divejikan.png",
            "year": "2025"
        },
        {
            "id": "editor-2025",
            "positionId": "editor",
            "name": "K.Sriyathurshan",
            "position": "Editor",
            "title": "Editor",
            "photo": "/assets/images/committee/sriyathurshan.png",
            "year": "2025"
        },
        {
            "id": "editor-2-2025",
            "positionId": "editor-2",
            "name": "K.Sathursan",
            "position": "Editor",
            "title": "Editor",
            "photo": "/assets/images/committee/sathurshan.png",
            "year": "2025"
        },
        {
            "id": "member-2025",
            "positionId": "member",
            "name": "P.Dusheepan",
            "position": "Member",
            "title": "Member",
            "photo": "/assets/images/committee/dusheepan.png",
            "year": "2025"
        },
        {
            "id": "member-2-2025",
            "positionId": "member-2",
            "name": "S.Harini",
            "position": "Member",
            "title": "Member",
            "photo": "/assets/images/committee/harini.png",
            "year": "2025"
        },
        {
            "id": "member-3-2025",
            "positionId": "member-3",
            "name": "P.Lenin",
            "position": "Member",
            "title": "Member",
            "photo": "/assets/images/committee/lenin.png",
            "year": "2025"
        },
        {
            "id": "member-4-2025",
            "positionId": "member-4",
            "name": "G.Gohethan",
            "position": "Member",
            "title": "Member",
            "photo": "/assets/images/committee/gohethan.png",
            "year": "2025"
        },
        {
            "id": "mutur-east-2025",
            "positionId": "mutur-east",
            "name": "S.Umsuthan",
            "position": "Mutur East",
            "title": "Mutur East",
            "photo": "/assets/images/committee/umasuthan.png",
            "year": "2025"
        },
        {
            "id": "mutur-west-2025",
            "positionId": "mutur-west",
            "name": "S.Vaikunthan",
            "position": "Mutur West",
            "title": "Mutur West",
            "photo": "/assets/images/committee/vaikunthan.png",
            "year": "2025"
        }
    ],
    "monitoringCommittee": [
        {
            "id": "mc-1-2025",
            "positionId": "mc-1",
            "position": "Monitoring Committee Member 1",
            "title": "Monitoring Committee Member 1",
            "category": "monitoring",
            "type": "monitoring",
            "name": "Dr.A.Saravanabavan",
            "photo": "/assets/images/patron/mon1.jpg",
            "year": "2025",
            "visible": true
        },
        {
            "id": "mc-2-2025",
            "positionId": "mc-2",
            "position": "Monitoring Committee Member 2",
            "title": "Monitoring Committee Member 2",
            "category": "monitoring",
            "type": "monitoring",
            "name": "Mr.Sivarooban",
            "photo": "/assets/images/patron/mon2.jpg",
            "year": "2025",
            "visible": true
        },
        {
            "id": "mc-3-2025",
            "positionId": "mc-3",
            "position": "Monitoring Committee Member 3",
            "title": "Monitoring Committee Member 3",
            "category": "monitoring",
            "type": "monitoring",
            "name": "Mr.C.Thuvaragan",
            "photo": "/assets/images/committee/placeholder.svg",
            "year": "2025",
            "visible": true
        },
        {
            "id": "mc-4-2025",
            "positionId": "mc-4",
            "position": "Monitoring Committee Member 4",
            "title": "Monitoring Committee Member 4",
            "category": "monitoring",
            "type": "monitoring",
            "name": "Dr.Ganesh Vasantharaja",
            "photo": "/assets/images/patron/mon4.jpg",
            "year": "2025",
            "visible": true
        },
        {
            "id": "mc-5-2025",
            "positionId": "mc-5",
            "position": "Monitoring Committee Member 5",
            "title": "Monitoring Committee Member 5",
            "category": "monitoring",
            "type": "monitoring",
            "name": "Mr.Nesatharshan",
            "photo": "/assets/images/patron/mon5.jpg",
            "year": "2025",
            "visible": true
        },
        {
            "id": "mc-6-2025",
            "positionId": "mc-6",
            "position": "Monitoring Committee Member 6",
            "title": "Monitoring Committee Member 6",
            "category": "monitoring",
            "type": "monitoring",
            "name": "Mr.Araniyan Sivanesarajah",
            "photo": "/assets/images/patron/mon6.jpg",
            "year": "2025",
            "visible": true
        },
        {
            "id": "mc-7-2025",
            "positionId": "mc-7",
            "position": "Monitoring Committee Member 7",
            "title": "Monitoring Committee Member 7",
            "category": "monitoring",
            "type": "monitoring",
            "name": "Mrs.Saranya Sutharsan",
            "photo": "/assets/images/patron/mon7.jpg",
            "year": "2025",
            "visible": true
        },
        {
            "id": "mc-8-2025",
            "positionId": "mc-8",
            "position": "Monitoring Committee Member 8",
            "title": "Monitoring Committee Member 8",
            "category": "monitoring",
            "type": "monitoring",
            "name": "Mr.Bharathinathan",
            "photo": "/assets/images/committee/placeholder.svg",
            "year": "2025",
            "visible": true
        },
        {
            "id": "mc-9-2025",
            "positionId": "mc-9",
            "position": "Monitoring Committee Member 9",
            "title": "Monitoring Committee Member 9",
            "category": "monitoring",
            "type": "monitoring",
            "name": "Mr.Sritharan",
            "photo": "/assets/images/committee/placeholder.svg",
            "year": "2025",
            "visible": true
        }
    ],
    "patrons": [
        {
            "id": "p1",
            "name": "Mr.M.Rajaretnam",
            "position": "Patron",
            "photo": "/assets/images/patron/patron1.jpg"
        },
        {
            "id": "p2",
            "name": "Dr.R.Ratnaranjith",
            "position": "Patron",
            "photo": "/assets/images/patron/patron2.jpg"
        }
    ],
    "auditor": {
        "id": "aud-1",
        "name": "Mr.Pratheepan",
        "position": "Auditor",
        "photo": "/assets/images/patron/auditor.jpg"
    },
    "vizhuthuhal": {
        "title": "THIGAZHOZHI",
        "subtitle": "TDUSA's Annual Magazine - A collection of memories, achievements, and student voices",
        "coverImage": "/assets/images/magazine-cover.svg",
        "downloadUrl": "https://drive.google.com/drive/folders/1M9Naha--CE4kdcpD_5UbjW8R2kJRGe3W?usp=sharing",
        "downloadText": "GET YOUR E-BOOK HERE"
    },
    "eventSlide": {
        "title": "Upcoming Event",
        "description": "Stay tuned for our next major event. We're planning something exciting for the TDUSA community!",
        "image": "/assets/images/events/pilot-exam-2025.jpg",
        "ctaText": "View All Events",
        "ctaLink": "#events"
    },
    "pastPapers": {
        "maths-bio": [
            {
                "id": "maths-bio-1",
                "title": "Maths & Bio Past Papers",
                "year": "All years",
                "url": "https://drive.google.com/drive/folders/1ne2TmxnNiB7fgSJ_o0kJO3ED_MBiVl1w?usp=drive_link",
                "subject": "Biology & Mathematics",
                "driveFolder": true
            }
        ],
        "commerce": [
            {
                "id": "commerce-1",
                "title": "Commerce Past Papers",
                "year": "All years",
                "url": "https://drive.google.com/drive/folders/1N5CwKS5Up-oHfCwzNxlBr_GBHkIN_2f-?usp=sharing",
                "subject": "Commerce",
                "driveFolder": true
            }
        ],
        "arts": [
            {
                "id": "arts-1",
                "title": "Arts Past Papers",
                "year": "All years",
                "url": "https://drive.google.com/drive/folders/1o2X5kIcM_1Xe8bo9s5lD75x7pn_iqH4B?usp=share_link",
                "subject": "Arts",
                "driveFolder": true
            }
        ],
        "technology": [
            {
                "id": "tech-1",
                "title": "Technology Past Papers",
                "year": "All years",
                "url": "https://drive.google.com/drive/folders/1XJvGB0H_vkoGpLz9yN8aZG0JXTunqVbY?usp=share_link",
                "subject": "Bio & Engineering Technology",
                "driveFolder": true
            }
        ]
    },
    "events": [],
    "gallery": [],
    "pilotExam": {}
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
        color: '#16a34a',
        icon: 'dna'
    },
    Maths: {
        name: 'Physical Science',
        subjects: ['Mathematics', 'Physics', 'Chemistry', 'ICT'],
        color: '#0553f1',
        icon: 'atom'
    },
    Commerce: {
        name: 'Commerce',
        subjects: ['Business Studies', 'Accounting', 'Economics', 'ICT'],
        color: '#ea580c',
        icon: 'chart'
    },
    BioTechnology: {
        name: 'Bio Technology',
        subjects: ['Bio Technology', 'ICT', 'Science for Technology', 'Agriculture', 'Geography'],
        color: '#7c3aed',
        icon: 'flask'
    },
    ETechnology: {
        name: 'Engineering Technology',
        subjects: ['Engineering Technology', 'ICT', 'Science for Technology', 'Agriculture'],
        color: '#dc2626',
        icon: 'cog'
    },
    Arts: {
        name: 'Arts',
        subjects: ['Tamil', 'Geography', 'Hindu Culture', 'Media', 'ICT', 'Economics'],
        color: '#db2777',
        icon: 'palette'
    }
};

// Display labels for subject keys used in the real pilot exam result data
const SUBJECT_LABELS = {
    Biology: 'Biology',
    Physics: 'Physics',
    Chemistry: 'Chemistry',
    Mathematics: 'Mathematics',
    'I.C.T': 'ICT',
    ICT: 'ICT',
    BusinessStudies: 'Business Studies',
    Accounting: 'Accounting',
    Economics: 'Economics',
    Tamil: 'Tamil',
    Geography: 'Geography',
    HCulture: 'Hindu Culture',
    Media: 'Media',
    Etech: 'Engineering Technology',
    Btech: 'Bio Technology',
    SFT: 'Science for Technology',
    Agriculture: 'Agriculture',
    Option: 'Option'
};

// ============================================================================
// Site Data (server KV via /api/content -> static JSON -> localStorage -> embedded)
// ============================================================================
const SiteData = {
    _hydratePromise: null,
    _server: {},
    _kv: false,
    _listenersBound: false,
    _storageKeys: {
        content: 'tdusa-content',
        committee: 'tdusa-committee',
        committeeYear: 'tdusa-committee-year',
        monitoringCommittee: 'tdusa-monitoringCommittee',
        events: 'tdusa-events',
        gallery: 'tdusa-gallery',
        pilotExam: 'tdusa-pilot-exam',
        pilotExamYear: 'tdusa-pilot-exam-year',
        pastPapers: 'tdusa-past-papers',
        patrons: 'tdusa-patrons',
        auditor: 'tdusa-auditor',
        vizhuthuhal: 'tdusa-vizhuthuhal',
        eventSlide: 'tdusa-event-slide'
    },
    _yearKeys: ['committeeYear', 'pilotExamYear'],

    hydrate() {
        if (this._hydratePromise) return this._hydratePromise;
        this._hydratePromise = (async () => {
            try {
                const res = await fetch(CONFIG.api.contentApi, { cache: 'no-store', credentials: 'same-origin' });
                if (res.ok) {
                    const payload = await res.json();
                    if (payload && payload.data && typeof payload.data === 'object') {
                        this._server = payload.data;
                    }
                    this._kv = !!(payload && payload.kv);
                }
            } catch (e) {
                console.warn('Server content API unavailable, using static data files.');
            }

            // Refresh the local cache with values saved on the server
            Object.entries(this._storageKeys).forEach(([key, storageKey]) => {
                if (Object.prototype.hasOwnProperty.call(this._server, key)) {
                    try {
                        localStorage.setItem(
                            storageKey,
                            this._yearKeys.includes(key)
                                ? String(this._server[key])
                                : JSON.stringify(this._server[key])
                        );
                    } catch (e) { /* ignore quota errors */ }
                }
            });

            this.bindLiveUpdates();
            return this._server;
        })();
        return this._hydratePromise;
    },

    bindLiveUpdates() {
        if (this._listenersBound) return;
        this._listenersBound = true;

        // Same-origin admin panel saves broadcast the new value immediately
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => this.applyBroadcast(event.data);
            }
        } catch (e) { /* ignore */ }

        // Other tabs/tab reloads receive storage events
        window.addEventListener('storage', (e) => {
            if (!e.key) return;
            const entry = Object.entries(this._storageKeys).find(([, storageKey]) => storageKey === e.key);
            if (!entry) return;
            const key = entry[0];
            try {
                if (e.newValue === null) {
                    delete this._server[key];
                } else {
                    this._server[key] = this._yearKeys.includes(key) ? e.newValue : JSON.parse(e.newValue);
                }
            } catch (e2) { /* ignore malformed cache values */ }
            this.applyServiceYears();
        });
    },

    applyBroadcast(msg) {
        if (!msg || !msg.key || !Object.prototype.hasOwnProperty.call(msg, 'value')) return;
        this._server[msg.key] = msg.value;
        const storageKey = this._storageKeys[msg.key];
        if (storageKey) {
            try {
                localStorage.setItem(
                    storageKey,
                    this._yearKeys.includes(msg.key) ? String(msg.value) : JSON.stringify(msg.value)
                );
            } catch (e) { /* ignore quota errors */ }
        }
        this.applyServiceYears();
    },

    hasServerKey(key) {
        return Object.prototype.hasOwnProperty.call(this._server, key);
    },

    getYear(key, storageKey, fallback = CONFIG.defaultYear) {
        if (this.hasServerKey(key)) {
            const val = String(this._server[key] ?? '').trim();
            if (/^\d{4}$/.test(val)) return val;
        }
        try {
            const cached = (localStorage.getItem(storageKey) || '').trim();
            if (/^\d{4}$/.test(cached)) return cached;
        } catch (e) { /* ignore */ }
        return fallback;
    },

    getCommitteeYear() {
        const year = parseInt(this.getYear('committeeYear', this._storageKeys.committeeYear, CONFIG.defaultYear), 10);
        return Number.isFinite(year) ? year : new Date().getFullYear();
    },

    // TDUSA was founded in 1994; count inclusively (2026 = 33 years of service).
    getServiceYears(year = this.getCommitteeYear()) {
        const y = parseInt(year, 10);
        if (!Number.isFinite(y)) return Math.max(0, new Date().getFullYear() - CONFIG.foundingYear + 1);
        return Math.max(0, y - CONFIG.foundingYear + 1);
    },

    applyServiceYears() {
        if (typeof document === 'undefined') return;
        const years = this.getServiceYears();
        document.querySelectorAll('[data-service-years]').forEach(el => {
            el.textContent = String(years);
        });
        document.querySelectorAll('[data-service-years-plus]').forEach(el => {
            el.textContent = `${years}+`;
        });
        document.querySelectorAll('[data-service-years-stat]').forEach(el => {
            el.dataset.count = String(years);
            el.dataset.suffix = el.dataset.suffix || '+';
            el.textContent = `${years}${el.dataset.suffix}`;
        });
    },

    async load(key, { url, storageKey, fallback } = {}) {
        await this.hydrate();

        // 1. Server KV value (edited in the admin panel)
        if (this.hasServerKey(key)) {
            return this._server[key];
        }

        // 2. Static JSON file shipped with the site
        if (url) {
            try {
                const res = await fetch(url, { cache: 'no-store' });
                if (res.ok) return await res.json();
            } catch (e) { /* network error, continue */ }
        }

        // 3. Local browser cache
        if (storageKey) {
            try {
                const stored = localStorage.getItem(storageKey);
                if (stored && stored !== 'undefined') return JSON.parse(stored);
            } catch (e) { /* ignore invalid cache */ }
        }

        // 4. Embedded defaults
        return fallback;
    }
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
    animateNumber(element, target, duration = 2000, suffix = '') {
        const start = 0;
        const startTime = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            const current = Math.floor(start + (target - start) * eased);

            element.textContent = current.toLocaleString() + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target.toLocaleString() + suffix;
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
        div.textContent = str == null ? '' : String(str);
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
        toast.setAttribute('role', type === 'error' ? 'alert' : 'status');
        toast.innerHTML = `
            <span class="toast-icon" aria-hidden="true">${icons[type]}</span>
            <div class="toast-content"><strong class="toast-title">${Utils.sanitizeHTML(message)}</strong></div>
            <button type="button" class="toast-close" aria-label="Dismiss notification">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            </button>
        `;

        container.appendChild(toast);

        let removed = false;
        let autoTimer = null;
        const removeToast = () => {
            if (removed) return;
            removed = true;
            if (autoTimer) clearTimeout(autoTimer);
            // The CSS uses the `.removing` class for the exit animation.
            toast.classList.add('removing');
            let finished = false;
            const finish = () => {
                if (finished) return;
                finished = true;
                toast.remove();
            };
            toast.addEventListener('animationend', finish, { once: true });
            // Fallback in case animations are disabled or never fire.
            setTimeout(finish, 350);
        };

        toast.querySelector('.toast-close').addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            removeToast();
        });
        autoTimer = setTimeout(removeToast, duration);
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

        // Close when clicking outside the menu
        document.addEventListener('click', (e) => {
            if (!this.isOpen) return;
            if (this.navToggle?.contains(e.target) || this.navMenu?.contains(e.target)) return;
            this.close();
        });

        // Close when resizing to desktop layout
        window.addEventListener('resize', () => {
            if (this.isOpen && window.innerWidth > 960) this.close();
        });

        // Scroll handling: schedule one update per animation frame and stay passive.
        this._scrollTicking = false;
        window.addEventListener('scroll', () => {
            if (this._scrollTicking) return;
            this._scrollTicking = true;
            requestAnimationFrame(() => {
                this._scrollTicking = false;
                this.handleScroll();
            });
        }, { passive: true });
    }

    toggle() {
        this.isOpen ? this.close() : this.open();
    }

    open() {
        this.isOpen = true;
        this.navToggle.setAttribute('aria-expanded', 'true');
        this.navMenu.classList.add('open');
        this.navBackdrop?.classList.add('visible');
    }

    close() {
        this.isOpen = false;
        this.navToggle.setAttribute('aria-expanded', 'false');
        this.navMenu.classList.remove('open');
        this.navBackdrop?.classList.remove('visible');
    }

    handleScroll() {
        const scrollY = window.scrollY;

        // Header scrolled state
        if (this.header) {
            this.header.classList.toggle('scrolled', scrollY > 20);
        }

        // Keep header visible while the mobile menu is open
        if (this.isOpen) {
            this._setHeaderHidden(false);
            this.lastScrollY = scrollY;
            return;
        }

        // Hide/show header on scroll (only touch the DOM when the state changes)
        const shouldHide = scrollY > this.lastScrollY + 4 && scrollY > 120;
        const shouldShow = scrollY < this.lastScrollY - 4 || scrollY <= 120;
        if (shouldHide) this._setHeaderHidden(true);
        else if (shouldShow) this._setHeaderHidden(false);

        this.lastScrollY = scrollY;
    }

    _setHeaderHidden(hidden) {
        if (!this.header || this._headerHidden === hidden) return;
        this._headerHidden = hidden;
        this.header.style.transform = hidden ? 'translateY(-100%)' : 'translateY(0)';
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

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({
            top: targetPosition,
            behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });

        // Update URL without scrolling
        try { history.pushState(null, null, href); } catch (e) { /* ignore */ }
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

        // Watch for dynamically added elements (e.g., committee members rendered after data load).
        // Added nodes are batched into one animation frame so large renders don't thrash the observer.
        let pending = [];
        let scheduled = false;
        const flush = () => {
            scheduled = false;
            const nodes = pending;
            pending = [];
            nodes.forEach(node => {
                if (!node.isConnected) return;
                if (node.matches && node.matches('[data-animate]')) this.observer.observe(node);
                node.querySelectorAll?.('[data-animate]').forEach(el => this.observer.observe(el));
            });
        };
        this.mutationObserver = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === Node.ELEMENT_NODE) pending.push(node);
                });
            });
            if (pending.length && !scheduled) {
                scheduled = true;
                requestAnimationFrame(flush);
            }
        });

        this.mutationObserver.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
}

// ============================================================================
// Committee Manager
// Shows the current executive year plus the two previous years.
// The default / initially selected year is always the current executive year.
// ============================================================================
class CommitteeManager {
    constructor() {
        this.tabsContainer = document.querySelector('[data-committee-tabs]');
        this.panelsContainer = document.querySelector('[data-committee-panels]');
        this.currentYear = this.getCurrentYear();
        this.selectedYear = this.currentYear;
        this.hasUserSelection = false;
        this.data = null;
        this.init();
    }

    getCurrentYear() {
        return SiteData.getYear('committeeYear', CONFIG.storage.committeeYear, CONFIG.defaultYear);
    }

    getYearWindow(currentYear = this.currentYear) {
        const year = parseInt(currentYear, 10);
        if (isNaN(year)) return [];
        return [year - 2, year - 1, year].map(String);
    }

    getEmbeddedData() {
        return CONFIG.defaultData.committee;
    }

    async init() {
        this.ensureMarkup();
        this.bindTabs();
        await this.loadData();
        this.renderAll();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === CONFIG.storage.committee || e.key === CONFIG.storage.committeeYear) {
                this.reload();
            }
            if (e.key && e.key.startsWith('tdusa-visibility-')) {
                this.renderAll();
            }
        });
        // Listen for BroadcastChannel messages from admin panel
        this.setupBroadcastListener();
    }

    ensureMarkup() {
        if (this.tabsContainer && this.panelsContainer) return;
        // Fallback for cached/older HTML: build the dynamic tab + panel structure in place.
        const section = document.querySelector('#structure .structure-section:not(.monitoring-committee-section)')
            || document.querySelector('#structure .structure-section');
        if (!section) return;
        section.querySelectorAll('.committee-tabs, .committee-grid, .committee-panels').forEach(el => el.remove());
        const tabs = document.createElement('div');
        tabs.className = 'committee-tabs';
        tabs.setAttribute('role', 'tablist');
        tabs.setAttribute('aria-label', 'Committee years');
        tabs.style.marginBottom = '1.5rem';
        tabs.setAttribute('data-committee-tabs', '');
        const panels = document.createElement('div');
        panels.className = 'committee-panels';
        panels.setAttribute('data-committee-panels', '');
        const header = section.querySelector('.structure-header');
        if (header) {
            header.insertAdjacentElement('afterend', tabs);
            tabs.insertAdjacentElement('afterend', panels);
        } else {
            section.append(tabs, panels);
        }
        this.tabsContainer = tabs;
        this.panelsContainer = panels;
    }

    bindTabs() {
        if (!this.tabsContainer || this.tabsContainer.dataset.bound === 'true') return;
        this.tabsContainer.dataset.bound = 'true';
        this.tabsContainer.addEventListener('click', (e) => {
            const tab = e.target.closest('.committee-tab[data-year]');
            if (!tab) return;
            this.selectYear(tab.dataset.year);
        });
        this.tabsContainer.addEventListener('keydown', (e) => {
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
            const tabs = Array.from(this.tabsContainer.querySelectorAll('.committee-tab[data-year]'));
            if (!tabs.length) return;
            const currentIndex = tabs.indexOf(document.activeElement);
            let nextIndex = currentIndex;
            if (e.key === 'Home') nextIndex = 0;
            else if (e.key === 'End') nextIndex = tabs.length - 1;
            else if (e.key === 'ArrowRight') nextIndex = (currentIndex + 1 + tabs.length) % tabs.length;
            else nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
            e.preventDefault();
            tabs[nextIndex].focus();
            this.selectYear(tabs[nextIndex].dataset.year);
        });
    }

    async reload() {
        const previousYear = this.currentYear;
        this.currentYear = this.getCurrentYear();
        // A changed committee year always resets the default panel to the new current year.
        if (previousYear !== this.currentYear || !this.getYearWindow().includes(this.selectedYear)) {
            this.hasUserSelection = false;
            this.selectedYear = this.currentYear;
        }
        await this.loadData();
        this.renderAll();
    }

    setupBroadcastListener() {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => {
                    const msg = event.data || {};
                    const { key } = msg;
                    SiteData.applyBroadcast(msg);
                    if (key === 'committee' || key === 'committeeYear') {
                        this.reload();
                    } else if (key && (key.startsWith('visibility') || key === 'tdusa-visibility-committee')) {
                        this.renderAll();
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    async loadData() {
        const rawData = await SiteData.load('committee', {
            url: CONFIG.api.committeeEndpoint,
            storageKey: CONFIG.storage.committee,
            fallback: this.getEmbeddedData()
        });
        this.data = this.groupCommitteeByYear(rawData);
    }

    groupCommitteeByYear(members) {
        // Handle both formats: flat array or already grouped
        if (!Array.isArray(members)) return members || {};

        const grouped = {};
        members.forEach(member => {
            const year = String(member.year || CONFIG.defaultYear);
            const normalizedMember = {
                ...member,
                position: member.position || member.title || member.positionId || 'Member',
                id: member.id || `${(member.positionId || member.position || 'member').toLowerCase().replace(/\s+/g, '-')}-${year}`
            };
            if (!grouped[year]) grouped[year] = [];
            grouped[year].push(normalizedMember);
        });
        return grouped;
    }

    getVisibleMembers(year) {
        const members = (this.data && this.data[year]) || [];
        const visibility = this.getVisibility('committee', {});
        // Never publish placeholder rows that only have a photo and no name yet.
        return members.filter(member => visibility[member.id] !== false && String(member.name || '').trim() !== '');
    }

    getDisplayYears() {
        // Always show the rolling window: current year + previous two years.
        // The current year is selected by default; older years drop off automatically.
        return this.getYearWindow();
    }

    selectYear(year) {
        if (!this.getDisplayYears().includes(year)) return;
        this.selectedYear = year;
        this.hasUserSelection = true;
        this.syncTabs();
        this.syncPanels();
    }

    renderAll() {
        this.currentYear = this.getCurrentYear();
        const displayYears = this.getDisplayYears();
        // Default to the current year until the visitor explicitly opens another year.
        if (!this.hasUserSelection || !displayYears.includes(this.selectedYear)) {
            this.selectedYear = displayYears.includes(this.currentYear)
                ? this.currentYear
                : (displayYears[displayYears.length - 1] || this.currentYear);
        }

        // Update year display elements if they exist
        document.querySelectorAll('[data-committee-year], [data-committee-year-nav], [data-committee-year-footer]')
            .forEach(el => { el.textContent = this.currentYear; });
        SiteData.applyServiceYears();

        this.renderTabs(displayYears);
        this.renderPanels(displayYears);
    }

    renderTabs(years) {
        if (!this.tabsContainer) return;
        this.tabsContainer.innerHTML = years.map(year => {
            const isActive = year === this.selectedYear;
            return `<button class="committee-tab${isActive ? ' active' : ''}" type="button" role="tab"
                id="tab-exec-${year}" aria-selected="${isActive}" aria-controls="panel-exec-${year}"
                data-year="${year}" tabindex="${isActive ? '0' : '-1'}">${Utils.sanitizeHTML(year)}</button>`;
        }).join('');
    }

    renderPanels(years) {
        if (!this.panelsContainer) return;
        this.panelsContainer.innerHTML = years.map(year => {
            const isActive = year === this.selectedYear;
            return `<div class="committee-grid" role="tabpanel" id="panel-exec-${year}"
                aria-labelledby="tab-exec-${year}" data-committee-year-panel="${year}"${isActive ? '' : ' hidden'}></div>`;
        }).join('');
        years.forEach(year => {
            const panel = this.panelsContainer.querySelector(`[data-committee-year-panel="${year}"]`);
            this.renderMembers(panel, this.getVisibleMembers(year), year);
        });
    }

    syncTabs() {
        if (!this.tabsContainer) return;
        this.tabsContainer.querySelectorAll('.committee-tab[data-year]').forEach(tab => {
            const isActive = tab.dataset.year === this.selectedYear;
            tab.classList.toggle('active', isActive);
            tab.setAttribute('aria-selected', String(isActive));
            tab.tabIndex = isActive ? 0 : -1;
        });
    }

    syncPanels() {
        if (!this.panelsContainer) return;
        this.panelsContainer.querySelectorAll('[data-committee-year-panel]').forEach(panel => {
            panel.hidden = panel.dataset.committeeYearPanel !== this.selectedYear;
        });
    }

    renderMembers(targetContainer, members, year) {
        if (!targetContainer) return;

        if (!members.length) {
            targetContainer.innerHTML = `
                <div class="committee-empty" style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--color-text-muted);">
                    <svg viewBox="0 0 24 24" width="64" height="64" style="margin: 0 auto 1rem; opacity: 0.3;" aria-hidden="true"><path fill="currentColor" d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
                    <h3>No committee members for ${Utils.sanitizeHTML(String(year))}</h3>
                    <p>Members for this year will be listed here once added.</p>
                </div>
            `;
            return;
        }

        targetContainer.innerHTML = members.map((member, index) => {
            const photoUrl = Utils.sanitizeHTML(member.photo || '/assets/images/committee/placeholder.svg');
            const isPlaceholder = photoUrl.includes('placeholder');
            const initial = member.name ? member.name.charAt(0).toUpperCase() : '?';

            return `
            <article class="committee-member" data-position-id="${Utils.sanitizeHTML(String(member.positionId || member.id || ''))}" data-animate="fade-up" style="--reveal-delay: ${Math.min(index, 10) * 60}ms">
                <div class="member-avatar avatar avatar-lg avatar-ring">
                    <img src="${photoUrl}"
                         alt="${Utils.sanitizeHTML(member.name)}"
                         loading="lazy"
                         decoding="async"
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
// The monitoring committee follows the current executive year only.
// There is a single panel with no year tabs.
// ============================================================================
class MonitoringCommitteeManager {
    constructor() {
        this.container = this.findContainer();
        this.currentYear = this.getCurrentYear();
        this.data = null;
        this.init();
    }

    getCurrentYear() {
        return SiteData.getYear('committeeYear', CONFIG.storage.committeeYear, CONFIG.defaultYear);
    }

    findContainer() {
        return document.querySelector('[data-monitoring-container]')
            || document.querySelector('.monitoring-committee-section .committee-grid');
    }

    ensureContainer() {
        if (this.container) return this.container;
        const section = document.querySelector('.monitoring-committee-section');
        if (!section) return null;
        section.querySelectorAll('.committee-tabs, .committee-grid').forEach(el => el.remove());
        const container = document.createElement('div');
        container.className = 'committee-grid';
        container.setAttribute('role', 'tabpanel');
        container.setAttribute('data-monitoring-container', '');
        container.setAttribute('aria-label', 'Monitoring Committee');
        const header = section.querySelector('.structure-header');
        if (header) header.insertAdjacentElement('afterend', container);
        else section.appendChild(container);
        this.container = container;
        return container;
    }

    async init() {
        this.ensureContainer();
        await this.loadData();
        this.render();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === CONFIG.storage.monitoringCommittee || e.key === CONFIG.storage.committeeYear) {
                this.reload();
            }
        });
        // Listen for BroadcastChannel messages from admin panel
        this.setupBroadcastListener();
    }

    setupBroadcastListener() {
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('tdusa-data-sync');
                channel.onmessage = (event) => {
                    const msg = event.data || {};
                    const { key } = msg;
                    SiteData.applyBroadcast(msg);
                    if (key === 'monitoringCommittee' || key === 'committeeYear') {
                        this.reload();
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    async reload() {
        this.currentYear = this.getCurrentYear();
        await this.loadData();
        this.render();
    }

    async loadData() {
        const rawData = await SiteData.load('monitoringCommittee', {
            url: CONFIG.api.monitoringCommitteeEndpoint,
            storageKey: CONFIG.storage.monitoringCommittee,
            fallback: this.getEmbeddedData()
        });
        this.currentYear = this.getCurrentYear();
        this.data = this.normalizeMembers(rawData);
    }

    getEmbeddedData() {
        return CONFIG.defaultData.monitoringCommittee;
    }

    normalizeMembers(members) {
        if (!Array.isArray(members)) return [];
        // Legacy data may contain duplicate rows for multiple years. Keep one row per position
        // and always treat it as belonging to the current executive year.
        const byPosition = new Map();
        members.forEach((member, index) => {
            if (!member || typeof member !== 'object') return;
            const positionId = member.positionId || member.id || `member-${index}`;
            const isAuditor = member.type === 'auditor' || member.positionId === 'auditor';
            byPosition.set(positionId, {
                ...member,
                position: member.position || member.title || member.positionId || 'Member',
                type: isAuditor ? 'auditor' : 'monitoring',
                id: member.id || `${(member.positionId || member.position || 'member').toLowerCase().replace(/\s+/g, '-')}`,
                year: String(this.currentYear)
            });
        });
        return Array.from(byPosition.values());
    }

    render() {
        this.currentYear = this.getCurrentYear();
        const container = this.container || this.ensureContainer();
        if (!container) return;

        document.querySelectorAll('[data-monitoring-year]').forEach(el => {
            el.textContent = this.currentYear;
        });
        document.querySelectorAll('[data-committee-year], [data-committee-year-nav], [data-committee-year-footer]').forEach(el => {
            el.textContent = this.currentYear;
        });
        container.setAttribute('aria-label', `${this.currentYear} Monitoring Committee`);

        const members = this.data || [];
        const visibility = this.getVisibility('monitoringCommittee', {});
        const visibleMembers = members.filter(member => visibility[member.id] !== false);
        const displayMembers = visibleMembers.length > 0 ? visibleMembers : members;

        if (displayMembers.length === 0) {
            container.innerHTML = `
                <div class="committee-empty" style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--color-text-muted);">
                    <svg viewBox="0 0 24 24" width="64" height="64" style="margin: 0 auto 1rem; opacity: 0.3;" aria-hidden="true"><path fill="currentColor" d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
                    <h3>No monitoring committee members for ${Utils.sanitizeHTML(String(this.currentYear))}</h3>
                    <p>Members will be listed here once added.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = displayMembers.map((member, index) => {
            const isAuditor = member.type === 'auditor';
            const typeClass = isAuditor ? 'type-auditor' : 'type-monitoring';
            const typeLabel = isAuditor ? 'Auditor' : 'Monitoring Committee';
            const photoUrl = Utils.sanitizeHTML(member.photo || '/assets/images/committee/placeholder.svg');
            const isPlaceholder = photoUrl.includes('placeholder');
            const initial = member.name ? member.name.charAt(0).toUpperCase() : '?';

            return `
                <article class="committee-member" data-position-id="${Utils.sanitizeHTML(String(member.positionId || member.id || ''))}" data-animate="fade-up" style="--reveal-delay: ${Math.min(index, 10) * 60}ms">
                    <div class="member-avatar avatar avatar-lg avatar-ring">
                        <img src="${photoUrl}"
                             alt="${Utils.sanitizeHTML(member.name || 'Vacant')}"
                             loading="lazy"
                             decoding="async"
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
        // Mobile "Read more" toggle for long event descriptions
        this.container?.addEventListener('click', (e) => {
            const btn = e.target.closest('.timeline-read-more');
            if (!btn) return;
            const content = btn.closest('.timeline-content');
            if (!content) return;
            const expanded = content.classList.toggle('expanded');
            btn.setAttribute('aria-expanded', String(expanded));
            btn.textContent = expanded ? 'Read less' : 'Read more';
        });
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
        const data = await SiteData.load('events', {
            url: CONFIG.api.eventsEndpoint,
            storageKey: CONFIG.storage.events,
            fallback: this.getEmbeddedData()
        });
        this.data = Array.isArray(data) ? data : [];
    }

    getEmbeddedData() {
        return CONFIG.defaultData.events || [];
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
                <div class="timeline-founding-year">${CONFIG.foundingYear}</div>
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
            const descriptionText = String(event.description || '');
            const isLongDescription = descriptionText.length > 110;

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
                        <div class="timeline-description-wrap">
                            <p class="timeline-description">${Utils.sanitizeHTML(descriptionText)}</p>
                            ${isLongDescription ? '<button type="button" class="timeline-read-more" aria-expanded="false">Read more</button>' : ''}
                        </div>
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
        const data = await SiteData.load('gallery', {
            url: CONFIG.api.galleryEndpoint,
            storageKey: CONFIG.storage.gallery,
            fallback: this.getEmbeddedData()
        });
        this.data = Array.isArray(data) ? data : [];
    }

    getEmbeddedData() {
        return CONFIG.defaultData.gallery || [];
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
        this.content = CONFIG.defaultData.content;
        this.init();
    }

    async init() {
        await this.loadContent();
        this.applyContent();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === CONFIG.storage.content) {
                this.loadContent().then(() => this.applyContent());
            } else if (e.key === CONFIG.storage.committee || e.key === CONFIG.storage.committeeYear) {
                this.updateContactPhones(this.content && this.content.contact);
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
                    const msg = event.data || {};
                    const { key } = msg;
                    SiteData.applyBroadcast(msg);
                    if (key === 'content') {
                        this.loadContent().then(() => this.applyContent());
                    } else if (key === 'committee' || key === 'committeeYear') {
                        this.updateContactPhones(this.content && this.content.contact);
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    async loadContent() {
        const content = await SiteData.load('content', {
            url: CONFIG.api.contentEndpoint,
            storageKey: CONFIG.storage.content,
            fallback: CONFIG.defaultData.content
        });
        this.content = (content && typeof content === 'object') ? content : CONFIG.defaultData.content;
    }

    applyContent() {
        const content = this.content || CONFIG.defaultData.content;
        if (content.hero) this.updateHero(content.hero);
        if (content.about) this.updateAbout(content.about);
        if (content.contact) this.updateContact(content.contact);
        if (content.pilotExam && content.pilotExam.year) this.updatePilotExamYear(content.pilotExam.year);
        SiteData.applyServiceYears();
    }

    // Render text that may contain <br> or newlines into safe HTML line breaks
    renderLines(text) {
        if (!text) return '';
        return String(text)
            .split(/<br\s*\/?>|\r?\n/i)
            .map(line => Utils.sanitizeHTML(line.trim()))
            .filter(Boolean)
            .join('<br>');
    }

    updateHero(hero) {
        const badge = document.querySelector('.hero-badge');
        if (badge && hero.badge) {
            const badgeText = String(hero.badge).replace(/\b1995\b/g, String(CONFIG.foundingYear));
            badge.innerHTML = `<span class="badge-dot" aria-hidden="true"></span>${Utils.sanitizeHTML(badgeText)}`;
        }

        const title = document.getElementById('hero-title');
        if (title && hero.title) {
            title.innerHTML = this.renderLines(hero.title);
        }

        const subtitle = document.querySelector('.hero-subtitle');
        if (subtitle && hero.subtitle) {
            subtitle.textContent = hero.subtitle;
        }

        const btnPrimary = document.getElementById('check-results-btn');
        if (btnPrimary && hero.btnPrimary) {
            btnPrimary.innerHTML = `<span>${Utils.sanitizeHTML(hero.btnPrimary)}</span><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M9 11l3 3L22 4"/></svg>`;
        }

        const btnSecondary = document.querySelector('.hero-actions .btn-outline');
        if (btnSecondary && hero.btnSecondary) {
            btnSecondary.innerHTML = `<span>${Utils.sanitizeHTML(hero.btnSecondary)}</span><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M5 12h14M12 5l7 7-7 7"/></svg>`;
        }

        if (Array.isArray(hero.stats) && hero.stats.length > 0) {
            this.updateHeroStats(hero.stats);
        }
    }

    updateHeroStats(stats) {
        const container = document.querySelector('.hero-stats');
        if (!container) return;

        container.innerHTML = stats.map(stat => {
            const label = stat.label || '';
            const isServiceYears = /years?\s+of\s+service/i.test(label);
            const raw = isServiceYears
                ? `${SiteData.getServiceYears()}+`
                : String(stat.value ?? '0').trim();
            const match = raw.match(/^(\d+)(.*)$/);
            const count = match ? match[1] : '0';
            const suffix = match ? match[2] : raw;
            return `<div class="stat" role="listitem"><span class="stat-value" data-count="${Utils.sanitizeHTML(count)}" data-suffix="${Utils.sanitizeHTML(suffix)}"${isServiceYears ? ' data-service-years-stat' : ''}>${Utils.sanitizeHTML(raw)}</span><span class="stat-label">${Utils.sanitizeHTML(label)}</span></div>`;
        }).join('');

        SiteData.applyServiceYears();

        // Re-observe the newly rendered counters
        if (window.TDUSA && window.TDUSA.modules && window.TDUSA.modules.heroStats) {
            window.TDUSA.modules.heroStats.refresh();
        }
    }

    updateAbout(about) {
        const title = document.getElementById('about-title');
        if (title && about.title) {
            title.innerHTML = this.renderLines(about.title);
        }

        const description = document.querySelector('#about .section-description');
        if (description && about.description) {
            description.textContent = about.description;
        }

        const mission = document.querySelector('#about .about-text > p');
        if (mission && about.mission) {
            mission.textContent = about.mission;
        }

        if (Array.isArray(about.activities) && about.activities.length > 0) {
            const list = document.querySelector('#about .about-text ul');
            if (list) {
                list.innerHTML = about.activities.map(activity => {
                    const text = String(activity || '');
                    const idx = text.indexOf(':');
                    if (idx > 0) {
                        return `<li><strong>${Utils.sanitizeHTML(text.slice(0, idx + 1))}</strong> ${Utils.sanitizeHTML(text.slice(idx + 1).trim())}</li>`;
                    }
                    return `<li>${Utils.sanitizeHTML(text)}</li>`;
                }).join('');
            }
        }

        if (Array.isArray(about.values) && about.values.length > 0) {
            const valuesContainer = document.querySelector('#about .about-values');
            if (valuesContainer) {
                const icons = {
                    heart: '<path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>',
                    award: '<path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>',
                    users: '<path fill="currentColor" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="2" d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
                    zap: '<path fill="currentColor" d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>'
                };
                valuesContainer.innerHTML = about.values.map((value, index) => `
                    <article class="value-card" role="listitem" data-animate="fade-up" data-delay="${(index + 2) * 100}">
                        <div class="value-icon"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">${icons[value.icon] || icons.heart}</svg></div>
                        <h4>${Utils.sanitizeHTML(value.title || '')}</h4>
                        <p>${Utils.sanitizeHTML(value.description || '')}</p>
                    </article>
                `).join('');
            }
        }
    }

    renderPhoneLinks(container, phoneList) {
        if (!container) return;
        const phones = (Array.isArray(phoneList) ? phoneList : [])
            .map(phone => String(phone || '').trim())
            .filter(Boolean);
        container.innerHTML = phones.map(phone => {
            const clean = String(phone).replace(/[^\d+]/g, '');
            return `<a href="tel:${Utils.sanitizeHTML(clean)}">${Utils.sanitizeHTML(phone)}</a>`;
        }).join('<br>');
    }

    async updateContactPhones(contact = {}) {
        contact = contact || {};
        const phonesEl = document.querySelector('[data-contact-phones]');
        if (!phonesEl) return;

        const fallbackPhones = Array.isArray(contact.phones)
            ? contact.phones
            : CONFIG.defaultData.content.contact.phones;
        let committee = [];
        try {
            committee = await SiteData.load('committee', {
                url: CONFIG.api.committeeEndpoint,
                storageKey: CONFIG.storage.committee,
                fallback: CONFIG.defaultData.committee
            });
        } catch (e) { /* fall back to default contact numbers */ }

        const currentYear = String(SiteData.getCommitteeYear());
        const positionOrder = ['president', 'vice-president', 'secretary', 'joint-secretary', 'treasurer', 'editor', 'editor-2'];
        const rank = (member) => {
            const index = positionOrder.indexOf(String(member.positionId || ''));
            return index === -1 ? positionOrder.length : index;
        };
        const members = (Array.isArray(committee) ? committee : [])
            .filter(member => member && String(member.year) === currentYear && String(member.phone || '').trim())
            .sort((a, b) => rank(a) - rank(b));

        if (!members.length) {
            this.renderPhoneLinks(phonesEl, fallbackPhones);
            return;
        }

        phonesEl.innerHTML = members.map(member => {
            const phone = String(member.phone).trim();
            const clean = phone.replace(/[^\d+]/g, '');
            const role = [member.position || member.title, member.name].filter(Boolean).join(' – ');
            return `<a href="tel:${Utils.sanitizeHTML(clean)}" class="contact-phone-item"><span class="contact-phone-number">${Utils.sanitizeHTML(phone)}</span>${role ? `<span class="contact-phone-role">${Utils.sanitizeHTML(role)}</span>` : ''}</a>`;
        }).join('');
    }

    updateContact(contact) {
        const address = document.querySelector('[data-contact-address]');
        if (address && contact.address) {
            address.innerHTML = String(contact.address)
                .split(/\r?\n/)
                .map(line => Utils.sanitizeHTML(line))
                .join('<br>');
        }

        // Current committee phone numbers take priority; default contact numbers are the fallback.
        this.updateContactPhones(contact);

        const emails = document.querySelector('[data-contact-emails]');
        if (emails && Array.isArray(contact.emails) && contact.emails.length > 0) {
            emails.innerHTML = contact.emails.map(email =>
                `<a href="mailto:${Utils.sanitizeHTML(email)}">${Utils.sanitizeHTML(email)}</a>`
            ).join('<br>');
        }

        const defaultContact = CONFIG.defaultData.content.contact;
        const legacyMapUrls = [
            'https://www.google.com/maps?q=Town+Hall+Premises,+Dockyard+Road,+Trincomalee,+Sri+Lanka&output=embed'
        ];
        let mapUrl = String(contact.mapUrl || '').trim();
        if (!mapUrl || legacyMapUrls.includes(mapUrl)) mapUrl = defaultContact.mapUrl;
        const map = document.querySelector('[data-contact-map]');
        if (map && mapUrl) {
            map.src = mapUrl;
        }

        const mapLink = document.querySelector('[data-contact-map-link]');
        if (mapLink) {
            mapLink.href = String(contact.mapLink || '').trim() || defaultContact.mapLink;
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
                    const key = event.data && event.data.key;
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

        // Map admin section keys to the real section IDs in index.html
        const sectionMap = {
            'hero': ['home'],
            'about': ['about'],
            'structure': ['structure', 'committee'],
            'events': ['events'],
            'pilot-exam': ['pilot-exam'],
            'past-papers': ['past-papers'],
            'vizhuthuhal': ['vizhuthuhal'],
            'testimonials': ['testimonials'],
            'contact': ['contact']
        };

        Object.entries(sectionMap).forEach(([key, sectionIds]) => {
            const isVisible = sectionIds.every(id => visibility[id] !== false);
            sectionIds.forEach(sectionId => {
                const section = document.getElementById(sectionId);
                if (section) {
                    section.hidden = !isVisible;
                    section.style.display = isVisible ? '' : 'none';
                }
            });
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
        this.data = {};
        this.currentStream = '';
        this.init();
    }

    async init() {
        await this.loadData();
        this.updateExamYearDisplay();
        this.bindEvents();
        this.checkSectionVisibility();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === CONFIG.storage.pilotExam || e.key === CONFIG.storage.pilotExamYear) {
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
                    const msg = event.data || {};
                    const { key } = msg;
                    SiteData.applyBroadcast(msg);
                    if (key === 'pilotExam' || key === 'pilotExamYear') {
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

    getExamYear() {
        return SiteData.getYear('pilotExamYear', CONFIG.storage.pilotExamYear, CONFIG.defaultYear);
    }

    updateExamYearDisplay() {
        const examYear = this.getExamYear();
        const yearDisplays = document.querySelectorAll('[data-pilot-exam-year]');
        yearDisplays.forEach(el => {
            el.textContent = examYear;
        });
    }

    // ============================================================================
    // Stream Configuration Methods
    // ============================================================================

    getStreamConfig() {
        return STREAM_CONFIG;
    }

    getSubjectsForStream(streamKey) {
        const config = STREAM_CONFIG[streamKey];
        return config ? config.subjects : [];
    }

    getStreamColor(streamKey) {
        const config = STREAM_CONFIG[streamKey];
        return config ? config.color : '#0553f1';
    }

    // ============================================================================
    // Modal Management Methods
    // ============================================================================

    openModalWithForm() {
        if (!this.resultModal || !this.modalBody) return;

        const examYear = this.getExamYear();

        const streamOptions = Object.entries(STREAM_CONFIG).map(([key, config]) =>
            `<option value="${key}">${config.name}</option>`
        ).join('');

        this.modalBody.innerHTML = `
            <div class="stream-selector-form" id="stream-selector-form">
                <div class="modal-result-header">
                    <h4>TDUSA Pilot Exam ${Utils.sanitizeHTML(examYear)}</h4>
                    <p>Enter your index number to view your result — your stream is detected automatically</p>
                </div>
                <form id="modal-stream-form" novalidate>
                    <div class="form-group">
                        <label for="modal-index-number">Index Number <span class="required" aria-hidden="true">*</span></label>
                        <input type="text" id="modal-index-number" name="indexNumber" required inputmode="numeric" pattern="[0-9]*" autocomplete="one-time-code" placeholder="Enter your index number (e.g., 24602)">
                        <span class="form-error" aria-live="polite"></span>
                    </div>
                    <div class="form-group">
                        <label for="modal-exam-stream">Stream <span class="optional">(optional)</span></label>
                        <select id="modal-exam-stream" name="examStream">
                            <option value="">Auto-detect from index number</option>
                            ${streamOptions}
                        </select>
                        <span class="form-error" aria-live="polite"></span>
                    </div>
                    <button type="submit" class="btn btn-primary btn-lg btn-full"><span>Check Results</span><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M9 11l3 3L22 4"/></svg></button>
                </form>
            </div>
        `;

        const form = this.modalBody.querySelector('#modal-stream-form');
        if (form) {
            form.addEventListener('submit', (e) => this.handleModalSubmit(e));
        }

        const modalStreamSelect = this.modalBody.querySelector('#modal-exam-stream');
        const modalIndexInput = this.modalBody.querySelector('#modal-index-number');
        if (modalStreamSelect) {
            modalStreamSelect.addEventListener('change', () => this.clearError(modalStreamSelect));
        }
        if (modalIndexInput) {
            modalIndexInput.addEventListener('input', () => this.clearError(modalIndexInput));
        }

        this.resultModal.hidden = false;
        document.body.style.overflow = 'hidden';

        setTimeout(() => {
            this.modalBody.querySelector('#modal-index-number')?.focus();
        }, 100);
    }

    handleModalSubmit(e) {
        e.preventDefault();

        const form = e.target;
        const streamSelect = form.querySelector('#modal-exam-stream');
        const indexInput = form.querySelector('#modal-index-number');

        const stream = streamSelect?.value || '';
        const indexNumber = indexInput?.value?.trim();

        if (!indexNumber) {
            this.showError(indexInput, 'Please enter your index number');
            return;
        }

        this.clearError(streamSelect);
        this.clearError(indexInput);

        this.currentStream = stream;
        this.lookupResult(indexNumber, stream);
    }

    resetModalToForm() {
        this.openModalWithForm();
    }

    // ============================================================================
    // Data Loading & Lookup
    // ============================================================================

    async loadData() {
        const data = await SiteData.load('pilotExam', {
            url: CONFIG.api.pilotExamEndpoint,
            storageKey: CONFIG.storage.pilotExam,
            fallback: this.getEmbeddedData()
        });
        this.data = (data && typeof data === 'object' && !Array.isArray(data)) ? data : {};
    }

    getEmbeddedData() {
        return CONFIG.defaultData.pilotExam || {};
    }

    bindEvents() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }

        if (this.indexInput) {
            this.indexInput.addEventListener('input', () => this.clearError(this.indexInput));
        }

        if (this.streamSelect) {
            this.streamSelect.addEventListener('change', (e) => {
                this.currentStream = e.target.value;
                this.clearError(this.streamSelect);
            });
        }

        if (this.checkBtn) {
            this.checkBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.openModalWithForm();
            });
        }

        this.modalCloseBtns.forEach(btn => {
            btn.addEventListener('click', () => this.closeModal());
        });

        if (this.resultModal) {
            this.resultModal.querySelector('.modal-backdrop')?.addEventListener('click', () => this.closeModal());
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.resultModal && !this.resultModal.hidden) {
                this.closeModal();
            }
        });
    }

    handleSubmit(e) {
        e.preventDefault();

        const indexNumber = this.indexInput?.value?.trim();
        const stream = this.streamSelect?.value || '';

        if (!indexNumber) {
            this.showError(this.indexInput, 'Please enter your index number');
            return;
        }

        this.clearError(this.streamSelect);
        this.clearError(this.indexInput);
        this.lookupResult(indexNumber, stream);
    }

    lookupResult(indexNumber, stream = this.currentStream) {
        const modalOpen = this.resultModal && !this.resultModal.hidden;
        const activeForm = modalOpen ? this.modalBody : this.form;
        const submitBtn = activeForm?.querySelector('button[type="submit"]');
        const originalHTML = submitBtn?.innerHTML;
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <span class="spinner" style="width: 20px; height: 20px; border: 2px solid rgba(255,255,255,0.3); border-top-color: white; border-radius: 50%; animation: spin 1s linear infinite;"></span>
                <span>Checking...</span>
            `;
        }

        setTimeout(() => {
            const result = this.data[indexNumber];

            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalHTML;
            }

            if (result && typeof result === 'object') {
                const fallbackStream = stream && STREAM_CONFIG[stream] ? stream : 'Bio';
                const actualStream = result.stream && STREAM_CONFIG[result.stream] ? result.stream : fallbackStream;
                this.currentStream = actualStream;
                this.showResult(result, indexNumber, actualStream);
            } else {
                const errorInput = modalOpen
                    ? this.modalBody.querySelector('#modal-index-number')
                    : this.indexInput;
                this.showError(errorInput, 'No results found for this index number. Please verify and try again.');
                Utils.showToast('No results found for this index number', 'error');
            }
        }, 400);
    }

    getSubjectScores(result) {
        const results = (result && result.results && typeof result.results === 'object') ? result.results : {};
        return Object.entries(results).map(([key, grade]) => ({
            name: SUBJECT_LABELS[key] || key.replace(/([a-z])([A-Z])/g, '$1 $2'),
            grade: (grade === null || grade === undefined || grade === '') ? '—' : String(grade)
        }));
    }

    gradeClass(grade) {
        const value = String(grade || '').toLowerCase();
        if (value === 'absent') return 'absent';
        if (['a', 'b', 'c', 's', 'w'].includes(value)) return value;
        return 'na';
    }

    formatZScore(value) {
        const n = Number(value);
        if (value === null || value === undefined || value === '' || isNaN(n)) return '—';
        return n.toFixed(3);
    }

    formatRank(value) {
        if (value === null || value === undefined || value === '' || isNaN(Number(value))) return '—';
        return String(value);
    }

    buildSubjectItems(subjectScores) {
        return subjectScores.map(s => `
            <div class="result-item">
                <span class="result-label">${Utils.sanitizeHTML(s.name)}</span>
                <span class="result-value grade-value"><span class="grade-badge grade-${this.gradeClass(s.grade)}">${Utils.sanitizeHTML(s.grade)}</span></span>
            </div>
        `).join('');
    }

    showResult(result, indexNumber, stream = this.currentStream) {
        const fallbackStream = (stream && STREAM_CONFIG[stream]) ? stream : 'Bio';
        const actualStream = (result.stream && STREAM_CONFIG[result.stream]) ? result.stream : fallbackStream;
        const subjectScores = this.getSubjectScores(result);
        const examYear = result.examYear || this.getExamYear();
        const modalOpen = this.resultModal && !this.resultModal.hidden;

        if (modalOpen) {
            this.showModalResult(result, indexNumber, actualStream, subjectScores, examYear);
        } else if (this.resultContainer) {
            this.resultContainer.hidden = false;
            this.resultContainer.innerHTML = this.buildResultHTML(result, indexNumber, actualStream, subjectScores, examYear);

            this.resultContainer.querySelector('[data-print-result]')?.addEventListener('click', () => {
                this.printResult(result, indexNumber, actualStream, subjectScores, examYear);
            });

            this.resultContainer.querySelector('[data-check-another]')?.addEventListener('click', () => {
                this.resetInlineResult();
            });

            this.resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        Utils.showToast('Results found!', 'success');
    }

    buildResultHTML(result, indexNumber, stream, subjectScores, examYear) {
        const streamConfig = STREAM_CONFIG[stream] || STREAM_CONFIG.Bio;
        const streamName = streamConfig.name;
        const name = result.name || '';
        const zscore = this.formatZScore(result.zscore);
        const rank = this.formatRank(result.rank);

        return `
            <div class="result-header">
                <div>
                    <h4>${Utils.sanitizeHTML(name || `Index: ${indexNumber}`)}</h4>
                    <p class="result-subtitle">Index Number: ${Utils.sanitizeHTML(indexNumber)}</p>
                </div>
                <span class="badge badge-success">${Utils.sanitizeHTML(String(examYear))}</span>
            </div>
            <div class="stream-badge" style="background: ${streamConfig.color}20; color: ${streamConfig.color};">${Utils.sanitizeHTML(streamName)}</div>
            <div class="result-grid">
                ${this.buildSubjectItems(subjectScores)}
                <div class="result-item">
                    <span class="result-label">Z-Score</span>
                    <span class="result-value zscore">${Utils.sanitizeHTML(zscore)}</span>
                </div>
                <div class="result-item">
                    <span class="result-label">District Rank</span>
                    <span class="result-value rank">${Utils.sanitizeHTML(rank)}</span>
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
            this.streamSelect.value = '';
            this.currentStream = '';
            this.clearError(this.streamSelect);
        }
    }

    showModalResult(result, indexNumber, stream, subjectScores, examYear) {
        if (!this.modalBody || !this.resultModal) return;

        const streamConfig = STREAM_CONFIG[stream] || STREAM_CONFIG.Bio;
        const streamName = streamConfig.name;
        const name = result.name || '';
        const zscore = this.formatZScore(result.zscore);
        const rank = this.formatRank(result.rank);

        this.modalBody.innerHTML = `
            <div class="modal-result">
                <div class="modal-result-header">
                    <h4>TDUSA Pilot Exam ${Utils.sanitizeHTML(String(examYear))}</h4>
                    <p>${name ? `${Utils.sanitizeHTML(name)} &middot; ` : ''}Index Number: ${Utils.sanitizeHTML(indexNumber)}</p>
                    <span class="stream-badge" style="background: ${streamConfig.color}20; color: ${streamConfig.color};">${Utils.sanitizeHTML(streamName)}</span>
                </div>
                <div class="modal-result-grid">
                    ${this.buildSubjectItems(subjectScores)}
                    <div class="result-item">
                        <span class="result-label">Z-Score</span>
                        <span class="result-value zscore">${Utils.sanitizeHTML(zscore)}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">District Rank</span>
                        <span class="result-value rank">${Utils.sanitizeHTML(rank)}</span>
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

        this.modalBody.querySelector('[data-print-modal]')?.addEventListener('click', () => {
            this.printResult(result, indexNumber, stream, subjectScores, examYear);
        });
        this.modalBody.querySelector('[data-close-modal]')?.addEventListener('click', () => this.closeModal());
        this.modalBody.querySelector('[data-check-another-modal]')?.addEventListener('click', () => {
            this.resetModalToForm();
        });
    }

    printResult(result, indexNumber, stream, subjectScores, examYear) {
        const streamConfig = STREAM_CONFIG[stream] || STREAM_CONFIG.Bio;
        const streamName = streamConfig.name;
        const name = result.name || '';
        const zscore = this.formatZScore(result.zscore);
        const rank = this.formatRank(result.rank);

        const subjectRows = subjectScores.map(s => `
            <div class="result-item"><span class="result-label">${Utils.sanitizeHTML(s.name)}</span><span class="result-value">${Utils.sanitizeHTML(s.grade)}</span></div>
        `).join('');

        const printWindow = window.open('', '_blank');
        if (!printWindow) {
            Utils.showToast('Please allow pop-ups to print your result.', 'warning');
            return;
        }

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>TDUSA Pilot Exam Result - ${Utils.sanitizeHTML(indexNumber)}</title>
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
                    .stream-badge { display: inline-block; padding: 0.375rem 1rem; border-radius: 20px; font-weight: 600; font-size: 0.875rem; margin: 1rem 0; }
                    .footer { margin-top: 2rem; text-align: center; color: #666; font-size: 0.8rem; }
                    @media print { body { padding: 0; } }
                </style>
            </head>
            <body onload="window.print()">
                <div class="header">
                    <div class="logo">TDUSA</div>
                    <div class="tagline">Studies Determine Future</div>
                    <h2>Pilot Exam Result ${Utils.sanitizeHTML(String(examYear))}</h2>
                    <div class="stream-badge" style="background: ${streamConfig.color}20; color: ${streamConfig.color};">${Utils.sanitizeHTML(streamName)}</div>
                </div>
                ${name ? `<p><strong>Name:</strong> ${Utils.sanitizeHTML(name)}</p>` : ''}
                <p><strong>Index Number:</strong> ${Utils.sanitizeHTML(indexNumber)}</p>
                <div class="result-grid">
                    ${subjectRows}
                    <div class="result-item"><span class="result-label">Z-Score</span><span class="result-value zscore">${Utils.sanitizeHTML(zscore)}</span></div>
                    <div class="result-item"><span class="result-label">District Rank</span><span class="result-value rank">${Utils.sanitizeHTML(rank)}</span></div>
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
            errorEl.innerHTML = `
                <span class="form-error-message">${Utils.sanitizeHTML(message)}</span>
                <button type="button" class="form-error-close" aria-label="Dismiss error" title="Dismiss">
                    <svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                </button>
            `;
            const closeBtn = errorEl.querySelector('.form-error-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.clearError(input);
                });
            }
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

        const mailtoLink = `mailto:tdusa.sl@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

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
        this.stats = [];
        this.observer = null;
        this.init();
    }

    init() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.dataset.count, 10);
                    const suffix = el.dataset.suffix || '';
                    if (!isNaN(target)) {
                        Utils.animateNumber(el, target, 2000, suffix);
                    }
                    this.observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        this.observe();
    }

    observe() {
        if (!this.observer) return;
        this.stats = document.querySelectorAll('.stat-value[data-count]');
        this.stats.forEach(stat => this.observer.observe(stat));
    }

    refresh() {
        this.observe();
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
                <p>We use local storage to remember your preferences and keep content up to date.</p>
                <div class="cookie-actions">
                    <button class="btn btn-primary btn-sm" data-accept>Accept</button>
                    <button class="btn btn-outline btn-sm" data-decline>Decline</button>
                    <a href="/privacy" class="btn btn-outline btn-sm">Privacy</a>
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
                    padding: 0.625rem var(--container-padding);
                    box-shadow: var(--shadow-lg);
                    z-index: 999;
                    animation: slideUp 0.3s ease;
                }
                @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
                .cookie-content { max-width: var(--container-max); margin: 0 auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem 1rem; }
                .cookie-content p { margin: 0; font-size: 0.8125rem; line-height: 1.45; color: var(--color-text-light); max-width: none; }
                .cookie-actions { display: flex; gap: 0.375rem; flex-wrap: nowrap; align-items: center; }
                .cookie-actions .btn { padding: 0.375rem 0.75rem; font-size: 0.75rem; }
                @media (max-width: 600px) { .cookie-banner { padding: 0.5rem 0.75rem; } .cookie-content { flex-direction: column; text-align: center; gap: 0.375rem; } .cookie-content p { font-size: 0.75rem; } .cookie-actions { width: 100%; justify-content: center; } }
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
            if (e.key === CONFIG.storage.patrons) {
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
                    const msg = event.data || {};
                    SiteData.applyBroadcast(msg);
                    if (msg.key === 'patrons') {
                        this.loadData().then(() => this.render());
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    async loadData() {
        const data = await SiteData.load('patrons', {
            url: CONFIG.api.patronsEndpoint,
            storageKey: CONFIG.storage.patrons,
            fallback: this.getEmbeddedData()
        });
        this.data = Array.isArray(data) ? data : [];
    }

    getEmbeddedData() {
        return CONFIG.defaultData.patrons || [];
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

// ============================================================================
// Auditor Manager
// ============================================================================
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
            if (e.key === CONFIG.storage.auditor) {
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
                    const msg = event.data || {};
                    SiteData.applyBroadcast(msg);
                    if (msg.key === 'auditor') {
                        this.loadData().then(() => this.render());
                    }
                    if (msg.key && msg.key.startsWith('visibility-')) {
                        this.render();
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    async loadData() {
        const data = await SiteData.load('auditor', {
            url: CONFIG.api.auditorEndpoint,
            storageKey: CONFIG.storage.auditor,
            fallback: this.getEmbeddedData()
        });
        this.data = (data && typeof data === 'object' && !Array.isArray(data)) ? data : null;
    }

    getEmbeddedData() {
        return CONFIG.defaultData.auditor || null;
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
                <div class="auditor-empty" data-animate="fade-up">
                    <svg viewBox="0 0 24 24" width="64" height="64" style="margin: 0 auto 1rem; opacity: 0.3;" aria-hidden="true"><path fill="currentColor" d="M12 4.5C7 4.5 2.73 7.61 1 11.5 2.73 15.39 7 18.5 12 18.5s9.27-3.11 11-7C21.27 7.61 17 4.5 12 4.5zM12 17c-3.86 0-7-2.34-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7z"/></svg>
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
            if (e.key === CONFIG.storage.vizhuthuhal) {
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
                    const msg = event.data || {};
                    SiteData.applyBroadcast(msg);
                    if (msg.key === 'vizhuthuhal') {
                        this.loadData().then(() => this.render());
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    async loadData() {
        const data = await SiteData.load('vizhuthuhal', {
            url: CONFIG.api.vizhuthuhalEndpoint,
            storageKey: CONFIG.storage.vizhuthuhal,
            fallback: this.getEmbeddedData()
        });
        this.data = (data && typeof data === 'object') ? data : null;
    }

    getEmbeddedData() {
        return CONFIG.defaultData.vizhuthuhal || null;
    }

    render() {
        if (!this.container || !this.data) return;
        const data = this.data;

        const titleEl = this.container.querySelector('.vizhuthuhal-title');
        if (titleEl && data.title) titleEl.textContent = data.title;

        const subtitleEl = this.container.querySelector('p');
        if (subtitleEl && data.subtitle) subtitleEl.textContent = data.subtitle;

        const imgEl = this.container.querySelector('.vizhuthuhal-book img');
        if (imgEl && data.coverImage) {
            imgEl.src = data.coverImage;
            imgEl.alt = data.title || 'TDUSA Magazine';
            imgEl.style.display = '';
        }

        const linkEl = this.container.querySelector('.vizhuthuhal-link');
        if (linkEl) {
            if (data.downloadUrl) linkEl.href = data.downloadUrl;
            const labelEl = linkEl.querySelector('span');
            if (labelEl && data.downloadText) labelEl.textContent = data.downloadText;
        }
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
            if (e.key === CONFIG.storage.eventSlide) {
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
                    const msg = event.data || {};
                    SiteData.applyBroadcast(msg);
                    if (msg.key === 'eventSlide') {
                        this.loadData().then(() => this.render());
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    async loadData() {
        const data = await SiteData.load('eventSlide', {
            url: CONFIG.api.eventSlideEndpoint,
            storageKey: CONFIG.storage.eventSlide,
            fallback: this.getEmbeddedData()
        });
        this.data = (data && typeof data === 'object') ? data : null;
    }

    getEmbeddedData() {
        return CONFIG.defaultData.eventSlide || null;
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
                if (linkEl) {
                    if (eventSlide.ctaLink) linkEl.href = eventSlide.ctaLink;
                    if (eventSlide.ctaText) {
                        linkEl.innerHTML = `<span>${Utils.sanitizeHTML(eventSlide.ctaText)}</span><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M5 12h14M12 5l7 7-7 7"/></svg>`;
                    }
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
// Past Papers Manager (Static JSON + admin overrides)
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
        this.currentStream = 'maths-bio';
        this.quickContainer = document.querySelector('[data-past-papers-quick]');
        this.init();
    }

    async init() {
        await this.loadData();
        this.bindTabs();
        this.refresh();
        // Listen for storage changes from admin panel (cross-tab sync)
        window.addEventListener('storage', (e) => {
            if (e.key === CONFIG.storage.pastPapers) {
                this.loadData().then(() => this.refresh());
            }
            if (e.key && e.key.startsWith('tdusa-visibility-')) {
                this.refresh();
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

        Object.keys(this.tabs).forEach(s => {
            const tab = this.tabs[s];
            const panel = this.panels[s];
            if (tab) {
                tab.classList.toggle('active', s === stream);
                tab.setAttribute('aria-selected', String(s === stream));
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
                    const msg = event.data || {};
                    const { key } = msg;
                    SiteData.applyBroadcast(msg);
                    if (key === 'pastPapers') {
                        this.loadData().then(() => this.refresh());
                    }
                    if (key && key.startsWith('visibility-')) {
                        this.refresh();
                    }
                };
            }
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
    }

    refresh() {
        this.renderCategory(this.currentStream);
        this.renderQuickLinks();
    }

    renderQuickLinks() {
        if (!this.quickContainer) return;
        const categories = ['maths-bio', 'commerce', 'arts', 'technology'];
        const visibility = this.getVisibility('pastPapers', {});

        const groups = categories.map(category => {
            const papers = (this.data && this.data[category]) || [];
            const visiblePapers = papers.filter(paper => visibility[paper.id] !== false).slice(0, 4);
            if (visiblePapers.length === 0) return '';

            const links = visiblePapers.map(paper => {
                const isDriveLink = paper.url && paper.url.includes('drive.google.com');
                const title = paper.subject || this.formatCategory(category);
                const year = paper.year ? String(paper.year) : '';
                const meta = [year, isDriveLink ? 'Google Drive folder' : ''].filter(Boolean).join(' · ');
                return `
                    <a href="${Utils.sanitizeHTML(paper.url)}" class="pp-quick-card" target="_blank" rel="noopener noreferrer">
                        <span class="pp-quick-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M10 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-2z"/></svg>
                        </span>
                        <span class="pp-quick-text">
                            <strong>${Utils.sanitizeHTML(title)}</strong>
                            ${meta ? `<small>${Utils.sanitizeHTML(meta)}</small>` : ''}
                        </span>
                        <span class="pp-quick-open">Open
                            <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
                        </span>
                    </a>
                `;
            }).join('');

            return `
                <section class="pp-quick-group">
                    <h3 class="pp-quick-category">${Utils.sanitizeHTML(this.formatCategory(category))}</h3>
                    <div class="pp-quick-list">${links}</div>
                </section>
            `;
        }).filter(Boolean);

        this.quickContainer.innerHTML = groups.length
            ? groups.join('')
            : '<div class="past-papers-quick-empty">Past papers will be available soon.</div>';
    }

    async loadData() {
        const data = await SiteData.load('pastPapers', {
            url: CONFIG.api.pastPapersEndpoint,
            storageKey: CONFIG.storage.pastPapers,
            fallback: this.getEmbeddedData()
        });
        this.data = (data && typeof data === 'object' && !Array.isArray(data)) ? data : {};
    }

    getEmbeddedData() {
        return CONFIG.defaultData.pastPapers || {};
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

    renderCategory(category) {
        const container = this.containers[category];
        if (!container) return;

        const papers = this.data[category] || [];
        const visibility = this.getVisibility('pastPapers', {});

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

        // Build TDUSApre-style card carousel HTML (max 4 cards per category)
        const displayPapers = visiblePapers.slice(0, 4);
        container.innerHTML = displayPapers.map((paper, index) => {
            const isDriveLink = paper.url && paper.url.includes('drive.google.com');
            const streamName = paper.subject || this.formatCategory(category);

            return `
                <article class="past-paper-card" style="animation-delay: ${index * 100}ms; --card-index: ${index};" data-animate="fade-up" data-index="${index}">
                    <a href="${Utils.sanitizeHTML(paper.url)}" class="past-paper-card-link" target="_blank" rel="noopener noreferrer" ${isDriveLink ? 'data-drive-link="true"' : ''}>
                        <h3 class="past-paper-card-title">${Utils.sanitizeHTML(streamName)}</h3>
                        <div class="past-paper-card-bar">
                            <div class="past-paper-card-emptybar"></div>
                            <div class="past-paper-card-filledbar"></div>
                        </div>
                        <div class="past-paper-card-circle">
                            <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
                                <circle class="past-paper-card-stroke" cx="60" cy="60" r="50" />
                            </svg>
                        </div>
                        <span class="past-paper-card-year">${Utils.sanitizeHTML(paper.year)}</span>
                        <div class="past-paper-card-footer">
                            ${isDriveLink ? '<span class="past-paper-card-drive-badge"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg></span>' : ''}
                            <span class="past-paper-card-cta">${isDriveLink ? 'Open in Google Drive' : 'Open resource'}</span>
                        </div>
                    </a>
                </article>
            `;
        }).join('');
    }
}

// ============================================================================
// Performance Monitor
// ============================================================================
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
        this.track = document.getElementById('testimonial-track');
        this.dotsContainer = document.getElementById('testimonial-dots');
        this.prevBtn = document.getElementById('testimonial-prev');
        this.nextBtn = document.getElementById('testimonial-next');
        this.testimonials = this.getTestimonialsData();
        this.currentIndex = 0;
        this.autoSlideInterval = null;
        this.autoSlideDelay = 3000; // 3 seconds
        this.isAnimating = false;

        // Ensure elements exist, retry if needed
        if (!this.track || !this.dotsContainer) {
            // Retry after a short delay
            setTimeout(() => {
                this.track = document.getElementById('testimonial-track');
                this.dotsContainer = document.getElementById('testimonial-dots');
                this.prevBtn = document.getElementById('testimonial-prev');
                this.nextBtn = document.getElementById('testimonial-next');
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

        this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const section = this.track?.closest('section') || this.track;
        if (section) {
            section.addEventListener('mouseenter', () => this.stopAutoSlide());
            section.addEventListener('mouseleave', () => this.startAutoSlide());
            section.addEventListener('focusin', () => this.stopAutoSlide());
            section.addEventListener('focusout', () => this.startAutoSlide());
        }
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) this.stopAutoSlide();
            else this.startAutoSlide();
        });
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
        // Re-find elements in case they weren't available at construction
        if (!this.track) this.track = document.getElementById('testimonial-track');
        if (!this.dotsContainer) this.dotsContainer = document.getElementById('testimonial-dots');
        if (!this.prevBtn) this.prevBtn = document.getElementById('testimonial-prev');
        if (!this.nextBtn) this.nextBtn = document.getElementById('testimonial-next');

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
        if (this.prefersReducedMotion || document.hidden) return;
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

    async boot() {
        // Start loading server-side content (Cloudflare KV) immediately, but don't block
        // the interactive UI (theme, navigation, scrolling) on the network request.
        // Every data module awaits the same hydration promise inside SiteData.load().
        SiteData.hydrate().catch((e) => {
            console.warn('Site data hydration failed, using local fallbacks.', e);
        });

        // Core modules
        this.modules.theme = new ThemeManager();
        this.modules.navigation = new NavigationManager();
        this.modules.smoothScroll = new SmoothScroll();
        this.modules.scrollAnimations = new ScrollAnimations();
        this.modules.heroStats = new HeroStatsCounter();
        this.modules.visualEffects = new VisualEffects();
        this.modules.performance = new PerformanceMonitor();
        this.modules.serviceWorker = new ServiceWorkerManager();

        // Feature modules
        this.modules.content = new ContentManager();
        this.modules.committee = new CommitteeManager();
        this.modules.monitoringCommittee = new MonitoringCommitteeManager();
        this.modules.patrons = new PatronsManager();
        this.modules.auditor = new AuditorManager();
        this.modules.vizhuthuhal = new VizhuthuhalManager();
        this.modules.eventSlide = new EventSlideManager();
        this.modules.events = new EventsManager();
        this.modules.gallery = new GalleryManager();
        this.modules.pilotExam = new PilotExamManager();
        this.modules.pastPapers = new PastPapersManager();
        this.modules.testimonials = new TestimonialsManager();
        this.modules.sectionVisibility = new SectionVisibilityManager();
        this.modules.contactForm = new ContactFormManager();
        this.modules.cookieConsent = new CookieConsentManager();

        // Update footer year
        this.updateFooterYear();

        // Add spinner animation styles
        this.addGlobalStyles();

        console.log('✅ TDUSA App initialized successfully');
    }

    updateFooterYear() {
        const footerYear = document.querySelector('[data-footer-year]');
        if (footerYear) {
            footerYear.textContent = new Date().getFullYear();
        }
        SiteData.applyServiceYears();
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
    SiteData
};