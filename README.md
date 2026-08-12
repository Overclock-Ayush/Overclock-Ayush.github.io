# Ayush Sahu — Portfolio

A premium, single-page developer portfolio built with React, Vite, and Tailwind CSS. Every fact on the site (skills, projects, experience, education, certifications, achievements) is pulled from one data file, so it stays easy to keep accurate as your resume changes.

**Live sections:** Hero · About · Skills · Projects · Experience · Education · Achievements · Certifications · Coding Profiles · Contact

---

## Tech Stack

- **React 18** + **Vite 5** — fast dev server and production build
- **Tailwind CSS 3** — utility-first styling with a custom design system (see `tailwind.config.js`)
- **Framer Motion** — scroll reveals and micro-interactions
- **lucide-react** — icon set

No backend is required. The contact form uses [Web3Forms](https://web3forms.com) (a free, keyless-server email relay) with an automatic `mailto:` fallback if you haven't configured it yet.

---

## 1. Install & Run Locally

You'll need [Node.js](https://nodejs.org) 18 or newer installed.

```bash
# from the project root
npm install
npm run dev
```

This starts a local dev server (usually at `http://localhost:5173`) with hot reload.

## 2. Production Build

```bash
npm run build      # outputs static files to /dist
npm run preview    # serve the production build locally to sanity-check it
```

`npm run lint` is also available to catch obvious issues (ESLint config included).

---

## 3. Where to Update Your Information

Everything content-related lives in **one file**: `src/data/profile.js`. You will not need to touch any component to update your details.

| To change...                          | Edit...                                        |
| -------------------------------------- | ----------------------------------------------- |
| Name, headline, summary, phone, email  | `personal` object in `src/data/profile.js`     |
| LinkedIn / GitHub / LeetCode links     | `personal.socials` in `src/data/profile.js`    |
| Skills & categories                    | `skillGroups` in `src/data/profile.js`         |
| Work experience                        | `experience` in `src/data/profile.js`          |
| Projects                               | `projects` in `src/data/profile.js`            |
| Education                              | `education` in `src/data/profile.js`           |
| Certifications                         | `certifications` in `src/data/profile.js`      |
| Achievements (e.g. CodeVita)           | `achievements` in `src/data/profile.js`        |
| Leadership & activities                | `leadership` in `src/data/profile.js`          |
| Nav bar links/order                    | `navLinks` in `src/data/profile.js`            |

### Replacing the profile picture

Drop your new photo into `public/profile/` and update the paths in `personal.photo` inside `src/data/profile.js`. For best results and fast loading, provide both a `.jpg` and a `.webp` version (any image tool or [squoosh.app](https://squoosh.app) can generate the WebP). Keep the image roughly square — it's rendered as a rounded square in the hero section.

### Replacing the resume

Replace `public/resume/Ayush_Sahu_Resume.pdf` with your updated PDF. If you rename the file, update `personal.resumeFile` and `personal.resumeFileName` in `src/data/profile.js` to match — every "Download Resume" / "View Resume" button on the site reads from that one value.

---

## 4. Configuring the Contact Form

The contact form (bottom of the page) is static-site friendly:

1. Go to [web3forms.com](https://web3forms.com) and generate a free **Access Key** using your email address (no account needed).
2. Open `src/config.js` and paste the key:
   ```js
   export const WEB3FORMS_ACCESS_KEY = 'your-access-key-here';
   ```
3. That's it — submissions will now email you directly. No server, database, or environment variables required.

**Until you add a key**, the form falls back to opening the visitor's email client with a pre-filled message, so it never falsely claims to have sent something it couldn't.

---

## 5. Deploying to GitHub Pages

1. **Set the base path.** If your site will live at `https://<username>.github.io/<repo-name>/`, open `vite.config.js` and set:
   ```js
   base: '/<repo-name>/',
   ```
   If it will live at `https://<username>.github.io/` (a user/org page) or a custom domain, leave `base: '/'` as is.

2. **Build the site:**
   ```bash
   npm run build
   ```
   This creates a `dist/` folder with the static site.

3. **Deploy `dist/` to the `gh-pages` branch.** The simplest way is with the [`gh-pages`](https://www.npmjs.com/package/gh-pages) package:
   ```bash
   npm install --save-dev gh-pages
   ```
   Add to `package.json` `scripts`:
   ```json
   "deploy": "vite build && gh-pages -d dist"
   ```
   Then run:
   ```bash
   npm run deploy
   ```

4. In your GitHub repo, go to **Settings → Pages** and set the source to the `gh-pages` branch.

Any other static host (Vercel, Netlify, Cloudflare Pages) works the same way — just point it at the `npm run build` command and the `dist/` output folder.

---

## 6. Project Structure

```text
portfolio/
├── public/
│   ├── resume/Ayush_Sahu_Resume.pdf   # downloadable resume
│   ├── profile/profile.jpg, profile.webp
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/     # reusable UI pieces (Navbar, cards, form, etc.)
│   ├── sections/        # one file per page section (Hero, Projects, ...)
│   ├── data/profile.js  # ← single source of truth for all content
│   ├── hooks/            # theme + active-section scroll tracking
│   ├── config.js         # contact form endpoint configuration
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
├── package.json
└── README.md
```

---

## 7. Design Notes

- **Theme:** Dark mode is the primary experience; light mode is a full alternative, not an afterthought. The toggle in the nav persists your choice in `localStorage`.
- **Motion:** Animations respect `prefers-reduced-motion` — anyone with that OS setting enabled sees a static, instant version of the page.
- **Accessibility:** Semantic headings, visible keyboard focus states, and alt text on the profile image are built in.
- **No fabricated content:** Every stat, project, certification, and achievement on the site comes directly from the resume this project was built from. If you add new accomplishments later, add them to `src/data/profile.js` and they'll flow through the whole site automatically.

---

Built with React & curiosity.
