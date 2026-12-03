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
        monitoringCommittee: 'tdusa-monitoring-committee',
        monitoringCommittee1: 'tdusa-monitoring-committee-1',
        monitoringCommittee2: 'tdusa-monitoring-committee-2',
        patrons: 'tdusa-patrons',
        auditor: 'tdusa-auditor',
        vizhuthuhal: 'tdusa-vizhuthuhal',
        eventSlide: 'tdusa-event-slide',
        pastPapers: 'tdusa-past-papers',
        events: 'tdusa-events',
        gallery: 'tdusa-gallery',
        pilotExam: 'tdusa-pilot-exam',
        activity: 'tdusa-activity',
        adminUsers: 'tdusa-admin-users'
    },
    // Fixed admin email - cannot be removed
    FIXED_ADMIN_EMAIL: 'smayurresh@gmail.com',
    // Default admin password (should be changed on first login)
    DEFAULT_ADMIN_PASSWORD: 'tdusa2024',
    // Maximum total admin users (1 fixed + configurable)
    MAX_ADMIN_USERS: 6,
    // Password requirements
    PASSWORD_MIN_LENGTH: 8,
    // Session duration (24 hours)
    SESSION_DURATION: 24 * 60 * 60 * 1000,
    // Selectors for new credentials-based login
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
            contact: {
                address: 'TDUSA Office\nTrincomalee District Secretariat\nInner Harbour Road\nTrincomalee 31000, Sri Lanka',
                phones: ['+94 77 123 4567', '+94 26 222 3344'],
                emails: ['info@tdusasl.com', 'pilotexam@tdusasl.com'],
                mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.5!2d81.23!3d8.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae5e8b8b8b8b8b%3A0x123456789!2sTrincomalee%20District%20Secretariat!5e0!3m2!1sen!2slk!4v123456789'
            }
        },
        committee: [
            // 2026 Committee (Current)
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
            { id: '13-2026', name: 'Harini Rajendran', position: 'Women\'s Representative', photo: '/assets/images/committee/harini.png', year: '2026' },
            // 2025 Committee (Past)
            { id: '1-2025', name: 'Arun Tharmalingam', position: 'President', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: '2-2025', name: 'Priya Sivakumar', position: 'Vice President', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: '3-2025', name: 'Kumar Rajaratnam', position: 'Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: '4-2025', name: 'Devi Navaratnam', position: 'Treasurer', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: '5-2025', name: 'Rajesh Kanesalingam', position: 'Academic Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: '6-2025', name: 'Anjali Mahendran', position: 'Events Coordinator', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: '7-2025', name: 'Suresh Kumar', position: 'Sports Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: '8-2025', name: 'Meera Kanesalingam', position: 'Media Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: '9-2025', name: 'Karthik Navaratnam', position: 'Cultural Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: '10-2025', name: 'Lakshmi Thavakumar', position: 'Welfare Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: '11-2025', name: 'Naveen Sivanesan', position: 'IT Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: '12-2025', name: 'Divya Tharmarajah', position: 'External Affairs', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            { id: '13-2025', name: 'Shalini Rajendran', position: 'Women\'s Representative', photo: '/assets/images/committee/placeholder.svg', year: '2025' },
            // 2024 Committee (Past)
            { id: '1-2024', name: 'Sivakumar Thuraisingam', position: 'President', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: '2-2024', name: 'Ganeshan Sivakumar', position: 'Vice President', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: '3-2024', name: 'Murugan Tharmalingam', position: 'Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: '4-2024', name: 'Ravichandran Rajaratnam', position: 'Treasurer', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: '5-2024', name: 'Balasubramaniam Prabhakaran', position: 'Academic Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: '6-2024', name: 'Kamala Mahendran', position: 'Events Coordinator', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: '7-2024', name: 'Ramesh Kumar', position: 'Sports Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: '8-2024', name: 'Sivanesan Kanesalingam', position: 'Media Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: '9-2024', name: 'Natarajan Navaratnam', position: 'Cultural Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: '10-2024', name: 'Lakshmanan Thavakumar', position: 'Welfare Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: '11-2024', name: 'Subramaniam Sivanesan', position: 'IT Secretary', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: '12-2024', name: 'Parvathi Tharmarajah', position: 'External Affairs', photo: '/assets/images/committee/placeholder.svg', year: '2024' },
            { id: '13-2024', name: 'Saraswathi Rajendran', position: 'Women\'s Representative', photo: '/assets/images/committee/placeholder.svg', year: '2024' }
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
            "20251234": { maths: 85, physics: 78, chemistry: 92, zscore: 1.847, rank: 12, examYear: '2025' },
            "20251235": { maths: 92, physics: 88, chemistry: 85, zscore: 2.103, rank: 5, examYear: '2025' },
            "20251236": { maths: 78, physics: 82, chemistry: 75, zscore: 0.923, rank: 45, examYear: '2025' },
            "20251237": { maths: 88, physics: 91, chemistry: 89, zscore: 2.341, rank: 3, examYear: '2025' },
            "20251238": { maths: 72, physics: 68, chemistry: 70, zscore: 0.456, rank: 78, examYear: '2025' },
            "20251239": { maths: 95, physics: 94, chemistry: 96, zscore: 2.876, rank: 1, examYear: '2025' },
            "20251240": { maths: 81, physics: 79, chemistry: 83, zscore: 1.234, rank: 28, examYear: '2025' },
            "20251241": { maths: 69, physics: 71, chemistry: 65, zscore: 0.123, rank: 112, examYear: '2025' },
            "20251242": { maths: 87, physics: 85, chemistry: 90, zscore: 2.012, rank: 8, examYear: '2025' },
            "20251243": { maths: 76, physics: 74, chemistry: 78, zscore: 0.678, rank: 62, examYear: '2025' }
        },
        patrons: [
            { id: 'p1', name: 'Prof. S. Srisatkunarajah', position: 'Vice Chancellor, Eastern University', photo: '/assets/images/patrons/patron-1.jpg' },
            { id: 'p2', name: 'Prof. V. Kanagasingam', position: 'Dean, Faculty of Science', photo: '/assets/images/patrons/patron-2.jpg' },
            { id: 'p3', name: 'Prof. T. Mugunthan', position: 'Dean, Faculty of Commerce', photo: '/assets/images/patrons/patron-3.jpg' },
            { id: 'p4', name: 'Dr. S. Tharmalingam', position: 'Senior Lecturer, Dept. of Physics', photo: '/assets/images/patrons/patron-4.jpg' }
        ],
        monitoringCommittee1: [
            { id: 'mc1-1', name: 'Arun Tharmalingam', position: 'Chief Monitor', photo: '/assets/images/committee/placeholder.svg' },
            { id: 'mc1-2', name: 'Priya Sivakumar', position: 'Senior Monitor', photo: '/assets/images/committee/placeholder.svg' },
            { id: 'mc1-3', name: 'Kumar Rajaratnam', position: 'Monitor', photo: '/assets/images/committee/placeholder.svg' },
            { id: 'mc1-4', name: 'Devi Navaratnam', position: 'Monitor', photo: '/assets/images/committee/placeholder.svg' }
        ],
        monitoringCommittee2: [
            { id: 'mc2-1', name: 'Rajesh Kanesalingam', position: 'Chief Monitor', photo: '/assets/images/committee/placeholder.svg' },
            { id: 'mc2-2', name: 'Anjali Mahendran', position: 'Senior Monitor', photo: '/assets/images/committee/placeholder.svg' },
            { id: 'mc2-3', name: 'Suresh Kumar', position: 'Monitor', photo: '/assets/images/committee/placeholder.svg' },
            { id: 'mc2-4', name: 'Meera Kanesalingam', position: 'Monitor', photo: '/assets/images/committee/placeholder.svg' }
        ],
        auditor: {
            id: 'aud-1',
            name: 'Mr. S. Thavakumar',
            position: 'Auditor',
            photo: '/assets/images/committee/placeholder.svg'
        },
        vizhuthuhal: {
            title: 'THIGAZHOZHI',
            subtitle: 'TDUSA\'s Annual Magazine - A collection of memories, achievements, and student voices',
            coverImage: 'https://tdusaimages.blob.core.windows.net/eventimgs/book.gif',
            downloadUrl: 'https://drive.google.com/drive/folders/1M9Naha--CE4kdcpD_5UbjW8R2kJRGe3W?usp=sharing',
            downloadText: 'GET YOUR E-BOOK HERE'
        },
        eventSlide: {
            title: 'Upcoming Event',
            description: 'Stay tuned for our next major event. We\'re planning something exciting for the TDUSA community!',
            image: '/assets/images/events/event-slide.jpg',
            ctaText: 'View All Events',
            ctaLink: '#events'
        },
        pastPapers: {
            bio: [
                { id: 'bio-1', title: 'Biology Pilot Exam 2024', year: '2024', fileUrl: '/assets/papers/bio-2024.pdf', fileType: 'pdf' },
                { id: 'bio-2', title: 'Biology Pilot Exam 2023', year: '2023', fileUrl: '/assets/papers/bio-2023.pdf', fileType: 'pdf' }
            ],
            maths: [
                { id: 'maths-1', title: 'Physical Science Pilot Exam 2024', year: '2024', fileUrl: '/assets/papers/maths-2024.pdf', fileType: 'pdf' },
                { id: 'maths-2', title: 'Physical Science Pilot Exam 2023', year: '2023', fileUrl: '/assets/papers/maths-2023.pdf', fileType: 'pdf' }
            ],
            commerce: [
                { id: 'commerce-1', title: 'Commerce Pilot Exam 2024', year: '2024', fileUrl: '/assets/papers/commerce-2024.pdf', fileType: 'pdf' },
                { id: 'commerce-2', title: 'Commerce Pilot Exam 2023', year: '2023', fileUrl: '/assets/papers/commerce-2023.pdf', fileType: 'pdf' }
            ],
            biotech: [
                { id: 'biotech-1', title: 'Bio Technology Pilot Exam 2024', year: '2024', fileUrl: '/assets/papers/biotech-2024.pdf', fileType: 'pdf' },
                { id: 'biotech-2', title: 'Bio Technology Pilot Exam 2023', year: '2023', fileUrl: '/assets/papers/biotech-2023.pdf', fileType: 'pdf' }
            ],
            etech: [
                { id: 'etech-1', title: 'Engineering Technology Pilot Exam 2024', year: '2024', fileUrl: '/assets/papers/etech-2024.pdf', fileType: 'pdf' },
                { id: 'etech-2', title: 'Engineering Technology Pilot Exam 2023', year: '2023', fileUrl: '/assets/papers/etech-2023.pdf', fileType: 'pdf' }
            ],
            arts: [
                { id: 'arts-1', title: 'Arts Pilot Exam 2024', year: '2024', fileUrl: '/assets/papers/arts-2024.pdf', fileType: 'pdf' },
                { id: 'arts-2', title: 'Arts Pilot Exam 2023', year: '2023', fileUrl: '/assets/papers/arts-2023.pdf', fileType: 'pdf' }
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
// Data Store
// ============================================================================
class DataStore {
    constructor() {
        this.data = {};
        this.listeners = new Map();
    }

    /**
     * Clean up committee data older than 2 years from current year
     * @param {Array} committeeData - Array of committee members
     * @returns {Array} - Filtered committee data
     */
    cleanupOldCommitteeData(committeeData) {
        if (!Array.isArray(committeeData)) return committeeData;

        const currentYear = parseInt(localStorage.getItem('tdusa-committee-year') || '2026', 10);
        const cutoffYear = currentYear - 2; // Keep current year and 2 previous years

        return committeeData.filter(member => {
            const memberYear = parseInt(member.year, 10);
            return !isNaN(memberYear) && memberYear >= cutoffYear;
        });
    }

    async init() {
        // Load all data from localStorage
        for (const [key, storageKey] of Object.entries(ADMIN_CONFIG.storage)) {
            // Skip keys that are handled separately (auth, theme, adminUsers)
            if (key === 'auth' || key === 'theme' || key === 'adminUsers') continue;

            try {
                const stored = localStorage.getItem(storageKey);
                let data;

                if (stored) {
                    data = JSON.parse(stored);

                    // Special handling for committee: ensure data exists for current year AND cleanup old data
                    if (key === 'committee') {
                        // First, clean up old data (older than 2 years)
                        data = this.cleanupOldCommitteeData(data);

                        const currentYear = localStorage.getItem('tdusa-committee-year') || '2026';
                        const hasCurrentYear = Array.isArray(data) && data.some(m => m.year === currentYear);
                        if (!hasCurrentYear) {
                            // Generate default members for current year and merge
                            const defaultMembers = (ADMIN_CONFIG.defaultData.committee || []).map(member => ({
                                ...member,
                                id: `${member.id}-${currentYear}`,
                                year: currentYear
                            }));
                            data = [...(Array.isArray(data) ? data : []), ...defaultMembers];
                            // Save updated data back to localStorage
                            await this.saveCommitteeData(data);
                        }
                    }
                } else {
                    // No stored data - use defaults with current year
                    let defaultData = ADMIN_CONFIG.defaultData[key] || [];
                    if (key === 'committee') {
                        const currentYear = localStorage.getItem('tdusa-committee-year') || '2026';
                        defaultData = defaultData.map(member => ({
                            ...member,
                            year: currentYear
                        }));
                    }
                    data = defaultData;
                    await this.save(key);
                }

                this.data[key] = data;
                console.log(`✅ DataStore: Loaded ${key} (${storageKey})`);
            } catch (e) {
                console.warn(`⚠️ DataStore: Failed to load ${key}, using defaults:`, e);
                this.data[key] = ADMIN_CONFIG.defaultData[key] || [];
            }
        }
        console.log('✅ DataStore initialization complete');
    }

    // Helper to save committee data
    async saveCommitteeData(data) {
        const storageKey = ADMIN_CONFIG.storage.committee;
        if (storageKey) {
            localStorage.setItem(storageKey, JSON.stringify(data));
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
            // Broadcast change to other tabs (including main website)
            this.broadcastChange(key, this.data[key]);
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
// Auth Manager - Credentials Authentication (Email/Password)
// ============================================================================
class AuthManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.isAuthenticated = false;
        this.currentUserEmail = null;
        this.init();
    }

    init() {
        // Check for existing session
        this.checkSession();

        // Bind login form events
        this.bindLoginEvents();

        // Bind logout
        document.querySelector(ADMIN_CONFIG.selectors.logoutBtn)?.addEventListener('click', () => this.logout());

        // Bind password toggle
        document.querySelector(ADMIN_CONFIG.selectors.togglePassword)?.addEventListener('click', (e) => this.togglePasswordVisibility(e));

        console.log('✅ AuthManager initialized (Credentials-based)');
    }

    checkSession() {
        try {
            const authData = localStorage.getItem(ADMIN_CONFIG.storage.auth);
            if (authData) {
                const session = JSON.parse(authData);
                // Check if session is still valid (24 hours)
                if (session.expiresAt > Date.now()) {
                    this.isAuthenticated = true;
                    this.currentUserEmail = session.email;
                    this.showAdminApp();
                    this.updateUserDisplay();
                    return;
                } else {
                    // Session expired
                    localStorage.removeItem(ADMIN_CONFIG.storage.auth);
                }
            }
        } catch (e) {
            console.warn('Session check failed:', e);
        }
        // No valid session - show login screen
        this.showLoginScreen();
    }

    async bindLoginEvents() {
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
            // Verify credentials
            const users = this.getAdminUsers();
            const user = users.find(u => u.email.toLowerCase() === email);

            if (!user) {
                throw new Error('Invalid email or password');
            }

            // Verify password
            const isValid = await this.verifyPassword(password, user.passwordHash, user.salt);
            if (!isValid) {
                throw new Error('Invalid email or password');
            }

            // Check if user is active
            if (user.active === false) {
                throw new Error('This account has been deactivated. Contact the administrator.');
            }

            this.setButtonLoading(loginBtn, false);

            // Create session
            this.createSession(email, document.querySelector(ADMIN_CONFIG.selectors.rememberMe)?.checked);

            // Show admin app
            this.showAdminApp();
            this.updateUserDisplay();

            AdminUtils.showToast('Welcome to TDUSA Admin Panel!', 'success');

        } catch (error) {
            console.error('Login error:', error);
            this.setButtonLoading(loginBtn, false);
            this.showError(errorEl, error.message || 'Login failed. Please try again.');

            // Clear password field on error
            passwordInput.value = '';
            passwordInput.focus();
        }
    }

    // Password hashing using PBKDF2 (Web Crypto API)
    async hashPassword(password) {
        const encoder = new TextEncoder();
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const keyMaterial = await crypto.subtle.importKey(
            'raw',
            encoder.encode(password),
            'PBKDF2',
            false,
            ['deriveBits']
        );
        const hash = await crypto.subtle.deriveBits(
            {
                name: 'PBKDF2',
                salt: salt,
                iterations: 100000,
                hash: 'SHA-256'
            },
            keyMaterial,
            256
        );
        return {
            hash: Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join(''),
            salt: Array.from(salt).map(b => b.toString(16).padStart(2, '0')).join('')
        };
    }

    async verifyPassword(password, storedHash, storedSalt) {
        const encoder = new TextEncoder();
        const salt = new Uint8Array(storedSalt.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));
        const keyMaterial = await crypto.subtle.importKey(
            'raw',
            encoder.encode(password),
            'PBKDF2',
            false,
            ['deriveBits']
        );
        const hash = await crypto.subtle.deriveBits(
            {
                name: 'PBKDF2',
                salt: salt,
                iterations: 100000,
                hash: 'SHA-256'
            },
            keyMaterial,
            256
        );
        const computedHash = Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
        return computedHash === storedHash;
    }

    // Email validation helper
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Get all admin users from localStorage
    getAdminUsers() {
        try {
            const stored = localStorage.getItem(ADMIN_CONFIG.storage.adminUsers);
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (e) {
            console.warn('Failed to load admin users:', e);
        }
        return [];
    }

    // Save admin users to localStorage
    saveAdminUsers(users) {
        localStorage.setItem(ADMIN_CONFIG.storage.adminUsers, JSON.stringify(users));
    }

    // Initialize default admin user if none exist
    async initializeDefaultAdmin() {
        const users = this.getAdminUsers();
        if (users.length === 0) {
            const { hash, salt } = await this.hashPassword(ADMIN_CONFIG.DEFAULT_ADMIN_PASSWORD);
            const defaultUser = {
                id: 'admin-001',
                email: ADMIN_CONFIG.FIXED_ADMIN_EMAIL.toLowerCase(),
                passwordHash: hash,
                salt: salt,
                name: 'TDUSA Admin',
                role: 'superadmin',
                active: true,
                createdAt: Date.now(),
                lastLogin: null,
                isFixed: true
            };
            this.saveAdminUsers([defaultUser]);
            console.log('Default admin user created. Default password:', ADMIN_CONFIG.DEFAULT_ADMIN_PASSWORD);
        }
    }

    // Add new admin user
    async addAdminUser(userData) {
        const users = this.getAdminUsers();

        // Validate email
        if (!this.isValidEmail(userData.email)) {
            throw new Error('Please enter a valid email address');
        }

        // Check if email already exists
        if (users.some(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
            throw new Error('This email is already registered');
        }

        const maxTotal = ADMIN_CONFIG.MAX_ADMIN_USERS || 6;
        if (users.length >= maxTotal) {
            throw new Error(`Maximum ${maxTotal} admin users allowed`);
        }

        // Validate password
        if (userData.password.length < ADMIN_CONFIG.PASSWORD_MIN_LENGTH) {
            throw new Error(`Password must be at least ${ADMIN_CONFIG.PASSWORD_MIN_LENGTH} characters`);
        }

        // Hash password
        const { hash, salt } = await this.hashPassword(userData.password);

        const newUser = {
            id: 'admin-' + Date.now().toString(36),
            email: userData.email.toLowerCase(),
            passwordHash: hash,
            salt: salt,
            name: userData.name || userData.email.split('@')[0],
            role: 'admin',
            active: true,
            createdAt: Date.now(),
            lastLogin: null,
            isFixed: false
        };

        users.push(newUser);
        this.saveAdminUsers(users);
        return newUser;
    }

    // Update admin user
    async updateAdminUser(userId, updates) {
        const users = this.getAdminUsers();
        const index = users.findIndex(u => u.id === userId);

        if (index === -1) {
            throw new Error('User not found');
        }

        const user = users[index];

        // Cannot modify fixed admin
        if (user.isFixed) {
            throw new Error('Cannot modify the fixed admin user');
        }

        // Update fields
        if (updates.name) user.name = updates.name;
        if (updates.email && this.isValidEmail(updates.email)) {
            if (users.some(u => u.id !== userId && u.email.toLowerCase() === updates.email.toLowerCase())) {
                throw new Error('Email already in use');
            }
            user.email = updates.email.toLowerCase();
        }
        if (updates.password) {
            if (updates.password.length < ADMIN_CONFIG.PASSWORD_MIN_LENGTH) {
                throw new Error(`Password must be at least ${ADMIN_CONFIG.PASSWORD_MIN_LENGTH} characters`);
            }
            const { hash, salt } = await this.hashPassword(updates.password);
            user.passwordHash = hash;
            user.salt = salt;
        }
        if (updates.active !== undefined) user.active = updates.active;
        if (updates.role) user.role = updates.role;

        user.updatedAt = Date.now();
        this.saveAdminUsers(users);
        return user;
    }

    // Remove admin user
    removeAdminUser(userId) {
        const users = this.getAdminUsers();
        const user = users.find(u => u.id === userId);

        if (!user) {
            throw new Error('User not found');
        }

        if (user.isFixed) {
            throw new Error('Cannot remove the fixed admin user');
        }

        const filtered = users.filter(u => u.id !== userId);
        this.saveAdminUsers(filtered);
    }

    createSession(email, rememberMe = false) {
        const session = {
            email: email.toLowerCase(),
            createdAt: Date.now(),
            expiresAt: Date.now() + ADMIN_CONFIG.SESSION_DURATION,
            rememberMe
        };
        localStorage.setItem(ADMIN_CONFIG.storage.auth, JSON.stringify(session));
        this.isAuthenticated = true;
        this.currentUserEmail = email.toLowerCase();
    }

    destroySession() {
        localStorage.removeItem(ADMIN_CONFIG.storage.auth);
        this.isAuthenticated = false;
        this.currentUserEmail = null;
    }

    logout() {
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

        if (nameEl && this.currentUserEmail) {
            const users = this.getAdminUsers();
            const user = users.find(u => u.email.toLowerCase() === this.currentUserEmail.toLowerCase());
            nameEl.textContent = user?.name || this.currentUserEmail;
        }

        if (avatarEl && this.currentUserEmail) {
            const users = this.getAdminUsers();
            const user = users.find(u => u.email.toLowerCase() === this.currentUserEmail.toLowerCase());
            avatarEl.textContent = AdminUtils.getInitials(user?.name || this.currentUserEmail);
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
            'monitoring-committee': 'Monitoring Committee',
            events: 'Events & Gallery',
            'pilot-exam': 'Pilot Exam Results',
            visibility: 'Visibility Controls',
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
            { label: 'Years of Service', value: '32+' },
            { label: 'Active Members', value: '500+' },
            { label: 'Events Organized', value: '150+' },
            { label: 'Districts Covered', value: '1' }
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
        const yearSelector = document.getElementById('current-committee-year');
        yearSelector?.addEventListener('change', (e) => this.onYearChange(e.target.value));

        document.getElementById('add-member-btn')?.addEventListener('click', () => this.openModal());

        document.getElementById('member-form')?.addEventListener('submit', (e) => this.saveMember(e));

        document.getElementById('member-photo-btn')?.addEventListener('click', () => {
            document.getElementById('member-photo')?.click();
        });
        document.getElementById('member-photo')?.addEventListener('change', (e) => this.handlePhotoPreview(e, 'member-photo-preview'));

        document.querySelectorAll('#member-modal [data-close]').forEach(btn => {
            btn.addEventListener('click', () => AdminUtils.hideModal('member-modal'));
        });
    }

    loadCurrentYear() {
        const savedYear = localStorage.getItem('tdusa-committee-year') || '2026';
        this.currentYear = savedYear;
        const yearSelector = document.getElementById('current-committee-year');
        if (yearSelector) yearSelector.value = savedYear;
        this.updateYearSelectOptions(savedYear);
    }

    onYearChange(year) {
        this.currentYear = year;
        localStorage.setItem('tdusa-committee-year', year);
        // Broadcast committee-year change for real-time sync
        try {
            if (!this.broadcastChannel) {
                this.broadcastChannel = new BroadcastChannel('tdusa-data-sync');
            }
            this.broadcastChannel.postMessage({ key: 'committee-year', value: year, timestamp: Date.now() });
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
        this.updateYearSelectOptions(year);

        // Run cleanup to remove committee data older than 2 years from current year
        const committee = this.dataStore.get('committee') || [];
        const cleanedCommittee = this.dataStore.cleanupOldCommitteeData(committee);
        if (cleanedCommittee.length !== committee.length) {
            this.dataStore.set('committee', cleanedCommittee);
            AdminUtils.showToast(`Removed committee data older than ${parseInt(year, 10) - 2}`, 'info');
        }

        // Check if there's data for the new year; if not, generate default data
        const hasDataForYear = cleanedCommittee.some(m => m.year === year);
        if (!hasDataForYear) {
            // Generate default committee data for the new year
            const defaultMembers = ADMIN_CONFIG.defaultData.committee.map(member => ({
                ...member,
                id: `${member.id}-${year}`, // Unique ID per year
                year: year
            }));
            // Merge with existing data (keep other years' data)
            const otherYears = cleanedCommittee.filter(m => m.year !== year);
            this.dataStore.set('committee', [...otherYears, ...defaultMembers]);
        }
        this.renderTable();
        this.updateVisibilityControlsYearDisplay(year);
        AdminUtils.showToast(`Committee year changed to ${year}`, 'success');
    }

    updateVisibilityControlsYearDisplay(year) {
        document.querySelectorAll('[data-committee-year-visibility]').forEach(el => el.textContent = year);
    }

    updateYearSelectOptions(year) {
        const select = document.getElementById('member-year-select');
        if (!select) return;
        const years = ['2026', '2025', '2024'];
        select.innerHTML = years.map(y => `<option value="${y}" ${y === year ? 'selected' : ''}>${y}</option>`).join('');
        select.value = year;
    }

    renderTable() {
        const committee = this.dataStore.get('committee') || [];
        const filtered = committee.filter(m => m.year === this.currentYear);
        const tbody = document.getElementById('committee-tbody');

        if (filtered.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 3rem; color: var(--color-text-muted);">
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
                <td>${AdminUtils.sanitizeHTML(member.year)}</td>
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

        tbody.querySelectorAll('[data-edit]').forEach(btn => {
            btn.addEventListener('click', () => this.openModal(btn.dataset.edit));
        });
        tbody.querySelectorAll('[data-delete]').forEach(btn => {
            btn.addEventListener('click', () => this.deleteMember(btn.dataset.delete));
        });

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
            case 'committee': storageKey = 'committee'; break;
            case 'monitoringCommittee': storageKey = 'monitoringCommittee'; break;
            case 'events': storageKey = 'events'; break;
            case 'gallery': storageKey = 'gallery'; break;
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
        document.getElementById('member-year-select').value = this.currentYear;
        document.getElementById('member-photo-preview').innerHTML = '';

        const title = document.getElementById('member-modal-title');

        if (id) {
            const member = (this.dataStore.get('committee') || []).find(m => m.id === id);
            if (member) {
                title.textContent = 'Edit Committee Member';
                document.getElementById('member-id').value = member.id;
                document.getElementById('member-name').value = member.name;
                document.getElementById('member-position').value = member.position;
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
            const existing = (this.dataStore.get('committee') || []).find(m => m.id === id);
            photo = existing?.photo || '';
        }

        let visible = true;
        if (id) {
            const existing = (this.dataStore.get('committee') || []).find(m => m.id === id);
            visible = existing?.visible !== false;
        }

        const member = {
            id: id || AdminUtils.generateId(),
            name: document.getElementById('member-name').value,
            position: document.getElementById('member-position').value,
            year: this.currentYear,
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
        document.getElementById('add-monitoring-member-btn')?.addEventListener('click', () => this.openModal());

        document.getElementById('monitoring-member-form')?.addEventListener('submit', (e) => this.saveMember(e));

        document.getElementById('monitoring-member-photo-btn')?.addEventListener('click', () => {
            document.getElementById('monitoring-member-photo')?.click();
        });
        document.getElementById('monitoring-member-photo')?.addEventListener('change', (e) => this.handlePhotoPreview(e, 'monitoring-member-photo-preview'));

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

        tbody.querySelectorAll('[data-edit]').forEach(btn => {
            btn.addEventListener('click', () => this.openModal(btn.dataset.edit));
        });
        tbody.querySelectorAll('[data-delete]').forEach(btn => {
            btn.addEventListener('click', () => this.deleteMember(btn.dataset.delete));
        });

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
            case 'monitoringCommittee': storageKey = 'monitoringCommittee'; break;
            case 'committee': storageKey = 'committee'; break;
            case 'events': storageKey = 'events'; break;
            case 'gallery': storageKey = 'gallery'; break;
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
            const existing = (this.dataStore.get('monitoringCommittee') || []).find(m => m.id === id);
            photo = existing?.photo || '';
        } else {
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
                    <label class="toggle-switch" title="Toggle visibility on website">
                        <input type="checkbox" class="visibility-toggle" data-id="${event.id}" data-type="events" ${event.visible !== false ? 'checked' : ''} aria-label="Show ${AdminUtils.sanitizeHTML(event.title)} on website">
                        <span class="toggle-slider"></span>
                    </label>
                </td>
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

        tbody.querySelectorAll('.visibility-toggle').forEach(toggle => {
            toggle.addEventListener('change', (e) => this.toggleVisibility(e.target));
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
                    <label class="toggle-switch" title="Toggle visibility on website">
                        <input type="checkbox" class="visibility-toggle" data-id="${item.id}" data-type="gallery" ${item.visible !== false ? 'checked' : ''} aria-label="Show ${AdminUtils.sanitizeHTML(item.caption)} on website">
                        <span class="toggle-slider"></span>
                    </label>
                </td>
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
            case 'events': storageKey = 'events'; break;
            case 'gallery': storageKey = 'gallery'; break;
            case 'committee': storageKey = 'committee'; break;
            case 'monitoringCommittee': storageKey = 'monitoringCommittee'; break;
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

        const savedYear = localStorage.getItem('tdusa-pilot-exam-year') || currentYear.toString();
        selector.value = savedYear;
        this.currentPilotExamYear = savedYear;

        selector.addEventListener('change', (e) => this.onPilotExamYearChange(e.target.value));
    }

    onPilotExamYearChange(year) {
        this.currentPilotExamYear = year;
        localStorage.setItem('tdusa-pilot-exam-year', year);
        // Broadcast pilot-exam-year change for real-time sync
        try {
            if (!this.broadcastChannel) {
                this.broadcastChannel = new BroadcastChannel('tdusa-data-sync');
            }
            this.broadcastChannel.postMessage({ key: 'pilot-exam-year', value: year, timestamp: Date.now() });
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
        this.renderResultsTable();
        this.updateCount();
        AdminUtils.showToast(`Pilot exam year changed to ${year}`, 'success');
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
            const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

            if (jsonData.length < 2) {
                AdminUtils.showToast('Excel file must have at least a header row and one data row', 'error');
                return;
            }

            const headers = jsonData[0].map(h => h?.toString().toLowerCase().trim());
            const requiredHeaders = ['index number', 'mathematics', 'physics', 'chemistry', 'z-score', 'rank'];

            const colMap = {};
            requiredHeaders.forEach(req => {
                const idx = headers.findIndex(h => h.includes(req.replace('-', ' ')) || h.includes(req));
                if (idx >= 0) colMap[req] = idx;
            });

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
    constructor(dataStore, authManager) {
        this.dataStore = dataStore;
        this.authManager = authManager;
        this.init();
    }

    init() {
        this.bindEvents();
        this.renderAdminEmails();
    }

    bindEvents() {
        document.getElementById('credentials-form')?.addEventListener('submit', (e) => this.updateCredentials(e));

        document.getElementById('add-admin-email-btn')?.addEventListener('click', () => this.openAdminEmailModal());

        document.getElementById('admin-email-form')?.addEventListener('submit', (e) => this.saveAdminEmail(e));

        document.querySelectorAll('#admin-email-modal [data-close]').forEach(btn => {
            btn.addEventListener('click', () => AdminUtils.hideModal('admin-email-modal'));
        });

        document.getElementById('export-data')?.addEventListener('click', () => this.exportData());
        document.getElementById('import-data')?.addEventListener('click', () => this.importData());
        document.getElementById('clear-cache')?.addEventListener('click', () => this.clearCache());
    }

    renderAdminEmails() {
        const container = document.getElementById('admin-emails-list');
        if (!container) return;

        const users = this.authManager.getAdminUsers();
        const maxTotal = ADMIN_CONFIG.MAX_ADMIN_USERS || 6;
        const currentCount = users.length;
        const remaining = maxTotal - currentCount;

        // Update header with count
        const headerEl = document.getElementById('admin-emails-header');
        if (headerEl) {
            headerEl.innerHTML = `
                <h3>Admin Users</h3>
                <span class="email-count-badge">${currentCount} / ${maxTotal} used</span>
            `;
        }

        container.innerHTML = users.map((user) => {
            const isFixed = user.isFixed;
            const initials = AdminUtils.getInitials(user.name || user.email);
            return `
                <div class="admin-email-item" data-id="${user.id}">
                    <div class="admin-email-info">
                        <div class="admin-email-avatar">${initials}</div>
                        <div class="admin-email-details">
                            <span class="admin-email-address">${AdminUtils.sanitizeHTML(user.name || user.email)}</span>
                            <span class="admin-email-email">${AdminUtils.sanitizeHTML(user.email)}</span>
                            <span class="admin-email-badge ${isFixed ? '' : 'editable'}">${isFixed ? 'Fixed' : user.role || 'Admin'}</span>
                        </div>
                    </div>
                    <div class="admin-email-actions">
                        ${!isFixed ? `
                            <button class="btn-icon" data-edit-user="${user.id}" aria-label="Edit admin user" title="Edit">
                                <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 000-1.41l-2.34-2.34a.996.996 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
                            </button>
                            <button class="btn-icon" data-delete-user="${user.id}" aria-label="Remove admin user" title="Remove">
                                <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg>
                            </button>
                        ` : ''}
                    </div>
                </div>
            `;
        }).join('');

        // Show/hide add button based on remaining slots
        const addBtn = document.getElementById('add-admin-email-btn');
        if (addBtn) {
            addBtn.style.display = remaining > 0 ? 'inline-flex' : 'none';
            addBtn.title = remaining > 0 ? `Add admin user (${remaining} slot${remaining > 1 ? 's' : ''} remaining)` : 'Maximum admin users reached';
        }

        container.querySelectorAll('[data-edit-user]').forEach(btn => {
            btn.addEventListener('click', () => this.openAdminEmailModal(btn.dataset.editUser));
        });

        container.querySelectorAll('[data-delete-user]').forEach(btn => {
            btn.addEventListener('click', () => this.removeAdminUser(btn.dataset.deleteUser));
        });
    }

    openAdminEmailModal(userId = null) {
        const form = document.getElementById('admin-email-form');
        form.reset();
        document.getElementById('admin-email-id').value = userId || '';
        document.getElementById('admin-email-password').required = !userId;

        const users = this.authManager.getAdminUsers();
        const maxTotal = ADMIN_CONFIG.MAX_ADMIN_USERS || 6;
        const currentCount = users.length;
        const remaining = maxTotal - currentCount;
        const isEdit = !!userId;

        const title = document.getElementById('admin-email-modal-title');
        title.textContent = isEdit ? 'Edit Admin User' : (remaining > 0 ? `Add Admin User (${remaining} slot${remaining > 1 ? 's' : ''} left)` : 'Add Admin User');

        // Update submit button text
        const submitBtn = document.getElementById('save-admin-email-btn');
        if (submitBtn) {
            submitBtn.textContent = isEdit ? 'Save Changes' : 'Add User';
        }

        // Update helper text
        const helperEl = document.getElementById('admin-email-helper');
        if (helperEl) {
            if (isEdit) {
                helperEl.textContent = 'Leave password blank to keep current password.';
                helperEl.style.color = 'var(--color-text-muted)';
            } else {
                helperEl.textContent = remaining > 0
                    ? `You can add up to ${remaining} more admin user${remaining > 1 ? 's' : ''}.`
                    : 'Maximum admin users reached. Remove a user to add a new one.';
                helperEl.style.color = remaining > 0 ? 'var(--color-text-muted)' : 'var(--color-error)';
            }
        }

        // Pre-fill form if editing
        if (isEdit) {
            const user = users.find(u => u.id === userId);
            if (user) {
                document.getElementById('admin-email-name').value = user.name || '';
                document.getElementById('admin-email-address').value = user.email;
                document.getElementById('admin-email-role').value = user.role || 'admin';
                document.getElementById('admin-email-active').checked = user.active !== false;
            }
        }

        AdminUtils.showModal('admin-email-modal');
    }

    async saveAdminEmail(e) {
        e.preventDefault();

        const userId = document.getElementById('admin-email-id').value;
        const name = document.getElementById('admin-email-name').value.trim();
        const email = document.getElementById('admin-email-address').value.trim().toLowerCase();
        const password = document.getElementById('admin-email-password').value;
        const role = document.getElementById('admin-email-role').value;
        const active = document.getElementById('admin-email-active').checked;

        if (!email || !this.authManager.isValidEmail(email)) {
            AdminUtils.showToast('Please enter a valid email address', 'error');
            return;
        }

        if (!userId && (!password || password.length < ADMIN_CONFIG.PASSWORD_MIN_LENGTH)) {
            AdminUtils.showToast(`Password must be at least ${ADMIN_CONFIG.PASSWORD_MIN_LENGTH} characters`, 'error');
            return;
        }

        try {
            if (userId) {
                // Update existing user
                const updates = { name, email, role, active };
                if (password) updates.password = password;
                await this.authManager.updateAdminUser(userId, updates);
                AdminUtils.showToast('Admin user updated successfully', 'success');
            } else {
                // Add new user
                await this.authManager.addAdminUser({ name, email, password, role });
                AdminUtils.showToast('Admin user added successfully', 'success');
            }

            this.renderAdminEmails();
            AdminUtils.hideModal('admin-email-modal');
        } catch (error) {
            AdminUtils.showToast(error.message, 'error');
        }
    }

    async removeAdminUser(userId) {
        const confirmed = await AdminUtils.confirmAction('Remove this admin user? This action cannot be undone.');
        if (!confirmed) return;

        try {
            this.authManager.removeAdminUser(userId);
            this.renderAdminEmails();
            AdminUtils.showToast('Admin user removed', 'success');
        } catch (error) {
            AdminUtils.showToast(error.message, 'error');
        }
    }

    async updateCredentials(e) {
        e.preventDefault();

        const currentPass = document.getElementById('current-password').value;
        const newPass = document.getElementById('new-password').value;
        const confirmPass = document.getElementById('confirm-password').value;

        if (newPass !== confirmPass) {
            AdminUtils.showToast('New passwords do not match', 'error');
            return;
        }

        if (newPass.length < ADMIN_CONFIG.PASSWORD_MIN_LENGTH) {
            AdminUtils.showToast(`Password must be at least ${ADMIN_CONFIG.PASSWORD_MIN_LENGTH} characters`, 'error');
            return;
        }

        try {
            // Get current user
            const users = this.authManager.getAdminUsers();
            const user = users.find(u => u.email.toLowerCase() === this.authManager.currentUserEmail);

            if (!user) {
                AdminUtils.showToast('User not found', 'error');
                return;
            }

            // Verify current password
            const isValid = await this.authManager.verifyPassword(currentPass, user.passwordHash, user.salt);
            if (!isValid) {
                AdminUtils.showToast('Current password is incorrect', 'error');
                return;
            }

            // Update password
            await this.authManager.updateAdminUser(user.id, { password: newPass });
            AdminUtils.showToast('Password updated successfully', 'success');
            e.target.reset();
        } catch (error) {
            AdminUtils.showToast(error.message || 'Failed to update password', 'error');
        }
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
            this.dataStore.subscribe('committee', () => this.renderCommitteeVisibility());
            this.dataStore.subscribe('monitoringCommittee', () => this.renderMonitoringCommitteeVisibility());
            this.dataStore.subscribe('events', () => this.renderEventsVisibility());
            this.dataStore.subscribe('gallery', () => this.renderGalleryVisibility());
            this.dataStore.subscribe('pilotExam', () => this.renderPilotExamVisibility());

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
        document.querySelectorAll('[data-committee-year-visibility]').forEach(el => el.textContent = year);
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
        if (!container) return;

        const sections = [
            { key: 'hero', label: 'Hero Section', defaultVisible: true },
            { key: 'about', label: 'About TDUSA', defaultVisible: true },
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
        if (!container) return;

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
        if (!container) return;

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
        if (!container) return;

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
        if (!container) return;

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
                        <span class="visibility-label">${AdminUtils.sanitizeHTML(item.caption || 'Gallery Image')}</span>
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
        if (!container) return;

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
            try { return JSON.parse(stored); } catch { return defaultValue; }
        }
        return defaultValue;
    }

    setVisibility(key, value) {
        localStorage.setItem(`tdusa-visibility-${key}`, JSON.stringify(value));
        // Broadcast visibility change for real-time sync
        try {
            if (!this.broadcastChannel) {
                this.broadcastChannel = new BroadcastChannel('tdusa-data-sync');
            }
            this.broadcastChannel.postMessage({ key: `visibility-${key}`, value, timestamp: Date.now() });
        } catch (e) {
            console.warn('BroadcastChannel not available:', e);
        }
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
        this.dataStore.subscribe('monitoringCommittee1', () => this.updateStats());
        this.dataStore.subscribe('monitoringCommittee2', () => this.updateStats());
        this.dataStore.subscribe('patrons', () => this.updateStats());
        this.dataStore.subscribe('events', () => this.updateStats());
        this.dataStore.subscribe('gallery', () => this.updateStats());
        this.dataStore.subscribe('pilotExam', () => this.updateStats());
        this.dataStore.subscribe('pastPapers', () => this.updateStats());
        this.updateStats();
    }

    updateStats() {
        const committee = this.dataStore.get('committee') || [];
        const monitoringCommittee = this.dataStore.get('monitoringCommittee') || [];
        const monitoringCommittee1 = this.dataStore.get('monitoringCommittee1') || [];
        const monitoringCommittee2 = this.dataStore.get('monitoringCommittee2') || [];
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
        document.getElementById('stat-monitoring').textContent = monitoringCommittee.length + monitoringCommittee1.length + monitoringCommittee2.length;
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
        const photo = document.getElementById('patron-photo').value.trim() || '/assets/images/patrons/placeholder.svg';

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
// Monitoring Committee 1 Manager (Admin)
// ============================================================================
class MonitoringCommittee1ManagerAdmin {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadData();
        this.dataStore.subscribe('monitoringCommittee1', () => this.loadData());
    }

    bindEvents() {
        document.getElementById('add-mc1-btn')?.addEventListener('click', () => this.openModal());
        document.getElementById('mc1-form')?.addEventListener('submit', (e) => this.saveMember(e));
    }

    loadData() {
        const members = this.dataStore.get('monitoringCommittee1') || [];
        this.renderMembers(members);
    }

    renderMembers(members) {
        const container = document.getElementById('mc1-list');
        if (!container) return;

        if (members.length === 0) {
            container.innerHTML = '<p class="empty-state">No members added yet. Click "Add Member" to add one.</p>';
            return;
        }

        container.innerHTML = members.map(member => `
            <div class="admin-list-item" data-id="${member.id}">
                <div class="item-preview">
                    <div class="avatar avatar-sm" style="background-image: url('${AdminUtils.sanitizeHTML(member.photo)}');">${member.photo.includes('placeholder') ? member.name.charAt(0) : ''}</div>
                </div>
                <div class="item-info">
                    <span class="item-name">${AdminUtils.sanitizeHTML(member.name)}</span>
                    <span class="item-position">${AdminUtils.sanitizeHTML(member.position)}</span>
                </div>
                <div class="item-actions">
                    <button class="btn-icon edit-btn" data-id="${member.id}" aria-label="Edit ${AdminUtils.sanitizeHTML(member.name)}"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
                    <button class="btn-icon delete-btn" data-id="${member.id}" aria-label="Delete ${AdminUtils.sanitizeHTML(member.name)}"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
                </div>
            </div>
        `).join('');

        container.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => this.openModal(btn.dataset.id));
        });
        container.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => this.deleteMember(btn.dataset.id));
        });
    }

    openModal(editId = null) {
        const modal = document.getElementById('mc1-modal');
        const form = document.getElementById('mc1-form');
        form.reset();
        document.getElementById('mc1-id').value = '';
        document.getElementById('mc1-preview').style.backgroundImage = '';

        if (editId) {
            const members = this.dataStore.get('monitoringCommittee1') || [];
            const member = members.find(m => m.id === editId);
            if (member) {
                document.getElementById('mc1-id').value = member.id;
                document.getElementById('mc1-name').value = member.name;
                document.getElementById('mc1-position').value = member.position;
                document.getElementById('mc1-photo').value = member.photo;
                document.getElementById('mc1-preview').style.backgroundImage = `url('${member.photo}')`;
                document.getElementById('mc1-modal-title').textContent = 'Edit Member';
            }
        } else {
            document.getElementById('mc1-modal-title').textContent = 'Add Member';
        }

        AdminUtils.showModal('mc1-modal');
    }

    async saveMember(e) {
        e.preventDefault();
        const id = document.getElementById('mc1-id').value;
        const name = document.getElementById('mc1-name').value.trim();
        const position = document.getElementById('mc1-position').value.trim();
        const photo = document.getElementById('mc1-photo').value.trim() || '/assets/images/committee/placeholder.svg';

        if (!name || !position) {
            AdminUtils.showToast('Please fill in all required fields', 'error');
            return;
        }

        const members = this.dataStore.get('monitoringCommittee1') || [];

        if (id) {
            const index = members.findIndex(m => m.id === id);
            if (index !== -1) {
                members[index] = { ...members[index], name, position, photo };
            }
        } else {
            members.push({ id: AdminUtils.generateId(), name, position, photo });
        }

        await this.dataStore.save('monitoringCommittee1', members);
        AdminUtils.hideModal('mc1-modal');
        AdminUtils.showToast(id ? 'Member updated' : 'Member added', 'success');
    }

    async deleteMember(id) {
        const confirmed = await AdminUtils.confirmAction('Are you sure you want to delete this member?');
        if (!confirmed) return;

        const members = (this.dataStore.get('monitoringCommittee1') || []).filter(m => m.id !== id);
        await this.dataStore.save('monitoringCommittee1', members);
        AdminUtils.showToast('Member deleted', 'success');
    }
}

// ============================================================================
// Monitoring Committee 2 Manager (Admin)
// ============================================================================
class MonitoringCommittee2ManagerAdmin {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadData();
        this.dataStore.subscribe('monitoringCommittee2', () => this.loadData());
    }

    bindEvents() {
        document.getElementById('add-mc2-btn')?.addEventListener('click', () => this.openModal());
        document.getElementById('mc2-form')?.addEventListener('submit', (e) => this.saveMember(e));
    }

    loadData() {
        const members = this.dataStore.get('monitoringCommittee2') || [];
        this.renderMembers(members);
    }

    renderMembers(members) {
        const container = document.getElementById('mc2-list');
        if (!container) return;

        if (members.length === 0) {
            container.innerHTML = '<p class="empty-state">No members added yet. Click "Add Member" to add one.</p>';
            return;
        }

        container.innerHTML = members.map(member => `
            <div class="admin-list-item" data-id="${member.id}">
                <div class="item-preview">
                    <div class="avatar avatar-sm" style="background-image: url('${AdminUtils.sanitizeHTML(member.photo)}');">${member.photo.includes('placeholder') ? member.name.charAt(0) : ''}</div>
                </div>
                <div class="item-info">
                    <span class="item-name">${AdminUtils.sanitizeHTML(member.name)}</span>
                    <span class="item-position">${AdminUtils.sanitizeHTML(member.position)}</span>
                </div>
                <div class="item-actions">
                    <button class="btn-icon edit-btn" data-id="${member.id}" aria-label="Edit ${AdminUtils.sanitizeHTML(member.name)}"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
                    <button class="btn-icon delete-btn" data-id="${member.id}" aria-label="Delete ${AdminUtils.sanitizeHTML(member.name)}"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
                </div>
            </div>
        `).join('');

        container.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => this.openModal(btn.dataset.id));
        });
        container.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => this.deleteMember(btn.dataset.id));
        });
    }

    openModal(editId = null) {
        const modal = document.getElementById('mc2-modal');
        const form = document.getElementById('mc2-form');
        form.reset();
        document.getElementById('mc2-id').value = '';
        document.getElementById('mc2-preview').style.backgroundImage = '';

        if (editId) {
            const members = this.dataStore.get('monitoringCommittee2') || [];
            const member = members.find(m => m.id === editId);
            if (member) {
                document.getElementById('mc2-id').value = member.id;
                document.getElementById('mc2-name').value = member.name;
                document.getElementById('mc2-position').value = member.position;
                document.getElementById('mc2-photo').value = member.photo;
                document.getElementById('mc2-preview').style.backgroundImage = `url('${member.photo}')`;
                document.getElementById('mc2-modal-title').textContent = 'Edit Member';
            }
        } else {
            document.getElementById('mc2-modal-title').textContent = 'Add Member';
        }

        AdminUtils.showModal('mc2-modal');
    }

    async saveMember(e) {
        e.preventDefault();
        const id = document.getElementById('mc2-id').value;
        const name = document.getElementById('mc2-name').value.trim();
        const position = document.getElementById('mc2-position').value.trim();
        const photo = document.getElementById('mc2-photo').value.trim() || '/assets/images/committee/placeholder.svg';

        if (!name || !position) {
            AdminUtils.showToast('Please fill in all required fields', 'error');
            return;
        }

        const members = this.dataStore.get('monitoringCommittee2') || [];

        if (id) {
            const index = members.findIndex(m => m.id === id);
            if (index !== -1) {
                members[index] = { ...members[index], name, position, photo };
            }
        } else {
            members.push({ id: AdminUtils.generateId(), name, position, photo });
        }

        await this.dataStore.save('monitoringCommittee2', members);
        AdminUtils.hideModal('mc2-modal');
        AdminUtils.showToast(id ? 'Member updated' : 'Member added', 'success');
    }

    async deleteMember(id) {
        const confirmed = await AdminUtils.confirmAction('Are you sure you want to delete this member?');
        if (!confirmed) return;

        const members = (this.dataStore.get('monitoringCommittee2') || []).filter(m => m.id !== id);
        await this.dataStore.save('monitoringCommittee2', members);
        AdminUtils.showToast('Member deleted', 'success');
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
            coverImage: coverImage || 'https://tdusaimages.blob.core.windows.net/eventimgs/book.gif',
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
            image: image || '/assets/images/events/event-slide.jpg',
            ctaText: ctaText || 'View All Events',
            ctaLink: ctaLink || '#events'
        };

        await this.dataStore.save('eventSlide', data);
        AdminUtils.showToast('Event slide updated', 'success');
    }
}

// ============================================================================
// Past Papers Manager (Admin)
// ============================================================================
class PastPapersManagerAdmin {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.currentCategory = 'bio';
        this.init();
    }

    init() {
        this.bindTabs();
        this.bindEvents();
        this.loadData();
        this.dataStore.subscribe('pastPapers', () => this.loadData());
    }

    bindTabs() {
        document.querySelectorAll('.past-papers-admin-tab').forEach(tab => {
            tab.addEventListener('click', () => this.switchCategory(tab.dataset.category));
        });
    }

    switchCategory(category) {
        this.currentCategory = category;
        document.querySelectorAll('.past-papers-admin-tab').forEach(tab => {
            const isActive = tab.dataset.category === category;
            tab.classList.toggle('active', isActive);
            tab.setAttribute('aria-selected', isActive);
        });
        document.querySelectorAll('.past-papers-admin-panel').forEach(panel => {
            const isActive = panel.id === `panel-admin-${category}`;
            panel.hidden = !isActive;
            panel.setAttribute('aria-hidden', !isActive);
        });
        this.loadData();
    }

    bindEvents() {
        document.getElementById('add-past-paper-btn')?.addEventListener('click', () => this.openModal());
        document.getElementById('past-paper-form')?.addEventListener('submit', (e) => this.savePaper(e));
    }

    loadData() {
        const allPapers = this.dataStore.get('pastPapers') || {};
        const papers = allPapers[this.currentCategory] || [];
        this.renderPapers(papers);
    }

    renderPapers(papers) {
        const container = document.getElementById(`papers-${this.currentCategory}-list`);
        if (!container) return;

        if (papers.length === 0) {
            container.innerHTML = '<p class="empty-state">No papers added yet. Click "Add Paper" to add one.</p>';
            return;
        }

        container.innerHTML = papers.map(paper => `
            <div class="admin-list-item" data-id="${paper.id}">
                <div class="item-info">
                    <span class="item-name">${AdminUtils.sanitizeHTML(paper.title)}</span>
                    <span class="item-position">${AdminUtils.sanitizeHTML(paper.year)} · ${paper.fileType.toUpperCase()}</span>
                </div>
                <div class="item-actions">
                    <button class="btn-icon edit-btn" data-id="${paper.id}" aria-label="Edit ${AdminUtils.sanitizeHTML(paper.title)}"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
                    <button class="btn-icon delete-btn" data-id="${paper.id}" aria-label="Delete ${AdminUtils.sanitizeHTML(paper.title)}"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/></svg></button>
                </div>
            </div>
        `).join('');

        container.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => this.openModal(btn.dataset.id));
        });
        container.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => this.deletePaper(btn.dataset.id));
        });
    }

    openModal(editId = null) {
        const modal = document.getElementById('past-paper-modal');
        const form = document.getElementById('past-paper-form');
        form.reset();
        document.getElementById('past-paper-id').value = '';
        document.getElementById('past-paper-category').value = this.currentCategory;

        if (editId) {
            const allPapers = this.dataStore.get('pastPapers') || {};
            const papers = allPapers[this.currentCategory] || [];
            const paper = papers.find(p => p.id === editId);
            if (paper) {
                document.getElementById('past-paper-id').value = paper.id;
                document.getElementById('past-paper-title').value = paper.title;
                document.getElementById('past-paper-year').value = paper.year;
                document.getElementById('past-paper-file-url').value = paper.fileUrl;
                document.getElementById('past-paper-file-type').value = paper.fileType;
                document.getElementById('past-paper-modal-title').textContent = 'Edit Past Paper';
            }
        } else {
            document.getElementById('past-paper-modal-title').textContent = 'Add Past Paper';
        }

        AdminUtils.showModal('past-paper-modal');
    }

    async savePaper(e) {
        e.preventDefault();
        const id = document.getElementById('past-paper-id').value;
        const title = document.getElementById('past-paper-title').value.trim();
        const year = document.getElementById('past-paper-year').value.trim();
        const fileUrl = document.getElementById('past-paper-file-url').value.trim();
        const fileType = document.getElementById('past-paper-file-type').value;

        if (!title || !year || !fileUrl) {
            AdminUtils.showToast('Please fill in all required fields', 'error');
            return;
        }

        const allPapers = this.dataStore.get('pastPapers') || {};
        if (!allPapers[this.currentCategory]) {
            allPapers[this.currentCategory] = [];
        }

        if (id) {
            const index = allPapers[this.currentCategory].findIndex(p => p.id === id);
            if (index !== -1) {
                allPapers[this.currentCategory][index] = { ...allPapers[this.currentCategory][index], title, year, fileUrl, fileType };
            }
        } else {
            allPapers[this.currentCategory].push({
                id: AdminUtils.generateId(),
                title,
                year,
                fileUrl,
                fileType
            });
        }

        await this.dataStore.save('pastPapers', allPapers);
        AdminUtils.hideModal('past-paper-modal');
        AdminUtils.showToast(id ? 'Paper updated' : 'Paper added', 'success');
    }

    async deletePaper(id) {
        const confirmed = await AdminUtils.confirmAction('Are you sure you want to delete this paper?');
        if (!confirmed) return;

        const allPapers = this.dataStore.get('pastPapers') || {};
        if (allPapers[this.currentCategory]) {
            allPapers[this.currentCategory] = allPapers[this.currentCategory].filter(p => p.id !== id);
            await this.dataStore.save('pastPapers', allPapers);
        }
        AdminUtils.showToast('Paper deleted', 'success');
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

        // Initialize AuthManager first
        this.modules.auth = new AuthManager(this.dataStore);

        // Initialize default admin user if none exist
        await this.modules.auth.initializeDefaultAdmin();

        // Initialize other modules
        this.modules.theme = new ThemeManager();
        this.modules.sidebar = new SidebarManager();
        this.modules.content = new ContentManager(this.dataStore);
        this.modules.committee = new CommitteeManager(this.dataStore);
        this.modules.monitoringCommittee = new MonitoringCommitteeManager(this.dataStore);
        this.modules.monitoringCommittee1 = new MonitoringCommittee1ManagerAdmin(this.dataStore);
        this.modules.monitoringCommittee2 = new MonitoringCommittee2ManagerAdmin(this.dataStore);
        this.modules.patrons = new PatronsManagerAdmin(this.dataStore);
        this.modules.auditor = new AuditorManagerAdmin(this.dataStore);
        this.modules.vizhuthuhal = new VizhuthuhalManagerAdmin(this.dataStore);
        this.modules.eventSlide = new EventSlideManagerAdmin(this.dataStore);
        this.modules.pastPapers = new PastPapersManagerAdmin(this.dataStore);
        this.modules.events = new EventsManager(this.dataStore);
        this.modules.pilotExam = new PilotExamManager(this.dataStore);
        this.modules.settings = new SettingsManager(this.dataStore, this.modules.auth);
        this.modules.visibility = new VisibilityControlsManager(this.dataStore);
        this.modules.dashboard = new DashboardStats(this.dataStore);
        this.modules.activity = new ActivityFeed();

        // Initialize VisibilityControlsManager (calls renderAll)
        this.modules.visibility.init();

        // Update dashboard stats with new data sources
        this.modules.dashboard.dataStore.subscribe('monitoringCommittee1', () => this.modules.dashboard.updateStats());
        this.modules.dashboard.dataStore.subscribe('monitoringCommittee2', () => this.modules.dashboard.updateStats());
        this.modules.dashboard.dataStore.subscribe('patrons', () => this.modules.dashboard.updateStats());
        this.modules.dashboard.dataStore.subscribe('pastPapers', () => this.modules.dashboard.updateStats());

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