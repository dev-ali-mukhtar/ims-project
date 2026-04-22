import { useState } from "react";
import {
  Alert,
  Button,
  Card,
  CardContent,
  Chip,
  Box,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import QrCode2RoundedIcon from "@mui/icons-material/QrCode2Rounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";

import api from "../api";
import PageSection from "../components/PageSection";

export default function MfaSetupPage() {
  const [setupData, setSetupData] = useState(null);
  const [otpCode, setOtpCode] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSetup = async () => {
    setError("");
    setMessage("");

    try {
      const res = await api.post("/auth/mfa/setup");
      setSetupData(res.data);
    } catch {
      setError("Failed to initialize MFA");
    }
  };

  const handleVerify = async () => {
    setError("");
    setMessage("");

    try {
      const res = await api.post("/auth/mfa/verify", { otp_code: otpCode });
      setMessage(res.data.message);
    } catch {
      setError("Invalid OTP code");
    }
  };

  return (
    <PageSection
      eyebrow="Multi-Factor Authentication"
      title="Enroll a TOTP authenticator"
      subtitle="Generate a fresh enrollment secret, scan the QR code, then verify the current code from your authenticator app."
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", xl: "minmax(0, 1.45fr) minmax(320px, 0.8fr)" },
          gap: { xs: 2, md: 3 },
          alignItems: "stretch",
        }}
      >
        <Card
          sx={{
            height: "100%",
            border: "1px solid rgba(37, 99, 235, 0.18)",
            background:
              "linear-gradient(180deg, rgba(37, 99, 235, 0.05) 0%, rgba(255,255,255,1) 42%)",
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, md: 3.25 }, height: "100%" }}>
            <Stack spacing={3} sx={{ height: "100%" }}>
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                  <Typography variant="h5">Enrollment details</Typography>
                  <Chip
                    label={setupData ? "Secret Ready" : "Awaiting Setup"}
                    color={setupData ? "success" : "default"}
                    variant={setupData ? "filled" : "outlined"}
                    size="small"
                  />
                </Stack>
                <Typography color="text.secondary">
                  Generate a new shared secret and scan it with your authenticator app.
                </Typography>
              </Stack>

              {!setupData && (
                <Box
                  sx={{
                    borderRadius: 4,
                    px: { xs: 2, md: 2.5 },
                    py: { xs: 2.25, md: 2.75 },
                    bgcolor: "rgba(255,255,255,0.78)",
                    border: "1px dashed rgba(37, 99, 235, 0.2)",
                  }}
                >
                  <Stack spacing={2} alignItems="flex-start">
                    <Typography color="text.secondary">
                      No MFA secret has been generated yet. Create one to enroll an authenticator.
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<QrCode2RoundedIcon />}
                      onClick={handleSetup}
                    >
                      Set Up MFA
                    </Button>
                  </Stack>
                </Box>
              )}

              {setupData && (
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", md: "280px minmax(0, 1fr)" },
                    gap: 3,
                    alignItems: "start",
                  }}
                >
                    <Stack
                      component="img"
                      src={setupData.qr_code_data_url}
                      alt="Authenticator QR code"
                      sx={{
                      width: 240,
                      maxWidth: "100%",
                      justifySelf: { xs: "center", md: "start" },
                        p: 2,
                        borderRadius: 4,
                        bgcolor: "#fff",
                        boxShadow: "0 10px 24px rgba(15, 23, 42, 0.08)",
                        border: "1px solid rgba(148, 163, 184, 0.18)",
                      }}
                    />
                    <Stack spacing={2}>
                      <Box
                        sx={{
                          borderRadius: 3,
                          p: 2,
                          bgcolor: "rgba(255,255,255,0.72)",
                          border: "1px solid rgba(148, 163, 184, 0.18)",
                        }}
                      >
                        <Typography variant="body2" color="text.secondary">
                          Secret
                        </Typography>
                        <Typography fontWeight={700}>{setupData.secret}</Typography>
                      </Box>
                      <Box
                        sx={{
                          borderRadius: 3,
                          p: 2,
                          bgcolor: "rgba(255,255,255,0.72)",
                          border: "1px solid rgba(148, 163, 184, 0.18)",
                        }}
                      >
                        <Typography variant="body2" color="text.secondary">
                          Provisioning URI
                        </Typography>
                        <Typography sx={{ overflowWrap: "anywhere" }}>
                          {setupData.provisioning_uri}
                        </Typography>
                      </Box>
                      <Typography color="text.secondary">
                        Scan the QR code with Google Authenticator, Microsoft Authenticator,
                        Authy, or any RFC-compatible TOTP app.
                      </Typography>
                    </Stack>
                  </Box>
              )}

              {setupData && (
                <Button
                  variant="outlined"
                  startIcon={<QrCode2RoundedIcon />}
                  onClick={handleSetup}
                  sx={{ alignSelf: "flex-start" }}
                >
                  Generate New Secret
                </Button>
              )}
            </Stack>
          </CardContent>
        </Card>

        <Card
          sx={{
            height: "100%",
            border: "1px solid rgba(15, 157, 88, 0.18)",
            background:
              "linear-gradient(180deg, rgba(15, 157, 88, 0.05) 0%, rgba(255,255,255,1) 42%)",
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, md: 3.25 }, height: "100%" }}>
            <Stack spacing={2.5} sx={{ height: "100%" }}>
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography variant="h5">Verification</Typography>
                  <Chip
                    label={message ? "Verified" : "Required"}
                    color={message ? "success" : "primary"}
                    variant={message ? "filled" : "outlined"}
                    size="small"
                  />
                </Stack>
                <Typography color="text.secondary">
                  Enter the latest code from your authenticator app to complete enrollment.
                </Typography>
              </Stack>
              <TextField
                label="Current OTP code"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
              />
              <Button
                variant="contained"
                startIcon={<VerifiedUserRoundedIcon />}
                onClick={handleVerify}
                fullWidth
                sx={{ mt: "auto" }}
              >
                Verify and Enable MFA
              </Button>
              {message && <Alert severity="success">{message}</Alert>}
              {error && <Alert severity="error">{error}</Alert>}
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </PageSection>
  );
}
