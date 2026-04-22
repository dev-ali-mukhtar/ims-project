import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import VpnKeyRoundedIcon from "@mui/icons-material/VpnKeyRounded";
import FingerprintRoundedIcon from "@mui/icons-material/FingerprintRounded";

import api from "../api";
import PageSection from "../components/PageSection";
import StatCard from "../components/StatCard";

export default function DashboardPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/users/dashboard").then((res) => setData(res.data));
  }, []);

  return (
    <PageSection
      eyebrow="Overview"
      title="Identity workspace dashboard"
      subtitle="A single view of the active session, authorization profile, and MFA posture."
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "repeat(3, minmax(0, 1fr))" },
          gap: { xs: 2, md: 3 },
        }}
      >
        <Box>
          <StatCard
            label="Access Profile"
            value={data?.role === "admin" ? "Administrator" : data?.role || "Loading"}
            helper="The current role embedded in the access token."
            icon={<ShieldRoundedIcon color="primary" />}
            tone="rgba(37, 99, 235, 0.08)"
          />
        </Box>
        <Box>
          <StatCard
            label="MFA Status"
            value={data ? (data.mfa_enabled ? "Enabled" : "Pending") : "Loading"}
            helper="Enable TOTP to add a second verification step to login."
            icon={<VpnKeyRoundedIcon color="primary" />}
            accent={data?.mfa_enabled ? "success.main" : "warning.main"}
            tone={
              data?.mfa_enabled
                ? "rgba(15, 157, 88, 0.10)"
                : "rgba(217, 119, 6, 0.10)"
            }
          />
        </Box>
        <Box>
          <StatCard
            label="Session State"
            value="Active Session"
            helper="Authenticated session is ready for protected routes and role checks."
            icon={<FingerprintRoundedIcon color="primary" />}
            tone="rgba(37, 99, 235, 0.08)"
          />
        </Box>
      </Box>

      <Card>
        <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
          <Stack spacing={2}>
            <Stack direction="row" spacing={1.25} alignItems="center">
              <DashboardRoundedIcon color="primary" />
              <Typography variant="h5">Current access summary</Typography>
            </Stack>
            {data ? (
              <Stack spacing={1.5}>
                <Typography variant="body1">{data.message}</Typography>
                <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap>
                  <Chip label={`Role: ${data.role}`} color="primary" variant="outlined" />
                  <Chip
                    label={`MFA: ${data.mfa_enabled ? "Enabled" : "Not enabled"}`}
                    color={data.mfa_enabled ? "success" : "warning"}
                    variant="filled"
                  />
                </Stack>
              </Stack>
            ) : (
              <Typography color="text.secondary">Loading dashboard state...</Typography>
            )}
          </Stack>
        </CardContent>
      </Card>
    </PageSection>
  );
}
