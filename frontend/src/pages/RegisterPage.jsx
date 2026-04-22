import { useState } from "react";
import {
  Alert,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import PersonAddAltRoundedIcon from "@mui/icons-material/PersonAddAltRounded";
import { Link as RouterLink, useNavigate } from "react-router-dom";

import api from "../api";
import AuthLayout from "../components/AuthLayout";

export default function RegisterPage() {
  const [form, setForm] = useState({ full_name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/auth/register", form);
      setMessage("Registration successful. Please log in.");
      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed");
    }
  };

  return (
    <AuthLayout
      eyebrow="New Identity"
      title="Create a new IAM account"
      subtitle="Provision a user account to access the dashboard, MFA enrollment, and role-governed flows."
    >
      <Card>
        <CardContent sx={{ p: 4 }}>
          <Stack component="form" onSubmit={handleSubmit} spacing={2}>
            <TextField
              label="Full name"
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              required
            />
            <TextField
              label="Email address"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <TextField
              label="Password"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
            {message && <Alert severity="success">{message}</Alert>}
            {error && <Alert severity="error">{error}</Alert>}
            <Button
              type="submit"
              variant="contained"
              size="large"
              endIcon={<PersonAddAltRoundedIcon />}
            >
              Register
            </Button>
            <Typography variant="body2" color="text.secondary">
              Already registered?{" "}
              <Typography
                component={RouterLink}
                to="/login"
                color="primary"
                sx={{ textDecoration: "none", fontWeight: 700 }}
              >
                Login here
              </Typography>
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
