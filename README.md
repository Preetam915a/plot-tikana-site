# Plot Tikana

Plot listings and dealer management built with vanilla JavaScript, Vite, and Supabase.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
3. Start the dev server with `npm run dev`, then open the URL Vite prints (usually `http://localhost:5173`).

The public listings page is `/`; the management page is `/master.html`. Build both pages with `npm run build`.

To verify the Supabase read connection during local development, open `/connection-check.html`. This check page is not included in the production build.
