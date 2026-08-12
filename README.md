TRELLO CLONE — SETUP FROM SCRATCH

1. Install dependencies
   npm install

2. Supabase setup
   - Create a project at https://supabase.com
   - Open the SQL Editor, paste and run everything in supabase_schema.sql
   - Go to Project Settings > API, copy your Project URL and anon public key

3. Environment variables
   - Rename .env.example to .env
   - Fill in VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY

4. Run the app
   npm run dev
   Open the printed localhost URL in your browser

FOLDER STRUCTURE (already correct in this zip)

trello-clone/
├── index.html                <- root, do not move into src/
├── .env.example               <- rename to .env after filling in keys
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── supabase_schema.sql        <- run this in Supabase SQL editor first
└── src/
    ├── main.jsx               <- entry point, inside src/
    ├── index.css
    ├── App.jsx
    ├── components/
    │   ├── Auth.jsx           <- login/signup
    │   ├── BoardList.jsx      <- dashboard: create/delete/open boards
    │   ├── Board.jsx          <- lists + cards + drag-and-drop + search
    │   ├── List.jsx           <- single column
    │   └── Card.jsx           <- single card
    └── lib/
        └── supabaseClient.js

FEATURES INCLUDED
- Login/signup via Supabase Auth
- Board CRUD (create, view, delete)
- List/column CRUD (create, delete)
- Card CRUD (create, delete)
- Drag-and-drop cards between lists (persisted to Supabase)
- Search/filter cards by title
- Responsive layout (Tailwind flex/grid, horizontal scroll for lists on mobile)
- Row Level Security so users only see their own boards

TROUBLESHOOTING
- Blank page: hard refresh (Ctrl+Shift+R) after first npm run dev
- Auth errors: double check .env values match your Supabase project exactly, restart dev server after editing .env
- No boards showing: confirm supabase_schema.sql ran without errors in the SQL Editor
