# Shabnam – SEO Executive Portfolio (React + Vite)

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Kahan kya edit karna hai
| Kya badalna hai | File |
|---|---|
| Naam, email, phone, intro, social links, skills, tools, services, journey, projects, numbers | `src/data.js` |
| Colours / fonts / spacing | `src/styles.css` (top par `:root` me colour variables) |
| Photo lagana | `src/components/Hero.jsx` (comment dekho) |
| Project ki asli screenshot | image `public/projects/` me daalo, phir `src/data.js` me `image: '/projects/naam.png'` |

## Vercel par deploy
1. Project ko GitHub par push karo.
2. vercel.com → **Add New → Project** → repo choose karo.
3. Framework **Vite** auto-detect hoga (Build: `npm run build`, Output: `dist`). **Deploy** dabao.

Ya CLI se: `npm i -g vercel && vercel`
