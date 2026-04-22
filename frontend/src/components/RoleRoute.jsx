import { Box, CircularProgress } from "@mui/material";
import { Navigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function RoleRoute({ children, role }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          bgcolor: "background.default",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return user.role === role ? children : <Navigate to="/dashboard" replace />;
}
