import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import type { RootState } from "@/app/store";

const ProtectedRoute = () => {
  const isAuth = useSelector(
    (state: RootState) => (state.auth as { isAuthenticated: boolean }).isAuthenticated
  );

  return isAuth ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
