import { useAuth } from "@clerk/react";
import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "../state/AuthStore";
import PageLoader from "../components/PageLoader";



function PrivateLayout() {
  const { isLoaded, isSignedIn, userId } = useAuth();

  const authUser = useAuthStore((state) => state.authUser);

  const isCheckingAuth = useAuthStore(
    (state) => state.isCheckingAuth
  );

  const checkAuth = useAuthStore((state) => state.checkAuth);

  // Wait for Clerk
  if (!isLoaded) {
    return <PageLoader />;
  }

  // Protect private routes
  if (!isSignedIn) {
    return <Navigate to="/auth" replace />;
  }

  // Wait for backend authentication
  if (isCheckingAuth) {
    return <PageLoader />;
  }

  // Backend user verification failed
  if (!authUser || authUser.clerkId !== userId) {
    return (
      <div className="flex min-h-screen flex-col items-center
        justify-center gap-4"
      >
        <p>Unable to verify your account.</p>

        <button onClick={() => checkAuth()}>
          Try Again
        </button>
      </div>
    );
  }

  return <Outlet />;
}

export default PrivateLayout;