# SmartHome

A responsive web dashboard for controlling a simulated smart home. Users sign up, get a ready-made home with four rooms and eight devices, and control lights, heating, the front door lock and a motion sensor from one place.

**Live app:** [smarthome-gamma-one.vercel.app](https://smarthome-gamma-one.vercel.app)
**Graduation project:** Frontend Developer (FED25), Futuregames

## Features

- Sign up, log in and log out with protected pages
- A starter home for every new user (4 rooms, 8 devices), created by a database trigger
- Turn lights on and off, lock and unlock the front door
- Thermostats with a target temperature and a simulated room temperature
- Motion sensor that reacts to activity in the home
- Room filter with an empty state
- Live weather and air quality based on the visitor's location
- Summary row and a home/away banner that follows the door lock
- Responsive (phone, tablet, desktop) and accessible

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, server components, server actions)
- React 19 and TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- [Supabase](https://supabase.com) (Auth, PostgreSQL, row-level security)
- Zod, React Hook Form, TanStack Query, Sonner, Lucide icons
- [Open-Meteo](https://open-meteo.com) weather and air quality API
- Deployed on [Vercel](https://vercel.com)

## Getting started

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/imrankhan0503/smarthome.git
   cd smarthome
   npm install
   ```
2. Create a `.env.local` file in the project root:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/          routes: (main) dashboard and auth pages
actions/      server actions and Zod schemas
components/   UI components (DeviceCard, ThermostatCard, SummaryRow ...)
lib/          Supabase clients, queries, types and weather helper
proxy.ts      route protection
```

## Notes

- The devices are simulated: each device is a row in the database, and the app changes its state.
- Locally, the weather uses Stockholm as a fallback location. On Vercel, it uses the visitor's location.
- Illustration: "Sweet Home" by Katerina Limpitsouni, [unDraw](https://undraw.co).