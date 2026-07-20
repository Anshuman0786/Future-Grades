import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function useRequireAuth() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return function requireAuth(action, intendedPath = location.pathname) {
    if (isAuthenticated) {
      action();
    } else {
      navigate("/signup", { state: { redirectTo: intendedPath } });
    }
  };
}
