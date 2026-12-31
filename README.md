# SmartKhedut Admin Panel

Admin console for the SmartKhedut farmer app — manage Trade categories, Market
categories, users, and government schemes.

## Stack
- React + Vite
- Tailwind CSS (brand tokens in `tailwind.config.js`: forest green `#2E7D32`,
  sage `#81C784`, marigold orange `#F9A825`)
- React Router (client-side routing + a mock auth guard)
- Framer Motion (page transitions, toggle springs, modal animations)
- Recharts (dashboard charts)
- lucide-react (icons)

## Getting started
```bash
npm install
npm run dev       # local dev server
npm run build     # production build
npm run preview   # preview the production build
```

## Status: static UI only
There is **no backend wired up yet** — everything runs on mock data in
`src/data/mockData.js` and in-memory React state. Login accepts any
email/password. This is intended as the UI/UX foundation to connect to your
real API next:

- `src/context/AuthContext.jsx` — swap the mock `login()` for a real API call
- `src/pages/TradeCategories.jsx`, `MarketCategories.jsx`, `Users.jsx`,
  `Schemes.jsx` — swap local `useState` for data fetched from your backend,
  and wire the add/edit/delete/toggle handlers to real endpoints

## Pages
- `/login` — admin sign in
- `/` — dashboard (stats, growth chart, listings split, recent farmers)
- `/trade` — Trade section categories (શાકભાજી, અનાજ, તેલીબિયાં ...)
- `/market` — Market section categories, grouped by Livestock / Machinery /
  Irrigation / Vehicles (ગાય, ભેંસ, ટ્રેક્ટર, ઓજાર ...)
- `/users` — farmer list with search, filters, and an active/deactivate toggle
- `/schemes` — government schemes shown in the app's Schemes tab
