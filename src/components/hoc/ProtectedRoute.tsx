import { Navigate, Outlet } from "react-router-dom";
import { useContext, ReactNode } from "react";
import { AuthContext } from "../../context/AuthContext";

// Тип пропсов
type ProtectedRouteProps = {
  redirectPath?: string;
  children?: ReactNode;
};

const ProtectedRoute = ({
  redirectPath = "/login",
  children,
}: ProtectedRouteProps) => {
  const auth = useContext(AuthContext);

  // 🔥 Защита от null
  if (!auth) {
    throw new Error("AuthContext not found");
  }

  const { isAuthenticated } = auth;

  if (!isAuthenticated) {
    return <Navigate to={redirectPath} replace />;
  }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;