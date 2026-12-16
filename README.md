# Stefano Calarota — portfolio

Personal site of Stefano Calarota, full stack web developer in Sion (VS).

Built with **Vue 3**, **Vite** and **vue-i18n**. Available in French, English and Italian.

## Development

```bash
npm install
npm run dev       # local server with hot reload
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Structure

- `src/components/` — one component per section (header, hero, about, skills, experience, contact)
- `src/locales/` — all texts, one file per language (`fr.js`, `en.js`, `it.js`)
- `src/data.js` — content that doesn't change with the language: tech names, jobs, links, e-mail
- `src/i18n.js` — language detection (`?lang=`, last choice, browser language, then English)
- `src/assets/main.css` — colors, fonts and shared styles

To change a text, edit the same key in all three locale files.

## Deploy

`netlify.toml` is ready: on Netlify, connect the repository and it builds with `npm run build` and publishes `dist/`.
