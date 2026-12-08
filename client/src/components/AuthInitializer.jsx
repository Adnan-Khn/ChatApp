import { useEffect } from "react";
import { useAuth } from "@clerk/react";
import { useAuthStore } from "../state/AuthStore";


function AuthInitializer({ children }) {
  const { isLoaded, isSignedIn, userId } = useAuth();

  const checkAuth = useAuthStore((state) => state.checkAuth);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  useEffect(() => {
    if (!isLoaded) return;

    if (isSignedIn) {
      clearAuth();
      checkAuth();
    } else {
      clearAuth();
    }
  }, [isLoaded, isSignedIn, userId, checkAuth, clearAuth]);

  return children;
}

export default AuthInitializer;