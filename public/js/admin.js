/**
 * TDUSA - Admin Panel JavaScript
 * Complete admin functionality with Google Sign-In authentication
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
    defaultYear: String(new Date().getFullYear()),
    foundingYear: 1994,
    maxYear: 2040,
    // Selectors for Google Sign-In login
    selectors: {
        loginScreen: '#login-screen',
        adminApp: '#admin-app',
        loginError: '#login-error',
        googleButton: '#google-signin-button',
        loginStatus: '#login-status',
        loginConfigWarning: '#login-config-warning',
        devLoginForm: '#dev-login-form',
        devLoginEmail: '#dev-login-email',
        devLoginBtn: '#dev-login-btn',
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
                badge: 'Non-Profit Organization · Est. 1994 · Trincomalee District',
                title: 'Trincomalee District<br>University Students\'<br>Association',
                subtitle: 'Empowering youth from Trincomalee through education, leadership development, community engagement, and pilot exam preparation. Building bridges between university students and opportunities.',
                btnPrimary: 'Check Pilot Exam Results',
                btnSecondary: 'Why Join TDUSA',
                stats: [
                    { label: 'Active Members', value: '800+' },
                    { label: 'Annual Events', value: '25+' },
                    { label: 'Universities', value: '15+' },
                    { label: 'Years of Service', value: '33+' }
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
                mapUrl: 'https://www.google.com/maps?q=8.5712288,81.2377209&z=17&output=embed',
                mapLink: 'https://maps.app.goo.gl/nvcgFwdAEyVY4iTo8'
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
            { id: 'mutur-west-2025', positionId: 'mutur-west', name: 'S.Vaikunthan', position: 'Mutur West', title: 'Mutur West', photo: '/assets/images/committee/vaikunthan.png', year: '2025' },
            { id: 'president-2026', positionId: 'president', name: 'J. Ratheeshan', position: 'President', title: 'President', photo: '/assets/images/committee/2026/ratheeshan.webp', year: '2026', phone: '', visible: true, category: 'executive', rosterVersion: 'tdusasl-2026-v1' },
            { id: 'secretary-2026', positionId: 'secretary', name: 'R. Shathurshmah', position: 'Secretary', title: 'Secretary', photo: '/assets/images/committee/2026/shathurshmah.webp', year: '2026', phone: '', visible: true, category: 'executive', rosterVersion: 'tdusasl-2026-v1' },
            { id: 'treasurer-2026', positionId: 'treasurer', name: 'V. Abishake', position: 'Treasurer', title: 'Treasurer', photo: '/assets/images/committee/2026/abishake.webp', year: '2026', phone: '', visible: true, category: 'executive', rosterVersion: 'tdusasl-2026-v1' },
            { id: 'vice-president-2026', positionId: 'vice-president', name: 'R. Nipunraj', position: 'Vice President', title: 'Vice President', photo: '/assets/images/committee/2026/nipunraj.webp', year: '2026', phone: '', visible: true, category: 'executive', rosterVersion: 'tdusasl-2026-v1' },
            { id: 'joint-secretary-2026', positionId: 'joint-secretary', name: 'T. Sathusan', position: 'Joint Secretary', title: 'Joint Secretary', photo: '/assets/images/committee/2026/sathusan.webp', year: '2026', phone: '', visible: true, category: 'executive', rosterVersion: 'tdusasl-2026-v1' },
            { id: 'editor-2026', positionId: 'editor', name: 'S. Haranee', position: 'Editor', title: 'Editor', photo: '/assets/images/committee/2026/haranee.webp', year: '2026', phone: '', visible: true, category: 'executive', rosterVersion: 'tdusasl-2026-v1' },
            { id: 'editor-2-2026', positionId: 'editor-2', name: 'S. Ramsaran', position: 'Editor', title: 'Editor', photo: '/assets/images/committee/2026/ramsaran.webp', year: '2026', phone: '', visible: true, category: 'executive', rosterVersion: 'tdusasl-2026-v1' },
            { id: 'member-2026', positionId: 'member', name: 'R. Rishivan', position: 'Member', title: 'Member', photo: '/assets/images/committee/2026/rishivan.webp', year: '2026', phone: '', visible: true, category: 'executive', rosterVersion: 'tdusasl-2026-v1' },
            { id: 'member-2-2026', positionId: 'member-2', name: 'S. Shakeeban', position: 'Member', title: 'Member', photo: '/assets/images/committee/2026/shakeeban.webp', year: '2026', phone: '', visible: true, category: 'executive', rosterVersion: 'tdusasl-2026-v1' },
            { id: 'member-3-2026', positionId: 'member-3', name: 'J. Sanjai', position: 'Member', title: 'Member', photo: '/assets/images/committee/2026/sanjai.webp', year: '2026', phone: '', visible: true, category: 'executive', rosterVersion: 'tdusasl-2026-v1' },
            { id: 'member-4-2026', positionId: 'member-4', name: 'C. Darshan', position: 'Member', title: 'Member', photo: '/assets/images/committee/2026/darshan.webp', year: '2026', phone: '', visible: true, category: 'executive', rosterVersion: 'tdusasl-2026-v1' },
            { id: 'member-5-2026', positionId: 'member-5', name: 'M. Monika', position: 'Member', title: 'Member', photo: '/assets/images/committee/2026/monika.webp', year: '2026', phone: '', visible: true, category: 'executive', rosterVersion: 'tdusasl-2026-v1' },
            { id: 'mutur-east-2026', positionId: 'mutur-east', name: 'M. Abhivarun', position: 'Mutur East', title: 'Mutur East', photo: '/assets/images/committee/2026/abhivarun.webp', year: '2026', phone: '', visible: true, category: 'executive', rosterVersion: 'tdusasl-2026-v1' },
            { id: 'mutur-west-2026', positionId: 'mutur-west', name: 'R. Soorya', position: 'Mutur West', title: 'Mutur West', photo: '/assets/images/committee/2026/soorya.webp', year: '2026', phone: '', visible: true, category: 'executive', rosterVersion: 'tdusasl-2026-v1' }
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
        toast.setAttribute('role', type === 'error' ? 'alert' : 'status');
        toast.innerHTML = `
            <span class="toast-icon" aria-hidden="true">${icons[type]}</span>
            <span class="toast-message">${AdminUtils.sanitizeHTML(message)}</span>
            <button type="button" class="toast-close" aria-label="Dismiss notification"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg></button>
        `;

        container.appendChild(toast);

        let removed = false;
        let autoTimer = null;
        const removeToast = () => {
            if (removed) return;
            removed = true;
            if (autoTimer) clearTimeout(autoTimer);
            toast.classList.add('removing');
            let finished = false;
            const finish = () => {
                if (finished) return;
                finished = true;
                toast.remove();
            };
            toast.addEventListener('animationend', finish, { once: true });
            // Fallback if animations are disabled or never fire.
            setTimeout(finish, 320);
        };

        toast.querySelector('.toast-close').addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            removeToast();
        });
        autoTimer = setTimeout(removeToast, duration);
    },

    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.hidden = false;
            modal.classList.add('visible');
            document.body.style.overflow = 'hidden';
            modal.querySelector('[autofocus]')?.focus();
        }
    },

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.hidden = true;
            modal.classList.remove('visible');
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
            modal.classList.add('visible');
            document.body.style.overflow = 'hidden';

            const cleanup = (result) => {
                modal.hidden = true;
                modal.classList.remove('visible');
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

    /**
     * Resize/compress an uploaded image in the browser for safe storage in KV.
     * Returns a JPEG data URL, center-cropped to a square when `square` is true.
     */
    async resizeImageFile(file, options = {}) {
        const { maxSize = 512, quality = 0.82, maxBytes = 250 * 1024, square = true } = options;

        if (!file) throw new Error('Please choose an image file.');
        if (!file.type || !file.type.startsWith('image/')) {
            throw new Error('Please choose an image file (JPG, PNG or WebP).');
        }
        if (file.size > 25 * 1024 * 1024) {
            throw new Error('That image is too large. Please choose a file under 25 MB.');
        }

        const sourceUrl = await this.readFileAsDataURL(file);
        const img = await new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = () => reject(new Error('Could not read that image. Try a JPG, PNG or WebP file.'));
            image.src = sourceUrl;
        });

        const width = img.naturalWidth || img.width;
        const height = img.naturalHeight || img.height;
        if (!width || !height) throw new Error('Could not read that image.');

        let sx = 0, sy = 0, sw = width, sh = height;
        if (square) {
            const side = Math.min(width, height);
            sx = (width - side) / 2;
            sy = (height - side) / 2;
            sw = side;
            sh = side;
        }

        const scale = Math.min(1, maxSize / Math.max(sw, sh));
        const outW = Math.max(1, Math.round(sw * scale));
        const outH = Math.max(1, Math.round(sh * scale));

        const canvas = document.createElement('canvas');
        canvas.width = outW;
        canvas.height = outH;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Image processing is not available in this browser.');

        // White background keeps transparent PNGs looking clean when saved as JPEG.
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, outW, outH);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);

        let q = quality;
        let out = canvas.toDataURL('image/jpeg', q);
        while (out.length * 0.75 > maxBytes && q > 0.5) {
            q = Math.max(0.5, q - 0.08);
            out = canvas.toDataURL('image/jpeg', q);
        }
        return out;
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
        this._committeeRosterNeedsSync = false;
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

    async _loadCanonicalCommittee2026() {
        try {
            const res = await fetch(ADMIN_CONFIG.staticUrls.committee, { cache: 'no-store' });
            if (!res.ok) return [];
            const list = await res.json();
            if (!Array.isArray(list)) return [];
            return list.filter(member => String(member.year) === '2026' && member.rosterVersion === 'tdusasl-2026-v1');
        } catch (e) {
            return [];
        }
    }

    /**
     * Seed the 2026 executive committee from the bundled tdusasl.com roster when
     * Cloudflare KV still holds older/partial 2026 entries. Existing phone numbers
     * and intentionally hidden/custom-photo entries are preserved.
     */
    async _mergeCommittee2026Roster(committee) {
        if (!Array.isArray(committee)) return committee;
        const hasRosterMarker = committee.some(member =>
            String(member.year) === '2026' && member.rosterVersion === 'tdusasl-2026-v1'
        );
        if (hasRosterMarker) return committee;

        const canonical = await this._loadCanonicalCommittee2026();
        if (!canonical.length) return committee;

        const merged = committee.map(member => ({ ...member }));
        canonical.forEach(entry => {
            const index = merged.findIndex(member =>
                String(member.year) === '2026' &&
                (member.positionId === entry.positionId || member.id === entry.id)
            );
            if (index === -1) {
                merged.push({ ...entry });
                return;
            }
            const existing = merged[index];
            const sameName = String(existing.name || '').trim() === String(entry.name || '').trim();
            const hasCustomPhoto = existing.photo && !String(existing.photo).includes('placeholder');
            merged[index] = {
                ...entry,
                phone: existing.phone || entry.phone || '',
                ...(existing.visible === false ? { visible: false } : {}),
                ...(sameName && hasCustomPhoto ? { photo: existing.photo } : {})
            };
        });
        return merged;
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

        const storageEntries = Object.entries(ADMIN_CONFIG.storage).filter(
            ([key]) => key !== 'auth' && key !== 'theme' && key !== 'activity'
        );

        // Fetch static fallbacks in parallel for keys that are not in KV yet.
        const staticKeys = storageEntries
            .map(([key]) => key)
            .filter(key => !ADMIN_CONFIG.yearKeys.includes(key) && !Object.prototype.hasOwnProperty.call(serverData, key));
        const staticResults = {};
        await Promise.all(staticKeys.map(async key => {
            staticResults[key] = await this._fetchStatic(key);
        }));

        for (const [key, storageKey] of storageEntries) {
            if (ADMIN_CONFIG.yearKeys.includes(key)) {
                const value = this._pickYear(key, serverData, storageKey);
                this.data[key] = value;
                try { localStorage.setItem(storageKey, value); } catch (e) { /* ignore */ }
                continue;
            }

            let data;
            let source = 'default';
            if (Object.prototype.hasOwnProperty.call(serverData, key)) {
                data = serverData[key];
                source = 'server';
            } else if (staticResults[key] !== null && staticResults[key] !== undefined) {
                data = staticResults[key];
                source = 'static';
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
            console.log(`DataStore: Loaded ${key} (${source})`);
        }

        if (Array.isArray(this.data.committee)) {
            const mergedCommittee = await this._mergeCommittee2026Roster(this.data.committee);
            if (mergedCommittee !== this.data.committee) {
                this.data.committee = mergedCommittee;
                try {
                    localStorage.setItem(ADMIN_CONFIG.storage.committee, JSON.stringify(mergedCommittee));
                } catch (e) { /* ignore quota errors */ }
                // Persist automatically once the admin session is confirmed.
                this._committeeRosterNeedsSync = this.kvEnabled;
            }
        }

        console.log(`DataStore initialization complete (KV ${this.kvEnabled ? 'enabled' : 'not configured'})`);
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
// Auth Manager - Google Sign-In + server sessions (1 hour)
// ============================================================================
class AuthManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.isAuthenticated = false;
        this.currentUserEmail = null;
        this.currentUserName = null;
        this.googleClientId = '';
        this.devLogin = false;
        this.configured = false;
        this.loginInProgress = false;
        this.sessionTimer = null;
        this.googleScriptPromise = null;
        this.googleInitializedFor = null;
        this.hasAutoPrompted = false;
        this.init();
    }

    async init() {
        // Bind logout
        document.querySelector(ADMIN_CONFIG.selectors.logoutBtn)?.addEventListener('click', () => this.logout());

        // Local development form (only shown when /api/session reports devLogin)
        this.bindDevLogin();

        // React to expired sessions / revoked access reported by the data store
        window.addEventListener('tdusa:unauthorized', () => {
            if (!this.isAuthenticated) return;
            this.expireSession('Your session has expired or your access was removed. Please sign in again.');
        });

        await this.checkSession();
        console.log('AuthManager initialized (Google Sign-In sessions)');
    }

    async checkSession() {
        let data = null;
        try {
            const res = await fetch('/api/session', {
                cache: 'no-store',
                credentials: 'same-origin'
            });
            if (res.ok) data = await res.json();
        } catch (e) {
            console.warn('Session check failed:', e);
        }

        if (data) {
            this.googleClientId = data.googleClientId || '';
            this.devLogin = !!data.devLogin;
            this.configured = !!data.configured;
            if (data.authenticated && data.user) {
                this.applySession(data.user, data.expiresAt);
                return;
            }
        }

        // No valid session - show login screen
        this.showLoginScreen();
        this.setupLoginScreen({ autoPrompt: true });
    }

    applySession(user, expiresAt) {
        this.isAuthenticated = true;
        this.currentUserEmail = (user && user.email) || null;
        this.currentUserName = (user && user.name) || this.currentUserEmail;
        this.showAdminApp();
        this.updateUserDisplay();
        this.scheduleSessionExpiry(expiresAt);
        window.dispatchEvent(new CustomEvent('tdusa:auth-changed', {
            detail: { authenticated: true, email: this.currentUserEmail }
        }));
    }

    scheduleSessionExpiry(expiresAt) {
        this.clearSessionTimer();
        if (!expiresAt) return;
        const delay = Math.max(1000, Number(expiresAt) - Date.now() + 500);
        this.sessionTimer = setTimeout(() => {
            this.expireSession('Your session expired after 1 hour. Please sign in again.');
        }, delay);
    }

    clearSessionTimer() {
        if (this.sessionTimer) {
            clearTimeout(this.sessionTimer);
            this.sessionTimer = null;
        }
    }

    expireSession(message) {
        if (!this.isAuthenticated && !message) return;
        this.clearSessionTimer();
        this.destroySession();
        this.showLoginScreen();
        this.setupLoginScreen({ autoPrompt: false });
        if (message) AdminUtils.showToast(message, 'warning', 6000);
        window.dispatchEvent(new CustomEvent('tdusa:auth-changed', { detail: { authenticated: false } }));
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

    setStatus(message) {
        const el = document.querySelector(ADMIN_CONFIG.selectors.loginStatus);
        if (el) el.textContent = message || '';
    }

    showError(message) {
        const el = document.querySelector(ADMIN_CONFIG.selectors.loginError);
        if (el) {
            el.textContent = message;
            el.classList.add('visible');
        }
    }

    hideError() {
        document.querySelector(ADMIN_CONFIG.selectors.loginError)?.classList.remove('visible');
    }

    loadGoogleScript() {
        if (window.google && window.google.accounts && window.google.accounts.id) {
            return Promise.resolve();
        }
        if (this.googleScriptPromise) return this.googleScriptPromise;

        this.googleScriptPromise = new Promise((resolve, reject) => {
            const existing = document.querySelector('script[data-google-gis]');
            if (existing) {
                existing.addEventListener('load', () => resolve());
                existing.addEventListener('error', () => reject(new Error('Could not load Google Sign-In.')));
                return;
            }
            const script = document.createElement('script');
            // hl=en forces the Google button and One Tap prompt to always appear in English
            script.src = 'https://accounts.google.com/gsi/client?hl=en';
            script.async = true;
            script.defer = true;
            script.dataset.googleGis = 'true';
            script.onload = () => resolve();
            script.onerror = () => {
                this.googleScriptPromise = null;
                reject(new Error('Could not load Google Sign-In. Check your internet connection and try again.'));
            };
            document.head.appendChild(script);
        });
        return this.googleScriptPromise;
    }

    async setupLoginScreen({ autoPrompt = false } = {}) {
        this.hideError();
        this.setStatus('');

        const buttonEl = document.querySelector(ADMIN_CONFIG.selectors.googleButton);
        const warningEl = document.querySelector(ADMIN_CONFIG.selectors.loginConfigWarning);
        const devForm = document.querySelector(ADMIN_CONFIG.selectors.devLoginForm);
        if (buttonEl) {
            buttonEl.innerHTML = '';
            buttonEl.hidden = false;
        }
        if (devForm) devForm.hidden = !this.devLogin;

        const canUseGoogle = !!this.googleClientId && !!window.isSecureContext;
        if (!canUseGoogle) {
            if (buttonEl) buttonEl.hidden = true;
            if (!this.devLogin) {
                if (warningEl) {
                    warningEl.hidden = false;
                    if (this.googleClientId) {
                        warningEl.innerHTML = '<strong>Google Sign-In needs HTTPS.</strong> Open the admin panel over https:// (or use local development sign-in on localhost).';
                    }
                }
                this.setStatus('');
                return;
            }
            if (warningEl) warningEl.hidden = true;
            this.setStatus('Using local development sign-in.');
            return;
        }

        if (warningEl) warningEl.hidden = true;

        try {
            await this.loadGoogleScript();
        } catch (err) {
            this.showError(err.message || 'Could not load Google Sign-In.');
            return;
        }

        const googleId = window.google.accounts.id;
        if (this.googleInitializedFor !== this.googleClientId) {
            googleId.initialize({
                client_id: this.googleClientId,
                callback: (response) => this.handleGoogleCredential(response),
                auto_select: true,
                cancel_on_tap_outside: true,
                ux_mode: 'popup',
                context: 'signin'
            });
            this.googleInitializedFor = this.googleClientId;
        }

        const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'filled_black' : 'outline';
        try {
            googleId.renderButton(buttonEl, {
                type: 'standard',
                theme,
                size: 'large',
                text: 'continue_with',
                shape: 'pill',
                logo_alignment: 'center',
                width: Math.min(320, Math.max(220, buttonEl?.clientWidth || 320))
            });
        } catch (err) {
            console.warn('Google button render failed:', err);
        }

        if (autoPrompt && !this.hasAutoPrompted) {
            this.hasAutoPrompted = true;
            this.setStatus('Checking for a signed-in Google account…');
            try {
                googleId.prompt((notification) => {
                    if (!notification) return;
                    const notDisplayed = notification.isNotDisplayed && notification.isNotDisplayed();
                    const skipped = notification.isSkippedMoment && notification.isSkippedMoment();
                    const dismissed = notification.isDismissedMoment && notification.isDismissedMoment();
                    if (notDisplayed || skipped || dismissed) {
                        this.setStatus('Click "Continue with Google" to sign in.');
                    }
                });
            } catch (err) {
                this.setStatus('Click "Continue with Google" to sign in.');
            }
        } else {
            this.setStatus('Click "Continue with Google" to sign in.');
        }
    }

    async handleGoogleCredential(response) {
        if (!response || !response.credential) {
            this.showError('Google sign-in did not return a credential. Please try again.');
            return;
        }
        await this.submitLogin({ credential: response.credential }, 'Verifying your Google account…');
    }

    bindDevLogin() {
        const form = document.querySelector(ADMIN_CONFIG.selectors.devLoginForm);
        form?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const input = document.querySelector(ADMIN_CONFIG.selectors.devLoginEmail);
            const email = (input?.value || '').trim().toLowerCase();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                this.showError('Please enter a valid email address.');
                return;
            }
            await this.submitLogin({ email }, 'Signing you in…');
        });
    }

    async submitLogin(payload, statusMessage) {
        if (this.loginInProgress) return;
        this.loginInProgress = true;
        this.hideError();
        this.setStatus(statusMessage || 'Signing you in…');
        const devBtn = document.querySelector(ADMIN_CONFIG.selectors.devLoginBtn);
        this.setDevButtonLoading(devBtn, true);

        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            let data = {};
            try { data = await res.json(); } catch (e) { /* ignore */ }

            if (!res.ok) {
                throw new Error(data.error || (res.status === 503
                    ? 'Admin login is not configured on the server yet.'
                    : 'Sign-in failed. Please try again.'));
            }

            this.setStatus('');
            const expiresAt = data.expiresIn ? Date.now() + data.expiresIn * 1000 : undefined;
            this.applySession(data.user || {}, expiresAt);
            AdminUtils.showToast('Welcome to TDUSA Admin Panel!', 'success');
        } catch (error) {
            console.error('Login error:', error);
            const message = (error && error.message === 'Failed to fetch')
                ? 'Could not reach the server. Please try again.'
                : (error.message || 'Sign-in failed. Please try again.');
            this.showError(message);
            this.setStatus('');
        } finally {
            this.loginInProgress = false;
            this.setDevButtonLoading(devBtn, false);
        }
    }

    setDevButtonLoading(btn, loading) {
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
        try {
            window.google?.accounts?.id?.disableAutoSelect?.();
        } catch (e) { /* ignore */ }
        this.clearSessionTimer();
        this.destroySession();
        AdminUtils.showToast('Logged out successfully', 'info');
        this.showLoginScreen();
        this.hasAutoPrompted = true; // don't auto re-login right after an explicit logout
        await this.setupLoginScreen({ autoPrompt: false });
        window.dispatchEvent(new CustomEvent('tdusa:auth-changed', { detail: { authenticated: false } }));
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
}


// ============================================================================
// Theme Manager
// ============================================================================
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem(ADMIN_CONFIG.storage.theme) ||
                     (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        this.toggleBtn = document.querySelector(ADMIN_CONFIG.selectors.themeToggle);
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
        this.toggleBtn?.addEventListener('click', () => this.toggle());
    }
}

// ============================================================================
// Sidebar Manager
// ============================================================================
class SidebarManager {
    constructor() {
        this.app = document.querySelector('.admin-app');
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
        this.syncToggleState();
        window.addEventListener('resize', () => {
            if (this.isMobile()) {
                this.app?.classList.remove('sidebar-collapsed');
            } else {
                this.sidebar?.classList.remove('open');
                this.backdrop?.classList.remove('visible');
            }
            this.syncToggleState();
        }, { passive: true });
    }

    isMobile() {
        return window.matchMedia('(max-width: 1024px)').matches;
    }

    syncToggleState() {
        if (!this.toggle) return;
        const expanded = this.isMobile()
            ? !!this.sidebar?.classList.contains('open')
            : !this.app?.classList.contains('sidebar-collapsed');
        this.toggle.setAttribute('aria-expanded', String(expanded));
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
        if (this.isMobile()) {
            this.app?.classList.remove('sidebar-collapsed');
            const open = this.sidebar.classList.toggle('open');
            this.backdrop.classList.toggle('visible', open);
        } else {
            this.app.classList.toggle('sidebar-collapsed');
            this.sidebar.classList.remove('open');
            this.backdrop.classList.remove('visible');
        }
        this.syncToggleState();
    }

    closeSidebar() {
        this.sidebar.classList.remove('open');
        this.backdrop.classList.remove('visible');
        this.syncToggleState();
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
        this.dataStore.subscribe('committeeYear', () => this.refreshServiceYearsStat());
    }

    refreshServiceYearsStat() {
        const editor = document.getElementById('hero-stats-editor');
        if (!editor) return;
        editor.querySelectorAll('.stat-editor-item').forEach(item => {
            const label = item.querySelector('.stat-label')?.value || '';
            if (!/years?\s+of\s+service/i.test(label)) return;
            const valueInput = item.querySelector('.stat-value');
            if (valueInput) valueInput.value = `${this.getServiceYears()}+`;
        });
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
        document.getElementById('hero-badge').value = String(hero.badge || '').replace(/\b1995\b/g, String(ADMIN_CONFIG.foundingYear));
        document.getElementById('hero-title').value = hero.title;
        document.getElementById('hero-subtitle').value = hero.subtitle;
        document.getElementById('hero-btn-primary').value = hero.btnPrimary;
        document.getElementById('hero-btn-secondary').value = hero.btnSecondary;
        this.renderStatsEditor(hero.stats);
    }

    getServiceYears() {
        const year = parseInt(
            this.dataStore.get('committeeYear') ||
            localStorage.getItem(ADMIN_CONFIG.storage.committeeYear) ||
            ADMIN_CONFIG.defaultYear,
            10
        );
        return Math.max(0, (Number.isFinite(year) ? year : new Date().getFullYear()) - ADMIN_CONFIG.foundingYear + 1);
    }

    renderStatsEditor(stats = null) {
        const container = document.getElementById('hero-stats-editor');
        const defaultStats = [
            { label: 'Active Members', value: '800+' },
            { label: 'Annual Events', value: '25+' },
            { label: 'Universities', value: '15+' },
            { label: 'Years of Service', value: `${this.getServiceYears()}+` }
        ];
        const data = stats || defaultStats;

        container.innerHTML = data.map((stat, index) => {
            const isServiceYears = /years?\s+of\s+service/i.test(stat.label || '');
            const value = isServiceYears ? `${this.getServiceYears()}+` : stat.value;
            return `
            <div class="stat-editor-item" data-index="${index}">
                <input type="text" class="stat-label" placeholder="Label" value="${AdminUtils.sanitizeHTML(stat.label)}">
                <input type="text" class="stat-value" placeholder="Value" value="${AdminUtils.sanitizeHTML(value)}"${isServiceYears ? ' readonly title="Calculated automatically from the current committee year"' : ''}>
                <button type="button" class="btn-icon" data-delete="${index}" aria-label="Delete stat"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
            </div>
        `;
        }).join('');

        container.querySelectorAll('[data-delete]').forEach(btn => {
            btn.addEventListener('click', () => this.deleteStat(parseInt(btn.dataset.delete)));
        });
    }

    getStatsFromEditor() {
        const items = document.querySelectorAll('#hero-stats-editor .stat-editor-item');
        return Array.from(items).map(item => {
            const label = item.querySelector('.stat-label').value || 'Label';
            const isServiceYears = /years?\s+of\s+service/i.test(label);
            return {
                label,
                value: isServiceYears ? `${this.getServiceYears()}+` : (item.querySelector('.stat-value').value || 'Value')
            };
        });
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
            <button type="button" class="btn-icon" data-delete="${index}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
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
                <button type="button" class="btn-icon" data-delete="${index}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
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
            <button type="button" class="btn-icon" data-delete="${index}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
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
                <button type="button" class="btn-icon" data-delete="${index}" aria-label="Delete value"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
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
            <button type="button" class="btn-icon" data-delete="${index}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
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
        const defaults = ADMIN_CONFIG.defaultData.content.contact;
        const legacyMapUrl = 'https://www.google.com/maps?q=Town+Hall+Premises,+Dockyard+Road,+Trincomalee,+Sri+Lanka&output=embed';
        const mapUrl = !contact.mapUrl || contact.mapUrl === legacyMapUrl ? defaults.mapUrl : contact.mapUrl;
        document.getElementById('contact-address').value = contact.address || defaults.address;
        document.getElementById('contact-phones').value = (contact.phones || defaults.phones).join('\n');
        document.getElementById('contact-emails').value = (contact.emails || defaults.emails).join('\n');
        document.getElementById('contact-map-url').value = mapUrl;
        const mapLink = document.getElementById('contact-map-link');
        if (mapLink) mapLink.value = contact.mapLink || defaults.mapLink;
    }

    saveContact(e) {
        e.preventDefault();
        const content = this.dataStore.get('content');
        content.contact = {
            address: document.getElementById('contact-address').value,
            phones: document.getElementById('contact-phones').value.split('\n').filter(p => p.trim()),
            emails: document.getElementById('contact-emails').value.split('\n').filter(e => e.trim()),
            mapUrl: document.getElementById('contact-map-url').value,
            mapLink: document.getElementById('contact-map-link')?.value || ''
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
// Committee Manager (Fixed 14 Positions - matching the real committee structure)
// ============================================================================
class CommitteeManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
        // Fixed positions for the Executive Committee (14 positions)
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
            { id: 'member-5', title: 'Member', category: 'executive' },
            { id: 'mutur-east', title: 'Mutur East', category: 'executive' },
            { id: 'mutur-west', title: 'Mutur West', category: 'executive' }
        ];
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadCurrentYear();
        this.renderTable();
        this.dataStore.subscribe('committee', () => {
            if (this._skipNextRender) {
                this._skipNextRender = false;
                return;
            }
            this.renderTable();
        });
    }

    bindEvents() {
        const yearSelector = document.getElementById('current-committee-year');
        yearSelector?.addEventListener('change', (e) => this.onYearChange(e.target.value));
    }

    loadCurrentYear(preferredYear) {
        const savedYear = String(
            preferredYear ||
            this.dataStore.get('committeeYear') ||
            localStorage.getItem(ADMIN_CONFIG.storage.committeeYear) ||
            ADMIN_CONFIG.defaultYear
        );
        this.currentYear = savedYear;
        const yearSelector = document.getElementById('current-committee-year');
        if (yearSelector) {
            // Selectable range: two years before the default year through 2040
            const startYear = Math.min(parseInt(ADMIN_CONFIG.defaultYear, 10) - 2, parseInt(savedYear, 10) || ADMIN_CONFIG.defaultYear);
            const endYear = Math.max(ADMIN_CONFIG.maxYear, parseInt(savedYear, 10) || 0);
            const years = [];
            for (let y = endYear; y >= startYear; y--) years.push(String(y));
            yearSelector.innerHTML = years.map(y => `<option value="${y}">${y}</option>`).join('');
            yearSelector.value = this.currentYear;
        }
        const label = document.getElementById('committee-year-label');
        if (label) label.textContent = this.currentYear;
    }

    async onYearChange(year) {
        this.currentYear = String(year);
        // Rebuild the selector for the chosen year without reading the previous saved value.
        this.loadCurrentYear(this.currentYear);
        this.renderTable();
        AdminUtils.showToast(`Committee year changed to ${this.currentYear}`, 'success');
        await this.dataStore.set('committeeYear', this.currentYear);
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
                    phone: '',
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
                    <td colspan="4" style="text-align: center; padding: 3rem; color: var(--color-text-muted);">
                        No committee members for ${AdminUtils.sanitizeHTML(this.currentYear)}
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = rows.map(member => {
            const placeholder = '/assets/images/committee/placeholder.svg';
            const photo = member.photo || placeholder;
            const hasPhoto = !photo.includes('placeholder');
            const canReset = hasPhoto && photo !== placeholder;
            const positionLabel = member.position || member.title || '';

            return `
            <tr data-id="${AdminUtils.sanitizeHTML(member.id)}" data-position-id="${AdminUtils.sanitizeHTML(member.positionId || '')}">
                <td>${AdminUtils.sanitizeHTML(positionLabel)}</td>
                <td>
                    <div class="member-photo-editor">
                        <img src="${AdminUtils.sanitizeHTML(photo)}" alt="${AdminUtils.sanitizeHTML(member.name || '')}" class="member-photo" onerror="this.onerror=null;this.src='${placeholder}'">
                        <div class="member-photo-controls">
                            <button type="button" class="photo-upload-btn" data-photo-upload aria-label="Upload photo for ${AdminUtils.sanitizeHTML(positionLabel)}">
                                <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M9 3L7.17 5H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.17L15 3H9zm3 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-2a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/></svg>
                                <span>${hasPhoto ? 'Change' : 'Add photo'}</span>
                            </button>
                            ${canReset ? `<button type="button" class="photo-reset-btn" data-photo-reset aria-label="Remove photo for ${AdminUtils.sanitizeHTML(positionLabel)}" title="Remove photo"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>` : ''}
                        </div>
                        <input type="file" class="member-photo-input" accept="image/*" hidden>
                    </div>
                </td>
                <td>
                    <input type="text" class="inline-edit-name" value="${AdminUtils.sanitizeHTML(member.name || '')}" placeholder="Enter name" data-id="${AdminUtils.sanitizeHTML(member.id)}" data-position-id="${AdminUtils.sanitizeHTML(member.positionId || '')}" aria-label="Edit name for ${AdminUtils.sanitizeHTML(positionLabel)}">
                </td>
                <td>
                    <input type="tel" class="inline-edit-phone" value="${AdminUtils.sanitizeHTML(member.phone || '')}" placeholder="+94 XX XXX XXXX" data-id="${AdminUtils.sanitizeHTML(member.id)}" data-position-id="${AdminUtils.sanitizeHTML(member.positionId || '')}" aria-label="Edit phone for ${AdminUtils.sanitizeHTML(positionLabel)}">
                </td>
            </tr>
        `}).join('');

        this.bindInlineEdits();
        this.bindPhotoEdits();
    }

    bindInlineEdits() {
        document.querySelectorAll('#committee-tbody .inline-edit-name, #committee-tbody .inline-edit-phone').forEach(input => {
            input.addEventListener('blur', (e) => this.saveInlineEdit(e.target));
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.target.blur();
                }
            });
        });
    }

    bindPhotoEdits() {
        document.querySelectorAll('#committee-tbody .photo-upload-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                btn.closest('tr')?.querySelector('.member-photo-input')?.click();
            });
        });

        document.querySelectorAll('#committee-tbody .member-photo-input').forEach(input => {
            input.addEventListener('change', (e) => this.handlePhotoUpload(e.target));
        });

        document.querySelectorAll('#committee-tbody .photo-reset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const row = btn.closest('tr');
                this.resetPhoto(row?.dataset.id, row?.dataset.positionId);
            });
        });
    }

    async handlePhotoUpload(input) {
        const file = input.files && input.files[0];
        const row = input.closest('tr');
        const id = row?.dataset.id || '';
        const positionId = row?.dataset.positionId || '';
        if (!file || !positionId) return;

        const btn = row.querySelector('.photo-upload-btn');
        const label = btn?.querySelector('span');
        const originalLabel = label ? label.textContent : '';
        if (btn) btn.disabled = true;
        if (label) label.textContent = 'Uploading...';

        try {
            const photo = await AdminUtils.resizeImageFile(file, { maxSize: 512, quality: 0.82, maxBytes: 250 * 1024 });
            const committee = this.dataStore.get('committee') || [];
            let member = committee.find(m => m.id === id)
                || committee.find(m => m.positionId === positionId && String(m.year) === this.currentYear);

            if (!member) {
                const pos = this.fixedPositions.find(p => p.id === positionId);
                if (!pos) throw new Error('Could not find that committee position.');
                member = {
                    id: `${pos.id}-${this.currentYear}`,
                    positionId: pos.id,
                    position: pos.title,
                    title: pos.title,
                    category: pos.category,
                    name: '',
                    phone: '',
                    photo,
                    visible: true,
                    year: this.currentYear
                };
                committee.push(member);
            } else {
                member.photo = photo;
                if (!member.positionId) member.positionId = positionId;
                if (!member.year) member.year = this.currentYear;
            }

            const result = await this.dataStore.set('committee', committee);
            if (result?.ok === false) return;
            AdminUtils.showToast(`Photo updated for ${member.position || member.title || 'committee member'}`, 'success');
        } catch (err) {
            AdminUtils.showToast(err?.message || 'Could not upload photo', 'error', 6000);
        } finally {
            input.value = '';
            if (btn && btn.isConnected) {
                btn.disabled = false;
                if (label) label.textContent = originalLabel;
            }
        }
    }

    async resetPhoto(id, positionId) {
        const pos = this.fixedPositions.find(p => p.id === positionId);
        const label = pos?.title || 'this member';
        const confirmed = await AdminUtils.confirmAction(`Remove the photo for ${label}?`);
        if (!confirmed) return;

        const committee = this.dataStore.get('committee') || [];
        const member = committee.find(m => m.id === id)
            || committee.find(m => m.positionId === positionId && String(m.year) === this.currentYear);
        if (!member) return;

        member.photo = '/assets/images/committee/placeholder.svg';
        const result = await this.dataStore.set('committee', committee);
        if (result?.ok !== false) AdminUtils.showToast(`Photo removed for ${label}`, 'success');
    }

    saveInlineEdit(input) {
        const row = input.closest('tr');
        const id = input.dataset.id;
        const positionId = input.dataset.positionId;
        const nameInput = row?.querySelector('.inline-edit-name');
        const phoneInput = row?.querySelector('.inline-edit-phone');
        const name = (nameInput ? nameInput.value : '').trim();
        const phone = (phoneInput ? phoneInput.value : '').trim();

        const committee = this.dataStore.get('committee') || [];
        let member = committee.find(m => m.id === id) || committee.find(m => m.positionId === positionId && String(m.year) === this.currentYear);

        if (!member) {
            if (!name && !phone) return;
            const pos = this.fixedPositions.find(p => p.id === positionId);
            if (!pos) return;
            member = {
                id: `${pos.id}-${this.currentYear}`,
                positionId: pos.id,
                position: pos.title,
                title: pos.title,
                category: pos.category,
                name,
                phone,
                photo: '/assets/images/committee/placeholder.svg',
                visible: true,
                year: this.currentYear
            };
            committee.push(member);
        } else {
            if ((member.name || '') === name && (member.phone || '') === phone) return;
            member.name = name;
            member.phone = phone;
            if (!member.position) member.position = member.title;
            if (!member.title) member.title = member.position;
        }

        this._skipNextRender = true;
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
        this.updateYearLabel();
        this.renderTable();
        this.dataStore.subscribe('monitoringCommittee', () => this.renderTable());
        this.dataStore.subscribe('auditor', () => this.renderTable());
        this.dataStore.subscribe('committeeYear', () => {
            this.updateYearLabel();
            this.renderTable();
        });
    }

    getCurrentYear() {
        return String(
            this.dataStore.get('committeeYear') ||
            localStorage.getItem(ADMIN_CONFIG.storage.committeeYear) ||
            ADMIN_CONFIG.defaultYear
        );
    }

    updateYearLabel() {
        const el = document.getElementById('monitoring-year-label');
        if (el) el.textContent = this.getCurrentYear();
    }

    bindEvents() {
        // No add member button - positions are fixed
    }

    getMergedMembers() {
        const monitoring = this.dataStore.get('monitoringCommittee') || [];
        const auditor = this.dataStore.get('auditor') || null;
        const year = this.getCurrentYear();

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
                    type: 'monitoring',
                    year
                };
            }

            return {
                id: `${pos.id}-${year}`,
                positionId: pos.id,
                position: pos.title,
                title: pos.title,
                category: 'monitoring',
                type: 'monitoring',
                name: '',
                photo: '/assets/images/committee/placeholder.svg',
                year,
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
            const placeholder = '/assets/images/committee/placeholder.svg';
            const defaultPhoto = isAuditor ? '/assets/images/patron/auditor.jpg' : placeholder;
            const photo = member.photo || defaultPhoto;
            const hasPhoto = !!photo && !photo.includes('placeholder');
            const canReset = hasPhoto && photo !== defaultPhoto;

            return `
            <tr data-id="${AdminUtils.sanitizeHTML(member.id)}" data-position-id="${AdminUtils.sanitizeHTML(member.positionId)}">
                <td><span class="type-badge ${typeClass}">${typeLabel}</span></td>
                <td>${AdminUtils.sanitizeHTML(displayTitle)}</td>
                <td>
                    <div class="member-photo-editor">
                        <img src="${AdminUtils.sanitizeHTML(photo)}" alt="${AdminUtils.sanitizeHTML(member.name || '')}" class="member-photo" onerror="this.onerror=null;this.src='${placeholder}'">
                        <div class="member-photo-controls">
                            <button type="button" class="photo-upload-btn" data-photo-upload aria-label="Upload photo for ${AdminUtils.sanitizeHTML(displayTitle)}">
                                <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M9 3L7.17 5H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.17L15 3H9zm3 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-2a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/></svg>
                                <span>${hasPhoto ? 'Change' : 'Add photo'}</span>
                            </button>
                            ${canReset ? `<button type="button" class="photo-reset-btn" data-photo-reset aria-label="Remove photo for ${AdminUtils.sanitizeHTML(displayTitle)}" title="Remove photo"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>` : ''}
                        </div>
                        <input type="file" class="member-photo-input" accept="image/*" hidden>
                    </div>
                </td>
                <td>
                    <input type="text" class="inline-edit-name" value="${AdminUtils.sanitizeHTML(member.name || '')}" placeholder="Enter name" data-id="${AdminUtils.sanitizeHTML(member.id)}" data-position-id="${AdminUtils.sanitizeHTML(member.positionId)}" aria-label="Edit name for ${AdminUtils.sanitizeHTML(displayTitle)}">
                </td>
            </tr>
        `}).join('');

        this.bindInlineEdits();
        this.bindPhotoEdits();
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

    bindPhotoEdits() {
        document.querySelectorAll('#monitoring-committee-tbody .photo-upload-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                btn.closest('tr')?.querySelector('.member-photo-input')?.click();
            });
        });

        document.querySelectorAll('#monitoring-committee-tbody .member-photo-input').forEach(input => {
            input.addEventListener('change', (e) => this.handlePhotoUpload(e.target));
        });

        document.querySelectorAll('#monitoring-committee-tbody .photo-reset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const row = btn.closest('tr');
                this.resetPhoto(row?.dataset.id, row?.dataset.positionId);
            });
        });
    }

    async handlePhotoUpload(input) {
        const file = input.files && input.files[0];
        const row = input.closest('tr');
        const id = row?.dataset.id || '';
        const positionId = row?.dataset.positionId || '';
        if (!file || !positionId) return;

        const btn = row.querySelector('.photo-upload-btn');
        const label = btn?.querySelector('span');
        const originalLabel = label ? label.textContent : '';
        if (btn) btn.disabled = true;
        if (label) label.textContent = 'Uploading...';

        try {
            const photo = await AdminUtils.resizeImageFile(file, { maxSize: 512, quality: 0.82, maxBytes: 250 * 1024 });

            if (positionId === 'auditor') {
                const auditor = {
                    id: 'aud-1',
                    position: 'Auditor',
                    ...(this.dataStore.get('auditor') || {}),
                    photo
                };
                const result = await this.dataStore.set('auditor', auditor);
                if (result?.ok !== false) AdminUtils.showToast('Photo updated for Auditor', 'success');
                return;
            }

            const year = this.getCurrentYear();
            const monitoring = this.dataStore.get('monitoringCommittee') || [];
            let member = monitoring.find(m => m.id === id) || monitoring.find(m => m.positionId === positionId);

            if (!member) {
                const pos = this.fixedPositions.find(p => p.id === positionId);
                if (!pos) throw new Error('Could not find that monitoring committee position.');
                member = {
                    id: `${pos.id}-${year}`,
                    positionId: pos.id,
                    position: pos.title,
                    title: pos.title,
                    category: 'monitoring',
                    type: 'monitoring',
                    name: '',
                    photo,
                    year,
                    visible: true
                };
                monitoring.push(member);
            } else {
                member.photo = photo;
                member.year = year;
                if (!member.positionId) member.positionId = positionId;
            }

            const result = await this.dataStore.set('monitoringCommittee', monitoring);
            if (result?.ok !== false) AdminUtils.showToast(`Photo updated for ${member.position || member.title || 'monitoring committee member'}`, 'success');
        } catch (err) {
            AdminUtils.showToast(err?.message || 'Could not upload photo', 'error', 6000);
        } finally {
            input.value = '';
            if (btn && btn.isConnected) {
                btn.disabled = false;
                if (label) label.textContent = originalLabel;
            }
        }
    }

    async resetPhoto(id, positionId) {
        const isAuditor = positionId === 'auditor';
        const pos = this.fixedPositions.find(p => p.id === positionId);
        const label = isAuditor ? 'Auditor' : (pos?.title || 'this member');
        const confirmed = await AdminUtils.confirmAction(`Remove the photo for ${label}?`);
        if (!confirmed) return;

        if (isAuditor) {
            const auditor = {
                id: 'aud-1',
                position: 'Auditor',
                ...(this.dataStore.get('auditor') || {}),
                photo: '/assets/images/patron/auditor.jpg'
            };
            const result = await this.dataStore.set('auditor', auditor);
            if (result?.ok !== false) AdminUtils.showToast('Photo removed for Auditor', 'success');
            return;
        }

        const monitoring = this.dataStore.get('monitoringCommittee') || [];
        const member = monitoring.find(m => m.id === id) || monitoring.find(m => m.positionId === positionId);
        if (!member) return;

        member.photo = '/assets/images/committee/placeholder.svg';
        const result = await this.dataStore.set('monitoringCommittee', monitoring);
        if (result?.ok !== false) AdminUtils.showToast(`Photo removed for ${label}`, 'success');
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
        const year = this.getCurrentYear();
        let member = monitoring.find(m => m.id === id) || monitoring.find(m => m.positionId === positionId);

        if (!member) {
            if (!name) return;
            const pos = this.fixedPositions.find(p => p.id === positionId);
            if (!pos) return;
            member = {
                id: `${pos.id}-${year}`,
                positionId: pos.id,
                position: pos.title,
                title: pos.title,
                category: 'monitoring',
                type: 'monitoring',
                name,
                photo: '/assets/images/committee/placeholder.svg',
                year,
                visible: true
            };
            monitoring.push(member);
        } else {
            if ((member.name || '') === name && String(member.year) === year) return;
            member.name = name;
            // The monitoring committee always follows the current executive year.
            member.year = year;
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
                        <button class="btn-icon" data-edit="${event.id}" aria-label="Edit"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
                        <button class="btn-icon delete" data-delete="${event.id}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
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
                        <button class="btn-icon" data-edit="${item.id}" aria-label="Edit"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
                        <button class="btn-icon delete" data-delete="${item.id}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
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

        const currentYear = parseInt(ADMIN_CONFIG.defaultYear, 10);
        const years = new Set([savedYear]);
        const maxYear = Math.max(ADMIN_CONFIG.maxYear, parseInt(savedYear, 10) || 0);
        for (let y = currentYear; y <= maxYear; y++) years.add(String(y));
        years.add(String(currentYear - 1));
        years.add(String(currentYear - 2));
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
                        <button class="btn-icon delete" data-delete="${AdminUtils.sanitizeHTML(indexNumber)}" aria-label="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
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
                    <button class="btn-icon delete-btn" data-id="${patron.id}" aria-label="Delete ${AdminUtils.sanitizeHTML(patron.name)}"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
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
// Admin Access Manager - owner + up to 4 extra Google accounts (KV backed)
// ============================================================================
class AdminAccessManager {
    constructor(authManager) {
        this.authManager = authManager;
        this.owner = 'smayurresh@gmail.com';
        this.admins = [];
        this.max = 4;
        this.saving = false;
        this.init();
    }

    init() {
        document.getElementById('admin-email-add-form')?.addEventListener('submit', (e) => this.handleAdd(e));
        window.addEventListener('tdusa:auth-changed', (e) => {
            if (e.detail && e.detail.authenticated) this.load();
        });
        if (this.authManager && this.authManager.isAuthenticated) this.load();
    }

    async load() {
        try {
            const res = await fetch('/api/admins', { cache: 'no-store', credentials: 'same-origin' });
            if (res.status === 401) return;
            const data = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(data.error || 'Failed to load admin access list.');
            this.owner = data.owner || this.owner;
            this.admins = Array.isArray(data.admins) ? data.admins : [];
            this.max = Number(data.max) || 4;
            this.render();
        } catch (err) {
            console.warn('Admin access load failed:', err);
            const countEl = document.getElementById('admin-emails-count');
            if (countEl) countEl.textContent = err.message || 'Could not load admin access list.';
        }
    }

    render() {
        const ownerEl = document.getElementById('owner-email-display');
        if (ownerEl) ownerEl.textContent = this.owner;

        const list = document.getElementById('admin-emails-list');
        const countEl = document.getElementById('admin-emails-count');
        const input = document.getElementById('new-admin-email');
        const addBtn = document.getElementById('add-admin-email-btn');
        const me = (this.authManager && this.authManager.currentUserEmail || '').toLowerCase();
        const full = this.admins.length >= this.max;

        if (list) {
            const rows = [];

            rows.push(`
                <div class="admin-email-item" role="listitem">
                    <div class="admin-email-info">
                        <div class="admin-email-avatar">${AdminUtils.sanitizeHTML(AdminUtils.getInitials(this.owner))}</div>
                        <div class="admin-email-details">
                            <span class="admin-email-address">${AdminUtils.sanitizeHTML(this.owner)}</span>
                            <div>
                                <span class="admin-email-badge owner">Owner</span>
                                ${me === this.owner ? '<span class="admin-email-badge you">You</span>' : ''}
                                <span class="admin-email-badge locked">Fixed</span>
                            </div>
                        </div>
                    </div>
                    <div class="admin-email-actions">
                        <button type="button" class="btn-icon" disabled aria-label="Owner email cannot be removed" title="The owner email cannot be removed">
                            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6z"/></svg>
                        </button>
                    </div>
                </div>
            `);

            if (this.admins.length === 0) {
                rows.push('<p class="admin-email-empty">No extra admin emails yet. Add up to ' + this.max + ' Google accounts below.</p>');
            } else {
                this.admins.forEach(email => {
                    rows.push(`
                        <div class="admin-email-item" role="listitem">
                            <div class="admin-email-info">
                                <div class="admin-email-avatar">${AdminUtils.sanitizeHTML(AdminUtils.getInitials(email))}</div>
                                <div class="admin-email-details">
                                    <span class="admin-email-address">${AdminUtils.sanitizeHTML(email)}</span>
                                    <div>
                                        ${me === email ? '<span class="admin-email-badge you">You</span>' : ''}
                                    </div>
                                </div>
                            </div>
                            <div class="admin-email-actions">
                                <button type="button" class="btn-icon remove-admin-btn" data-email="${AdminUtils.sanitizeHTML(email)}" aria-label="Remove ${AdminUtils.sanitizeHTML(email)}" title="Remove access">
                                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
                                </button>
                            </div>
                        </div>
                    `);
                });
            }

            list.innerHTML = rows.join('');
            list.querySelectorAll('.remove-admin-btn').forEach(btn => {
                btn.addEventListener('click', () => this.removeAdmin(btn.dataset.email));
            });
        }

        if (countEl) {
            countEl.textContent = `${this.admins.length} of ${this.max} additional admin emails used`;
        }
        if (input) {
            input.disabled = full || this.saving;
            input.placeholder = full ? 'Maximum number of admin emails reached' : 'Add admin email (e.g. name@gmail.com)';
        }
        if (addBtn) addBtn.disabled = full || this.saving;
    }

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    async handleAdd(e) {
        e.preventDefault();
        const input = document.getElementById('new-admin-email');
        const email = (input?.value || '').trim().toLowerCase();

        if (!email || !this.isValidEmail(email)) {
            AdminUtils.showToast('Please enter a valid email address.', 'error');
            return;
        }
        if (email === this.owner) {
            AdminUtils.showToast('The owner email always has access.', 'info');
            return;
        }
        if (this.admins.includes(email)) {
            AdminUtils.showToast('That email is already an admin.', 'info');
            return;
        }
        if (this.admins.length >= this.max) {
            AdminUtils.showToast(`You can add at most ${this.max} additional admin emails.`, 'error');
            return;
        }

        await this.saveAdmins([...this.admins, email], input);
    }

    async removeAdmin(email) {
        const confirmed = await AdminUtils.confirmAction(`Remove ${email}? They will lose access immediately.`);
        if (!confirmed) return;
        await this.saveAdmins(this.admins.filter(item => item !== email));
    }

    async saveAdmins(nextAdmins, input) {
        if (this.saving) return;
        this.saving = true;
        this.render();
        try {
            const res = await fetch('/api/admins', {
                method: 'PUT',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ admins: nextAdmins })
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(data.error || 'Failed to update admin access.');

            this.owner = data.owner || this.owner;
            this.admins = Array.isArray(data.admins) ? data.admins : nextAdmins;
            this.max = Number(data.max) || this.max;
            if (input) input.value = '';
            AdminUtils.showToast('Admin access updated', 'success');

            const me = (this.authManager && this.authManager.currentUserEmail || '').toLowerCase();
            if (me && me !== this.owner && !this.admins.includes(me)) {
                this.saving = false;
                AdminUtils.showToast('Your admin access was removed.', 'warning', 6000);
                await this.authManager.logout();
                return;
            }
        } catch (err) {
            console.error('Admin access save failed:', err);
            AdminUtils.showToast(err.message || 'Failed to update admin access.', 'error');
            // Reload the authoritative list so the UI matches the server.
            this.saving = false;
            await this.load();
            return;
        } finally {
            this.saving = false;
        }
        this.render();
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
        // Initialize AuthManager first so the login screen is interactive immediately,
        // while content data loads in the background.
        this.modules.auth = new AuthManager(this.dataStore);

        window.addEventListener('tdusa:auth-changed', (event) => {
            if (event.detail && event.detail.authenticated) this.syncCommitteeRoster();
        });

        await this.dataStore.init();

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
        this.modules.adminAccess = new AdminAccessManager(this.modules.auth);
        this.modules.dashboard = new DashboardStats(this.dataStore);
        this.modules.activity = new ActivityFeed();

        // Update dashboard stats with new data sources
        this.modules.dashboard.dataStore.subscribe('patrons', () => this.modules.dashboard.updateStats());

        // If the session was already restored before DataStore finished loading,
        // push the seeded 2026 committee roster to KV now.
        if (this.modules.auth && this.modules.auth.isAuthenticated) {
            this.syncCommitteeRoster();
        }

        console.log('TDUSA Admin Panel initialized with Google Sign-In');
    }

    async syncCommitteeRoster() {
        if (!this.dataStore._committeeRosterNeedsSync) return;
        this.dataStore._committeeRosterNeedsSync = false;
        const committee = this.dataStore.get('committee');
        const result = await this.dataStore.save('committee', committee);
        if (result && result.ok) {
            console.log('Committee 2026 roster synced to Cloudflare KV');
        } else {
            this.dataStore._committeeRosterNeedsSync = true;
        }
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