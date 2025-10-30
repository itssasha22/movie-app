import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

/* -------------------------------------------------
   Protected Route Component
   ------------------------------------------------- */
export function RequireAuth({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  // Redirect to login but keep the intended destination
  return user ? (
    children
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
}
