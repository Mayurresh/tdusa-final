# TDUSA Website — Trincomalee District University Students' Association

Official website and admin panel for **TDUSA** (Est. 1994), a non-profit organization empowering university students from Trincomalee District, Sri Lanka.

Built as a **static site with no build step**, hosted on **Cloudflare Pages**, with a small serverless backend (`functions/api/*`) for secure admin login and content storage in **Cloudflare KV**.

- **Live site:** https://tdusa-test.pages.dev
- **Admin panel:** `/admin` (served from `public/admin.html`)

---

## Features

### Public website (`public/index.html`)
- **Hero** with animated statistics (`800+` members, `25+` annual events, `15+` universities, and years of service calculated automatically from the current committee year since 1994)
- **About TDUSA** — mission, activities, values
- **Structure** — Patrons, Executive Committee (2025), Monitoring Committee, Auditor
- **Events** — real TDUSA events in a vertical timeline (founding year 1994)
- **Gallery** — event photo gallery
- **Pilot Exam Results** — look up results by stream + index number (subject grades, Z-Score, district rank)
- **Past Papers** — Google Drive folders for Maths & Bio, Commerce, Arts, Technology
- **Vizhuthuhal / Magazine** — *Thigazhozhi* e-book link
- **Testimonials**, **Contact** form (opens your email app addressed to `tdusa.sl@gmail.com`), Google Map
- **Dark / Light theme**, PWA-ready service worker, accessible markup (skip link, ARIA, keyboard support, reduced-motion support)
- **Legal pages** — `/privacy`, `/terms`, `/accessibility`

### Admin panel (`public/admin.html`)
- **Google Sign-In login** — "Continue login" detects the Google account signed in on the device and signs you in automatically; sessions expire after **1 hour** (signed, HTTP-only session cookie, no passwords stored in the browser)
- **Admin Access** (Settings) — the fixed owner `smayurresh@gmail.com` plus up to **4 additional Google emails** managed in the panel; removing an email revokes access immediately
- **Dashboard** with stats and recent activity
- **Content** — hero, about, contact details, statistics
- **Executive Committee** (14 positions; names, photos, and phone numbers for the current year) and **Monitoring Committee** (9 positions). Current-year committee phone numbers are shown in the Contact section.
- **Events**, **Gallery**, **Patrons**, **Auditor**, **Vizhuthuhal**, **Event Slide**
- **Pilot Exam Results** — upload Excel (`.xlsx`/`.xls`) with preview, or manage records manually
- **Past Papers** — edit Drive folder links
- **Settings** — export / import all data as JSON
- Changes are saved to **Cloudflare KV** through `PUT /api/content` and become visible to all visitors immediately (live sync via `BroadcastChannel` + `storage` events across tabs, and on next page load for everyone else)

---

## Architecture

```
tdusa-final/
├── functions/
│   └── api/
│       ├── _auth.js        # Shared auth helpers (Google token check, HMAC 1-hour sessions, KV admin list)
│       ├── login.js        # POST /api/login  (Google ID token → session cookie)
│       ├── logout.js       # POST /api/logout
│       ├── session.js      # GET  /api/session (session + Google client ID config)
│       ├── admins.js       # GET/PUT /api/admins (owner + up to 4 extra admin emails)
│       └── content.js      # GET  /api/content  (public content)
│                           # PUT/POST /api/content (admin-only, saves one key)
├── public/
│   ├── index.html          # Main website (self-contained styles)
│   ├── admin.html          # Admin panel
│   ├── privacy.html        # /privacy
│   ├── terms.html          # /terms
│   ├── accessibility.html  # /accessibility
│   ├── manifest.json       # PWA manifest
│   ├── sw.js               # Service worker (network-first for HTML/JSON/API)
│   ├── css/
│   │   ├── styles.css      # Shared styles (admin + legal pages)
│   │   └── admin.css       # Admin panel styles
│   ├── js/
│   │   ├── main.js         # Public site logic (SiteData, managers)
│   │   └── admin.js        # Admin panel logic (DataStore, AuthManager, managers)
│   ├── data/               # Static JSON fallback data (real TDUSA data)
│   │   ├── content.json
│   │   ├── committee.json
│   │   ├── monitoring-committee.json
│   │   ├── patrons.json
│   │   ├── auditor.json
│   │   ├── events.json
│   │   ├── gallery.json
│   │   ├── past-papers.json
│   │   ├── pilot-exam-results.json
│   │   ├── vizhuthuhal.json
│   │   └── event-slide.json
│   └── assets/
│       ├── logo-icon.svg
│       ├── about-illustration.svg
│       └── images/         # committee, events, moments, patron, pilot-exams, testimonial
├── .dev.vars.example       # Template for local development secrets
└── .gitignore
```

### How content is loaded

**Public site** (`SiteData` in `public/js/main.js`) checks, in order:

1. **Cloudflare KV** via `GET /api/content` (values saved in the admin panel)
2. **Static JSON** in `/data/*.json` (fallback when KV has no value or is not configured)
3. **Local browser cache** (`localStorage`)
4. **Embedded defaults** compiled into `main.js`

**Admin panel** (`DataStore` in `public/js/admin.js`) loads each key from KV → static JSON → local cache → defaults, and saves every change to the server (`PUT /api/content`). If a save fails (offline or KV not bound), the change is cached locally and a warning toast is shown.

Storage keys: `content`, `committee`, `committeeYear`, `monitoringCommittee`, `events`, `gallery`, `pilotExam`, `pilotExamYear`, `pastPapers`, `patrons`, `auditor`, `vizhuthuhal`, `eventSlide`.

---

## Local development

You need Node.js 18+ (no `npm install` is required in the repo).

1. Copy `.dev.vars.example` to `.dev.vars` and fill in your local values:

   ```ini
   GOOGLE_CLIENT_ID=your-google-oauth-client-id.apps.googleusercontent.com
   OWNER_EMAIL=smayurresh@gmail.com
   SESSION_SECRET=some-long-random-string
   ALLOW_DEV_LOGIN=true
   ```

   `ALLOW_DEV_LOGIN=true` lets you sign in on `localhost`/`127.0.0.1` by entering an authorized email without Google (leave it out in production). To test real Google sign-in locally, add `http://localhost:8788` as an authorized JavaScript origin for your OAuth client.

2. Start the local Cloudflare Pages runtime (serves `public/` and `functions/`, with a local KV namespace):

   ```bash
   npx wrangler pages dev public --kv TDUSA_KV
   ```

3. Open http://localhost:8788 — the site is at `/`, the admin panel at `/admin`.

> Without `functions/` (for example a plain static server), the public site still works using the static JSON files in `public/data/`. Admin login and saving require the Pages Functions runtime (or Cloudflare Pages deployment).

### Setting up Google Sign-In

Admin login uses **Google Identity Services** (no passwords, no client secret needed):

1. Open [Google Cloud Console](https://console.cloud.google.com/) → create or select a project.
2. **APIs & Services → OAuth consent screen**: choose **External**, fill in the app name and support email, and add the owner + admin emails as **Test users** while the app is in *Testing* mode (or publish the app).
3. **APIs & Services → Credentials → Create credentials → OAuth client ID → Web application**.
4. Under **Authorized JavaScript origins**, add:
   - `https://tdusa-test.pages.dev` (and your custom domain, e.g. `https://tdusasl.com`, if you use one)
   - `http://localhost:8788` (for local development)
5. Copy the **Client ID** (ends in `.apps.googleusercontent.com`). No client secret is required.

---

## Deploying to Cloudflare Pages

1. Push this repository to GitHub (e.g. `Mayurresh/tdusa-final`).
2. In the **Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git**, select the repository.
3. Build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `public`
4. Create a **KV namespace** (e.g. `TDUSA_CONTENT`) under **Storage & Databases → KV**, then bind it to the Pages project:
   - **Settings → Bindings → Add → KV namespace**
   - Variable name: **`TDUSA_KV`** (must match exactly)
   - Select the namespace you created
5. Add **environment variables** (Settings → Environment variables, for Production and Preview):
   - `GOOGLE_CLIENT_ID` — the OAuth **Web application** client ID from Google Cloud Console (ends in `.apps.googleusercontent.com`)
   - `SESSION_SECRET` — long random string used to sign session cookies (e.g. output of `openssl rand -base64 48`)
   - `OWNER_EMAIL` *(optional)* — fixed owner email (defaults to `smayurresh@gmail.com`; cannot be removed in the admin panel)
   - Do **not** set `ALLOW_DEV_LOGIN` in production.
6. Deploy. Cloudflare automatically serves `functions/api/*` as `/api/*`, and clean URLs (`/admin`, `/privacy`, `/terms`, `/accessibility`).

> **Note:** Never commit `.dev.vars` or real secrets. They are listed in `.gitignore`.
> If the KV binding or environment variables are missing, the public site falls back to static JSON and the admin panel shows a clear configuration error instead of letting you log in.

### Custom domain

To use a custom domain (e.g. `tdusasl.com`), add it under **Pages project → Custom domains** and update the DNS records as instructed by Cloudflare.

---

## Admin panel guide

1. Go to `/admin` and click **Continue with Google** (if you're already signed in to Google on the device, the panel tries to detect that account and sign you in automatically). Only `smayurresh@gmail.com` and the extra emails added in **Settings → Admin Access** are allowed. Sessions expire after 1 hour.
2. Edit content in any section and click **Save** — it is written to KV and appears on the public site.
   - **Settings → Admin Access**: add or remove up to 4 additional admin Google emails. The owner email `smayurresh@gmail.com` is fixed and cannot be removed. Removing an email revokes access immediately (including active sessions).
3. **Pilot Exam Results → Upload Excel** expects these columns:

   | Index Number | Name | Stream | Subject columns… | Z-Score | Rank | Exam Year |
   |--------------|------|--------|------------------|---------|------|-----------|
   | 24602 | F.M.Infas | Bio | Physics / Biology / Chemistry (grades) | 1.3135 | 13 | 2025 |

   - **Stream** values: `Bio`, `Maths`, `Commerce`, `Arts`, `BioTechnology`, `ETechnology`
   - **Grades:** `A`, `B`, `C`, `S`, `W`, `Absent`
   - A preview is shown before confirming the upload; existing index numbers are updated.

4. **Settings → Export Data** downloads a JSON backup of all keys; **Import Data** restores it (and saves to the server).
5. Use **Sign Out** to end the session.

### API reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/login` | — | `{ credential }` (Google ID token) → sets 1-hour `tdusa_session` cookie; local dev also accepts `{ email }` when `ALLOW_DEV_LOGIN=true` |
| `POST` | `/api/logout` | — | Clears the session cookie |
| `GET` | `/api/session` | cookie | `{ authenticated, user, expiresAt, googleClientId, devLogin, configured }` |
| `GET` | `/api/admins` | cookie | `{ owner, admins, max, canEdit }` — owner + up to 4 extra admin emails |
| `PUT`/`POST` | `/api/admins` | cookie | `{ admins: [email, …] }` → replaces the extra admin list in KV (`auth:admins`) |
| `GET` | `/api/content` | — | `{ data: { key: value, … }, kv: boolean }` |
| `PUT`/`POST` | `/api/content` | cookie | `{ key, value }` → saves one allowed key to KV |

---

## Data

All static JSON in `public/data/` was compiled from TDUSA's real records (committee, events, gallery, pilot exam results, past papers, contact details).

- **Contact:** Town Hall Premises, Dockyard Road, Trincomalee, Sri Lanka · `+94 76 007 5370` · `tdusa.sl@gmail.com`
- **Socials:** [Facebook](https://www.facebook.com/tdusa) · [YouTube](https://www.youtube.com/@learnthroughtdusa4758)
- **Pilot exam streams:** Biology, Physical Science (Maths), Commerce, Bio Technology, Engineering Technology, Arts

To regenerate the static data from source CSVs, see the build script used during development (not required at runtime).

---

## Customization

### Colors (CSS variables in `public/index.html` and `public/css/styles.css`)

```css
:root {
    --color-primary: #0553f1;
    --color-secondary: #00d4aa;
    --color-accent: #ff6b35;
    --color-bg: #fafafa;
    --color-text: #1a1a2e;
}
```

### Fonts
- **Headings:** Space Grotesk
- **Body:** Inter
- Loaded from Google Fonts

---

## License

MIT License — free for educational and non-profit use.

## Contact

- **Email:** tdusa.sl@gmail.com
- **Phone:** +94 76 007 5370
- **Office:** Town Hall Premises, Dockyard Road, Trincomalee, Sri Lanka
