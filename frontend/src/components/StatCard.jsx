import { Card, CardContent, Chip, Stack, Typography } from "@mui/material";

export default function StatCard({
  label,
  value,
  helper,
  icon,
  accent = "primary.main",
  tone = "rgba(37, 99, 235, 0.08)",
}) {
  return (
    <Card
      sx={{
        height: "100%",
        border: "1px solid",
        borderColor: accent,
        background: `linear-gradient(180deg, ${tone} 0%, rgba(255,255,255,1) 46%)`,
      }}
    >
      <CardContent
        sx={{
          p: { xs: 2.25, md: 2.75 },
          "&:last-child": { pb: { xs: 2.25, md: 2.75 } },
        }}
      >
        <Stack spacing={1.75}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography variant="body2" color="text.secondary">
              {label}
            </Typography>
            <Stack
              sx={{
                color: "primary.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                lineHeight: 0,
              }}
            >
              {icon}
            </Stack>
          </Stack>
          <Chip
            label={value}
            sx={{
              alignSelf: "flex-start",
              height: 38,
              px: 1,
              borderRadius: 999,
              bgcolor: tone,
              color: accent,
              border: "1px solid",
              borderColor: accent,
              fontWeight: 700,
              fontSize: { xs: "1rem", md: "1.05rem" },
            }}
          />
          {helper && (
            <Typography variant="body2" color="text.secondary">
              {helper}
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
