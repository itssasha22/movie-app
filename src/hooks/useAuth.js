import { useContext } from 'react';


/* -------------------------------------------------
   Hook
   ------------------------------------------------- */
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (ctx === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};
