import { Box, Stack, Typography } from "@mui/material";

export default function PageSection({ eyebrow, title, subtitle, actions, children }) {
  return (
    <Stack spacing={3.5}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "center" },
          gap: 2,
        }}
      >
        <Box>
          {eyebrow && (
            <Typography variant="overline" color="primary.main">
              {eyebrow}
            </Typography>
          )}
          <Typography variant="h4">{title}</Typography>
          {subtitle && (
            <Typography variant="body1" color="text.secondary" sx={{ mt: 0.75 }}>
              {subtitle}
            </Typography>
          )}
        </Box>
        {actions}
      </Box>
      {children}
    </Stack>
  );
}
