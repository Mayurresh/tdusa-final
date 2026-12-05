# TDUSA Website - Trincomalee District University Students' Association

A premium, modern, fully responsive website for TDUSA with complete admin panel functionality.

## 🌟 Features

### Main Website (`index.html`)
- **Hero Section** - Animated statistics, gradient orbs, card stack visual
- **About TDUSA** - Mission, values, what we do with animated cards
- **Why Join TDUSA** - 8 membership benefits with hover effects
- **Committee 2026** - 13 committee members with photos, names, positions, universities
- **Events & Gallery** - Filterable events (8 events), photo gallery (12 images)
- **Pilot Exam Results** - Index number lookup with modal popup showing Maths, Physics, Chemistry, Z-Score, Rank
- **Contact** - Office location (Google Maps embed), phone, email, contact form
- **Dark/Light Mode** - Persisted in localStorage
- **PWA Ready** - Service Worker, manifest, offline caching
- **Accessible** - Semantic HTML, ARIA labels, skip links, focus management

### Admin Panel (`admin.html`)
- **Authentication** - Username: `TDUSA`, Password: `TDUSA@admin`
- **Dashboard** - Statistics overview, quick actions, recent activity
- **Content Management** - Edit hero, about, advantages, contact info
- **Committee Management** - CRUD for committee members with photo upload
- **Events Management** - CRUD for events with gallery images
- **Gallery Management** - Add/edit gallery images
- **Pilot Exam Results** - Upload Excel (.xlsx/.xls) with auto-parsing, manual management
- **Settings** - Export/import all data, clear cache, update credentials
- **Responsive** - Collapsible sidebar on mobile

## 📁 Project Structure

```
tdusa-final/
├── public/
│   ├── index.html              # Main website
│   ├── admin.html              # Admin panel
│   ├── manifest.json           # PWA manifest
│   ├── sw.js                   # Service worker
│   ├── generate-icons.html     # Icon generator tool
│   ├── css/
│   │   ├── styles.css          # Main website styles
│   │   └── admin.css           # Admin panel styles
│   ├── js/
│   │   ├── main.js             # Main website logic
│   │   └── admin.js            # Admin panel logic
│   └── assets/
│       ├── logo-icon.svg       # TDUSA logo
│       ├── about-illustration.svg
│       ├── icon-base.svg       # Base icon for PWA
│       └── images/
│           ├── committee/      # 13 member photos (PNG)
│           ├── events/         # Event images
│           └── moments/        # Gallery images
```

## 🚀 Quick Start

### 1. Local Development

```bash
# Navigate to project
cd C:/Users/smayu/tdusa-final/public

# Using Python (built-in)
python -m http.server 8080

# Or using Node.js
npx serve -p 8080

# Or using PHP
php -S localhost:8080
```

Then open `http://localhost:8080` in your browser.

### 2. Generate PWA Icons

Open `generate-icons.html` in browser and click "Generate All Icons". Save the downloaded PNG files to `assets/` folder:
- `icon-72.png` through `icon-512.png`

### 3. Add Real Photos

Replace placeholder images in:
- `assets/images/committee/` - 13 member photos
- `assets/images/events/` - Event cover images
- `assets/images/moments/` - Gallery photos

## 🔐 Admin Panel Access

1. Navigate to `/admin.html`
2. Login with:
   - **Username:** `TDUSA`
   - **Password:** `TDUSA@admin`
3. Manage all content through the intuitive interface

## 📊 Pilot Exam Results Format

Excel file should have these columns:
| Index Number | Mathematics | Physics | Chemistry | Z-Score | Rank |
|--------------|-------------|---------|-----------|---------|------|
| 20251234     | 85          | 78      | 92        | 1.847   | 12   |

## 🎨 Customization

### Colors (CSS Variables)
```css
:root {
    --color-primary: #0553f1;      /* Main brand color */
    --color-secondary: #00d4aa;    /* Accent color */
    --color-accent: #ff6b35;       /* Highlight color */
    --color-bg: #fafafa;           /* Background */
    --color-text: #1a1a2e;         /* Text color */
}
```

### Fonts
- **Headings:** Space Grotesk
- **Body:** Inter
- Both loaded from Google Fonts

## 📱 PWA Features

- Installable on mobile/desktop
- Offline caching via Service Worker
- Background sync for forms
- Push notification ready
- App shortcuts for quick access

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Semantic HTML5
- ARIA labels and roles
- Keyboard navigation
- Focus indicators
- Skip to content link
- Reduced motion support
- High contrast support

## 🔧 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 14+
- Edge 80+

## 📦 Deployment

### Cloudflare Pages (Current)
1. Connect your GitHub repository
2. Build command: (leave empty - no build needed)
3. Build output directory: `public`
4. Deploy!

### Other Static Hosting
- **Vercel:** Connect GitHub repo, output: `public`
- **Netlify:** Drag & drop `public` folder
- **GitHub Pages:** Enable in repo settings, source: `public` folder
- **Firebase Hosting:** `firebase deploy --public public`
- **Traditional Hosting:** Upload `public` folder contents to web server root

## 📝 Data Persistence

All admin data stored in `localStorage`:
- `tdusa-content` - Page content
- `tdusa-committee` - Committee members
- `tdusa-events` - Events
- `tdusa-gallery` - Gallery images
- `tdusa-pilot-exam` - Exam results
- `tdusa-admin-auth` - Session
- `tdusa-theme` - Dark/light preference

Cross-tab sync via `BroadcastChannel` API.

## 🛠️ Development

### Adding New Committee Members
1. Go to Admin → Committee Members
2. Click "Add Member"
3. Fill form, upload photo
4. Save - instantly appears on website

### Adding Events
1. Go to Admin → Events & Gallery → Events
2. Click "Add Event"
3. Set category, date, description, image
4. Add gallery images
5. Save

### Uploading Exam Results
1. Go to Admin → Pilot Exam Results
2. Click "Upload Excel"
3. Select .xlsx file with required columns
4. Preview data
5. Confirm upload

## 📄 License

MIT License - Free for educational and non-profit use.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Open Pull Request

## 📞 Support

- **Email:** info@tdusasl.com
- **Pilot Exam:** pilotexam@tdusasl.com
- **Phone:** +94 77 123 4567
- **Office:** Trincomalee District Secretariat, Inner Harbour Road, Trincomalee 31000

---

**Built with ❤️ for Trincomalee District University Students**
