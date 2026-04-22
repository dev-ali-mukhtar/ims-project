import { useMemo, useState } from "react";
import {
  AppBar,
  Avatar,
  Box,
  Chip,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@mui/material";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import VpnKeyRoundedIcon from "@mui/icons-material/VpnKeyRounded";
import { alpha, useTheme } from "@mui/material/styles";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import GlobalBreadcrumbs from "./GlobalBreadcrumbs";

const drawerWidth = 288;
const collapsedDrawerWidth = 92;

function buildNavItems(role) {
  const items = [
    { label: "Dashboard", to: "/dashboard", icon: <DashboardRoundedIcon /> },
    { label: "MFA Setup", to: "/mfa", icon: <VpnKeyRoundedIcon /> },
  ];

  if (role === "admin") {
    items.push(
      { label: "Admin Console", to: "/admin", icon: <ShieldRoundedIcon /> },
      { label: "Audit Trail", to: "/audit", icon: <HistoryRoundedIcon /> }
    );
  }

  return items;
}

export default function AppShell({ children }) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopExpanded, setDesktopExpanded] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = useMemo(() => buildNavItems(user?.role), [user?.role]);
  const effectiveDrawerWidth =
    isDesktop && !desktopExpanded ? collapsedDrawerWidth : drawerWidth;
  const showExpandedContent = !isDesktop || desktopExpanded;

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        px: showExpandedContent ? 2 : 1.25,
        py: 2.5,
        background:
          "linear-gradient(180deg, rgba(11,31,86,0.98) 0%, rgba(16,32,56,0.98) 100%)",
        color: "common.white",
      }}
    >
        <Stack spacing={2.5} sx={{ flexGrow: 1, minHeight: 0 }}>
          <Stack spacing={1.25}>
            <Stack
              direction="row"
              spacing={1.25}
              alignItems="flex-start"
              justifyContent={showExpandedContent ? "space-between" : "center"}
            >
              <Stack
                direction="row"
                spacing={1.5}
                alignItems="center"
                justifyContent={showExpandedContent ? "flex-start" : "center"}
              >
                <Avatar
                  variant="rounded"
                  sx={{
                    bgcolor: "rgba(255,255,255,0.12)",
                    color: "common.white",
                    width: 44,
                    height: 44,
                  }}
                >
                  <SecurityRoundedIcon />
                </Avatar>
                {showExpandedContent && (
                  <Box>
                    <Typography variant="subtitle1" fontWeight={700}>
                      IAM Control Center
                    </Typography>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.72)" }}>
                      Enterprise identity workspace
                    </Typography>
                  </Box>
                )}
              </Stack>
              {isDesktop && (
                <IconButton
                  onClick={() => setDesktopExpanded((current) => !current)}
                  size="small"
                  sx={{ color: "common.white", mt: 0.25 }}
                >
                  {showExpandedContent ? (
                    <ChevronLeftRoundedIcon fontSize="small" />
                  ) : (
                    <ChevronRightRoundedIcon fontSize="small" />
                  )}
                </IconButton>
              )}
            </Stack>
            {showExpandedContent && (
              <Chip
                label={user?.role === "admin" ? "Administrator" : "Standard User"}
                size="small"
                sx={{
                  alignSelf: "flex-start",
                  bgcolor: "rgba(255,255,255,0.1)",
                  color: "common.white",
                }}
              />
            )}
        </Stack>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.12)" }} />

        <List sx={{ display: "grid", gap: 0.75, p: 0 }}>
          {navItems.map((item) => (
            <ListItemButton
              key={item.to}
              component={NavLink}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              sx={{
                borderRadius: 3,
                px: showExpandedContent ? 1.5 : 1,
                py: 1.2,
                minHeight: 56,
                color: "rgba(255,255,255,0.84)",
                justifyContent: showExpandedContent ? "flex-start" : "center",
                "&.active": {
                  bgcolor: "rgba(255,255,255,0.14)",
                  color: "common.white",
                },
                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.08)",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: showExpandedContent ? 40 : "auto",
                  width: showExpandedContent ? "auto" : 24,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "inherit",
                }}
              >
                {item.icon}
              </ListItemIcon>
              {showExpandedContent && <ListItemText primary={item.label} />}
            </ListItemButton>
          ))}
        </List>
      </Stack>

      <Box
        sx={{
          mt: "auto",
          px: showExpandedContent ? 0.25 : 0,
          py: 0,
        }}
      >
        <ListItemButton
          onClick={handleLogout}
          title="Logout"
          sx={{
            mt: 0,
            mx: 0,
            borderRadius: 2.5,
            color: "common.white",
            justifyContent: showExpandedContent ? "flex-start" : "center",
            px: showExpandedContent ? 1.25 : 0,
            minHeight: 44,
            bgcolor: "rgba(255,255,255,0.04)",
            "&:hover": {
              bgcolor: "rgba(255,255,255,0.1)",
            },
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: showExpandedContent ? 36 : "auto",
              width: showExpandedContent ? "auto" : 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "inherit",
            }}
          >
            <LogoutRoundedIcon fontSize="small" />
          </ListItemIcon>
          {showExpandedContent && <ListItemText primary="Logout" />}
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <AppBar
        position="fixed"
        color="inherit"
        elevation={0}
        sx={{
          width: { lg: `calc(100% - ${effectiveDrawerWidth}px)` },
          ml: { lg: `${effectiveDrawerWidth}px` },
          bgcolor: alpha("#ffffff", 0.88),
          backdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(148, 163, 184, 0.18)",
        }}
      >
        <Toolbar
          sx={{
            minHeight: 78,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          {!isDesktop && (
            <IconButton edge="start" onClick={() => setMobileOpen(true)} sx={{ mr: 0.25 }}>
              <MenuRoundedIcon />
            </IconButton>
          )}
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <GlobalBreadcrumbs />
          </Box>
          <Tooltip title={user?.email || ""}>
            <Stack
              direction="row"
              spacing={1.25}
              alignItems="center"
              sx={{ ml: "auto", minWidth: { xs: 44, sm: 140 }, justifyContent: "flex-end" }}
            >
              <Box sx={{ display: { xs: "none", sm: "block" }, textAlign: "right" }}>
                <Typography variant="subtitle2" fontWeight={700}>
                  {user?.full_name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {user?.role}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
                {user?.full_name?.charAt(0) || "U"}
              </Avatar>
            </Stack>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { lg: effectiveDrawerWidth }, flexShrink: { lg: 0 } }}>
        <Drawer
          variant={isDesktop ? "permanent" : "temporary"}
          open={isDesktop ? true : mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            "& .MuiDrawer-paper": {
              width: effectiveDrawerWidth,
              borderRight: "none",
              overflowX: "hidden",
            },
          }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          ml: { lg: `${effectiveDrawerWidth}px` },
          px: { xs: 2, md: 4 },
          py: { xs: 11, md: 13 },
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
