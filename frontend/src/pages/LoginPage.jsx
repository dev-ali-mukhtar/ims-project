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
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Link as RouterLink, useNavigate } from "react-router-dom";

import AuthLayout from "../components/AuthLayout";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "", otp_code: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await login(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.detail || "Login failed");
    }
  };

  return (
    <AuthLayout
      eyebrow="Secure Access"
      title="Sign in to the IAM console"
      subtitle="Use your account credentials. If MFA is enabled, enter the current one-time code as well."
    >
      <Card>
        <CardContent sx={{ p: 4 }}>
          <Stack
            component="form"
            onSubmit={handleSubmit}
            spacing={2}
          >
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
            <TextField
              label="MFA code"
              helperText="Only required if MFA is already enabled on your account."
              value={form.otp_code}
              onChange={(e) => setForm({ ...form, otp_code: e.target.value })}
            />
            {error && <Alert severity="error">{error}</Alert>}
            <Button
              type="submit"
              variant="contained"
              size="large"
              endIcon={<ArrowForwardRoundedIcon />}
            >
              Login
            </Button>
            <Typography variant="body2" color="text.secondary">
              Need an account?{" "}
              <Typography
                component={RouterLink}
                to="/register"
                color="primary"
                sx={{ textDecoration: "none", fontWeight: 700 }}
              >
                Register here
              </Typography>
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
