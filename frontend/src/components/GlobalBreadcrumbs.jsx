import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { Breadcrumbs, Link, Typography } from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";

const routeLabels = {
  dashboard: "Dashboard",
  mfa: "MFA Setup",
  admin: "Admin Console",
  audit: "Audit Trail",
  login: "Login",
  register: "Register",
};

export default function GlobalBreadcrumbs() {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);

  const items = segments.map((segment, index) => {
    const to = `/${segments.slice(0, index + 1).join("/")}`;
    const label = routeLabels[segment] || segment;
    const isLast = index === segments.length - 1;

    if (isLast) {
      return (
        <Typography key={to} color="text.primary" variant="body2" fontWeight={700}>
          {label}
        </Typography>
      );
    }

    return (
      <Link
        key={to}
        component={RouterLink}
        to={to}
        underline="hover"
        color="text.secondary"
        variant="body2"
        sx={{
          px: 0.75,
          py: 0.35,
          borderRadius: 1.5,
          transition: "all 0.18s ease",
          "&:hover": {
            color: "primary.main",
            bgcolor: "rgba(37, 99, 235, 0.08)",
            textDecoration: "none",
          },
        }}
      >
        {label}
      </Link>
    );
  });

  return (
    <Breadcrumbs
      separator={<ChevronRightRoundedIcon sx={{ fontSize: 18 }} />}
      sx={{
        "& .MuiBreadcrumbs-ol": {
          flexWrap: "nowrap",
        },
        "& .MuiTypography-root, & .MuiLink-root": {
          fontSize: { xs: "0.8rem", sm: "0.95rem" },
          whiteSpace: "nowrap",
        },
      }}
    >
      <Link
        component={RouterLink}
        to="/dashboard"
        underline="hover"
        color="text.secondary"
        variant="body2"
        sx={{
          px: 0.75,
          py: 0.35,
          borderRadius: 1.5,
          transition: "all 0.18s ease",
          "&:hover": {
            color: "primary.main",
            bgcolor: "rgba(37, 99, 235, 0.08)",
            textDecoration: "none",
          },
        }}
      >
        Workspace
      </Link>
      {items}
    </Breadcrumbs>
  );
}
