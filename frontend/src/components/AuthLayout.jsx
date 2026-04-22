import { Box, Stack, Typography } from "@mui/material";

export default function AuthLayout({ eyebrow, title, subtitle, children }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: { xs: "1fr", lg: "1.1fr 0.9fr" },
        bgcolor: "#f4f7fb",
      }}
    >
      <Box
        sx={{
          display: { xs: "none", lg: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          p: 6,
          background:
            "radial-gradient(circle at top left, rgba(92,133,255,0.35), transparent 30%), linear-gradient(180deg, #0e1f47 0%, #102038 100%)",
          color: "common.white",
        }}
      >
        <Stack spacing={2.5} sx={{ maxWidth: 520 }}>
          <Typography variant="overline" sx={{ color: "rgba(255,255,255,0.72)" }}>
            Enterprise IAM Platform
          </Typography>
          <Typography variant="h3">
            Govern authentication, privilege, and audit visibility from one control plane.
          </Typography>
          <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.74)" }}>
            A compact enterprise console for secure access, MFA enrollment, admin
            governance, and traceable security events.
          </Typography>
        </Stack>
        <Box
          sx={{
            maxWidth: 420,
            borderRadius: 5,
            p: 3,
            bgcolor: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(12px)",
          }}
        >
          <Typography variant="subtitle1" fontWeight={700}>
            Enterprise IAM workspace
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, color: "rgba(255,255,255,0.72)" }}>
            Built around authentication, RBAC, MFA, audit logs, and admin governance
            without sacrificing a clean enterprise interface.
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
          py: 5,
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 520 }}>
          <Stack spacing={1.25} sx={{ mb: 4 }}>
            <Typography variant="overline" color="primary.main">
              {eyebrow}
            </Typography>
            <Typography variant="h4">{title}</Typography>
            <Typography variant="body1" color="text.secondary">
              {subtitle}
            </Typography>
          </Stack>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
