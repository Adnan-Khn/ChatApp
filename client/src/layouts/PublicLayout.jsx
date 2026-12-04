import { useAuth } from "@clerk/react";
import { Navigate, Outlet } from "react-router";
import PageLoader from "../components/PageLoader";

function PublicLayout() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return <PageLoader />;

  if (isSignedIn) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default PublicLayout;