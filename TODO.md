# TODO: Fix ESLint Errors in Movie App

## Steps to Complete

- [x] Create src/hooks/useAuth.js and move the useAuth hook from AuthContext.jsx
- [x] Create src/components/RequireAuth.jsx and move the RequireAuth component from AuthContext.jsx
- [x] Update src/contexts/AuthContext.jsx to import useAuth and RequireAuth from their new locations
- [x] Create src/components/ScrollToTop.jsx and move the ScrollToTop component from main.jsx
- [x] Update src/main.jsx to import ScrollToTop from the new file
- [x] Remove unused setVoteClass function from src/components/Movie.js
- [x] Remove unused useEffect import from src/components/MovieGrid.jsx
- [x] Run npm run lint to verify all errors are fixed
- [x] Test the app to ensure functionality remains intact
