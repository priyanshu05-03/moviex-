# Encore: movie and music rating demo

Needs Node.js 18 or newer. Open this folder in VS Code, then in the terminal:

    npm install
    npm run dev      # open the URL it prints (usually http://localhost:5173)
    npm run build    # type-check and production build

No database, credentials or environment variables. Data is saved in this browser's LocalStorage.
**Demo sign-in is not secure authentication.**

Dependencies: react, react-dom; dev: vite, @vitejs/plugin-react, typescript, React type packages.

## Structure
- src/data: mock catalog and sample users (JSON)
- src/services/dataService.ts: all reads and writes
- src/components, src/pages: UI
- src/types.ts: shared models

## Moving to Java/JSP + PostgreSQL later
Replace each method in dataService.ts with a fetch() to a REST endpoint. The server must then
handle real authentication and permission checks, and return updated data. Loading states and
friendlier error handling should be added at that stage.
