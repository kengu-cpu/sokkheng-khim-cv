# Sokkheng Khim — CV / Portfolio

Personal CV and portfolio site. Built with HTML, CSS, Bootstrap 5, vanilla
JavaScript and React.

## Folder structure

```
sokkheng-khim-cv/
├── index.html                  Page markup
├── css/styles.css              All custom styling
├── js/
│   ├── projects.jsx            React component: project filter + cards
│   └── scripts.js              Vanilla JS: scroll reveal + active nav link
├── images/profile.jpg
├── vendor/                     Libraries, stored locally (no internet needed)
│   ├── bootstrap/css/bootstrap.min.css
│   ├── bootstrap/js/bootstrap.bundle.min.js
│   ├── fontawesome/            Icon font + stylesheet
│   └── react/                  react, react-dom, babel
└── package.json
```

## Running it

The React file (`js/projects.jsx`) is loaded separately, so the page must be
served over http — opening `index.html` straight from the file system leaves the
Projects section blank.

```bash
cd sokkheng-khim-cv
npm install
npm start
```

Or without npm: VS Code's **Live Server** extension, or `python -m http.server 8000`.

## Libraries

Bootstrap, Font Awesome, React and Babel are stored in `vendor/` rather than
loaded from a CDN, so the site works offline and the exact versions are fixed:

| Library | Version |
|---|---|
| Bootstrap | 5.3.3 |
| Font Awesome Free | 6.5.2 |
| React / ReactDOM | 18.3.1 |
| Babel Standalone | 7.24.7 |

Web fonts (Space Grotesk, IBM Plex Sans, IBM Plex Mono) still load from Google
Fonts. Without a connection the page falls back to the system font stack defined
in `css/styles.css`.

## Where Bootstrap is used

- Grid: `container`, `row`, `col-md-6 col-lg-4`, `g-3` — skills, projects, contact
- Utilities: `d-flex`, `flex-wrap`, `gap-*`, `mb-*`, `mt-auto`, `text-secondary`
- Everything else — sidebar shell, cards, chips, buttons — is custom CSS in
  `css/styles.css` layered on top.

## Notes

- Babel compiles the JSX in the browser. That's fine for a demo but slow for
  production; a Vite build would compile ahead of time.
- Update the email address in `index.html` (three places) before publishing.
