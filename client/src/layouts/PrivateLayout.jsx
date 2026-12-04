import { useAuth } from "@clerk/react";
import { Navigate, Outlet } from "react-router";
import PageLoader from "../components/PageLoader";

function PrivateLayout() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return <PageLoader />;

  if (!isSignedIn) {
    return <Navigate to="/auth" replace />;
  }

  return <Outlet />;
}

export default PrivateLayout;