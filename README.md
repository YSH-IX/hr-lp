# Skill Wings HR Solution — Website

A modern, production-ready website for **Skill Wings HR Solution** (Sumedha Buildings, RDC, Ghaziabad).

Built with **Vite + React + Tailwind CSS**.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 Build for Production

```bash
npm run build
npm run preview
```

---

## 🌐 Deploy

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload the `dist/` folder to Netlify
```

### GitHub Pages
Add `base: '/repo-name/'` in `vite.config.js` and use the `gh-pages` package.

---

## 📁 Project Structure

```
src/
  components/
    Navbar.jsx       # Responsive sticky navbar
    Footer.jsx       # Footer with links & contact
  hooks/
    useReveal.js     # Intersection Observer scroll animations
  pages/
    Home.jsx         # Landing page with all sections
    About.jsx        # About us page
    Services.jsx     # Services + FAQ
    Contact.jsx      # Contact form + map
  App.jsx            # Router setup
  main.jsx           # Entry point
  index.css          # Tailwind + custom styles
```

---

## 🏢 Business Info

- **Company:** Skill Wings HR Solution
- **Location:** Office No-12, Sumedha Buildings (RDC), RDC Rajnagar, Ghaziabad – 201001
- **Phone:** 8287919256 | 0120-4777426

---

## 🛠 Tech Stack

- [Vite](https://vitejs.dev/)
- [React 18](https://react.dev/)
- [Tailwind CSS v3](https://tailwindcss.com/)
- [React Router v6](https://reactrouter.com/)
- [Lucide React](https://lucide.dev/)
