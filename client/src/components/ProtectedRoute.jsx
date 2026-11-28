import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // Still checking the saved login
  if (loading) {
    return (
      <main className="page">
        <div className="container">
          <p className="works-note">Checking your login...</p>
        </div>
      </main>
    );
  }

  // Not signed in, so go to the login page
  if (!user) return <Navigate to="/admin/login" replace />;

  // Signed in, so show the admin page
  return children;
}